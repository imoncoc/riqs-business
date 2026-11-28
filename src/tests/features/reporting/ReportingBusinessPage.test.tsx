import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import ReportingBusinessPage from '@/features/reporting/pages/ReportingBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

const TABS = [
  { name: 'CIRS', h1: 'CIRS (Critical Incident Reporting) – Business Rules' },
  { name: 'Complaints', h1: 'Complaint Management – Business Rules' },
  { name: 'Ideas', h1: 'Idea Management – Business Rules' },
  { name: 'Employee Feedback', h1: 'Employee Feedback – Business Rules' },
  { name: 'Faults', h1: 'Fault Management – Business Rules' },
  { name: 'Hints', h1: 'Hint Management – Business Rules' },
];

describe('ReportingBusinessPage', () => {
  it('shows the Overview tab first, then the six report types, and starts on Overview', () => {
    render(<ReportingBusinessPage />);

    const group = screen.getByRole('tablist', { name: 'Report types' });
    const tabs = within(group).getAllByRole('tab');
    expect(tabs.map((tab) => tab.textContent)).toEqual(['Overview', ...TABS.map((t) => t.name)]);
    expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Reporting (Incident Reports) – Business Rules',
      })
    ).toBeVisible();

    // The shared rules, including the unit setup that no type tab covers.
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    expect(
      within(contents).getByRole('link', { name: '11. Setting up reporting for a unit' })
    ).toBeInTheDocument();
  });

  it('returns to the Overview tab after visiting a report type', async () => {
    const user = userEvent.setup();
    render(<ReportingBusinessPage />);

    await user.click(screen.getByRole('tab', { name: 'Faults' }));
    await user.click(screen.getByRole('tab', { name: 'Overview' }));

    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true');
    expect(
      screen.getByRole('heading', {
        level: 1,
        name: 'Reporting (Incident Reports) – Business Rules',
      })
    ).toBeVisible();
  });

  it.each(TABS)('shows its own document with a table of contents for $name', async (tab) => {
    const user = userEvent.setup();
    render(<ReportingBusinessPage />);

    await user.click(screen.getByRole('tab', { name: tab.name }));

    expect(screen.getByRole('tab', { name: tab.name })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('heading', { level: 1, name: tab.h1 })).toBeVisible();
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);

    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '6. Rules' });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '6. Rules'
    );
  });

  it('keeps the tab names in English when Bangla is selected', async () => {
    const user = userEvent.setup();
    render(<ReportingBusinessPage />);

    await user.click(screen.getByRole('tab', { name: 'Hints' }));
    await act(() => i18n.changeLanguage('bn'));

    expect(screen.getByRole('tab', { name: 'Hints' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByRole('tab', { name: 'CIRS' })).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { level: 1, name: 'হিন্ট ব্যবস্থাপনা – ব্যবসার নিয়ম' })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(within(contents).getByRole('link', { name: '৬. নিয়মাবলি' })).toBeInTheDocument();
  });
});
