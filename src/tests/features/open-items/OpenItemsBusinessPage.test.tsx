import { act, render, screen, within } from '@testing-library/react';
import OpenItemsBusinessPage from '@/features/open-items/pages/OpenItemsBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('OpenItemsBusinessPage', () => {
  it('shows the Open Items rules in English with a table of contents', () => {
    render(<OpenItemsBusinessPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Open Items (ToDos) – Business Rules' })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '7. Answering rules' });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '7. Answering rules'
    );
  });

  it('switches to Bangla', async () => {
    render(<OpenItemsBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(within(contents).getByRole('link', { name: '৭. উত্তর দেওয়ার নিয়ম' })).toBeInTheDocument();
  });
});
