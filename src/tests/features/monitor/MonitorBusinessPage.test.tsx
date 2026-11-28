import { act, render, screen, within } from '@testing-library/react';
import MonitorBusinessPage from '@/features/monitor/pages/MonitorBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('MonitorBusinessPage', () => {
  it('shows the Monitor rules in English with a table of contents', () => {
    render(<MonitorBusinessPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Monitor – Business Rules' })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '10. Deleting' });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '10. Deleting'
    );
    expect(
      within(contents).getByRole('link', { name: '3. Roles and permissions (Role permission)' })
    ).toBeInTheDocument();
  });

  it('switches to Bangla', async () => {
    render(<MonitorBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(within(contents).getByRole('link', { name: '১০. মোছা (Delete)' })).toBeInTheDocument();
  });
});
