import { act, render, screen, within } from '@testing-library/react';
import HandbookBusinessPage from '@/features/handbook/pages/HandbookBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('HandbookBusinessPage', () => {
  it('shows the Tutorials, Handbook & About rules in English with a table of contents', () => {
    render(<HandbookBusinessPage />);

    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Tutorials, Handbook & About – Business Rules',
      })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '6. Rules' });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '6. Rules'
    );
  });

  it('switches to Bangla', async () => {
    render(<HandbookBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(within(contents).getByRole('link', { name: '৬. নিয়মাবলি' })).toBeInTheDocument();
  });
});
