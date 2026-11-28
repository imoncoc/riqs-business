import { act, render, screen, within } from '@testing-library/react';
import ProcessGuideBusinessPage from '@/features/process-guide/pages/ProcessGuideBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('ProcessGuideBusinessPage', () => {
  it('shows the Process Guide rules in English with a table of contents', () => {
    render(<ProcessGuideBusinessPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Process Guide – Business Rules' })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '7. Completion rules' });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '7. Completion rules'
    );
  });

  it('switches to Bangla', async () => {
    render(<ProcessGuideBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(
      within(contents).getByRole('link', { name: '৭. গাইড শেষ করার নিয়ম' })
    ).toBeInTheDocument();
  });
});
