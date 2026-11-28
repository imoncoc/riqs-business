import { act, render, screen, within } from '@testing-library/react';
import RiqsPediaBusinessPage from '@/features/riqs-pedia/pages/RiqsPediaBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('RiqsPediaBusinessPage', () => {
  it('shows the RiQS-Pedia rules in English with a table of contents', () => {
    render(<RiqsPediaBusinessPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'RiQS-Pedia – Business Rules' })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '6. Approval rules' });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '6. Approval rules'
    );
  });

  it('switches to Bangla', async () => {
    render(<RiqsPediaBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(within(contents).getByRole('link', { name: '৬. অনুমোদনের নিয়ম' })).toBeInTheDocument();
  });
});
