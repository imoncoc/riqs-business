import { act, render, screen, within } from '@testing-library/react';
import ShiftPlanBusinessPage from '@/features/shift-plan/pages/ShiftPlanBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('ShiftPlanBusinessPage', () => {
  it('shows the Shift Plan rules in English with a table of contents', () => {
    render(<ShiftPlanBusinessPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Shift Plan (Day Planner) – Business Rules' })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '8. Conflicts' });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '8. Conflicts'
    );
  });

  it('switches to Bangla', async () => {
    render(<ShiftPlanBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(within(contents).getByRole('link', { name: '৭. ছুটির নিয়ম' })).toBeInTheDocument();
  });
});
