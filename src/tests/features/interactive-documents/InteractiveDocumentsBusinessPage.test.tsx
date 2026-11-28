import { act, render, screen, within } from '@testing-library/react';
import InteractiveDocumentsBusinessPage from '@/features/interactive-documents/pages/InteractiveDocumentsBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('InteractiveDocumentsBusinessPage', () => {
  it('shows the Interactive Documents rules in English with a table of contents', () => {
    render(<InteractiveDocumentsBusinessPage />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Interactive Documents & Forms – Business Rules',
      })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '2. Key terms' });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '2. Key terms'
    );
  });

  it('switches to Bangla', async () => {
    render(<InteractiveDocumentsBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(within(contents).getByRole('link', { name: '২. মূল ধারণা' })).toBeInTheDocument();
  });
});
