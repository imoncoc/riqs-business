import { act, render, screen, within } from '@testing-library/react';
import RiskManagementBusinessPage from '@/features/risk-management/pages/RiskManagementBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('RiskManagementBusinessPage', () => {
  it('shows the Risk Management rules in English with a table of contents', () => {
    render(<RiskManagementBusinessPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Risk Management – Business Rules' })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '9. Approval' });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '9. Approval'
    );
  });

  it('switches to Bangla', async () => {
    render(<RiskManagementBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(within(contents).getByRole('link', { name: '৯. অনুমোদন' })).toBeInTheDocument();
  });
});
