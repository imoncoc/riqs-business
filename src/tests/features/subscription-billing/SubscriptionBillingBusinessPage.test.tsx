import { act, render, screen, within } from '@testing-library/react';
import SubscriptionBillingBusinessPage from '@/features/subscription-billing/pages/SubscriptionBillingBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('SubscriptionBillingBusinessPage', () => {
  it('shows the Subscription & Billing rules in English with a table of contents', () => {
    render(<SubscriptionBillingBusinessPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Subscription & Billing – Business Rules' })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '2. Key terms' });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '2. Key terms'
    );
  });

  it('switches to Bangla', async () => {
    render(<SubscriptionBillingBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(within(contents).getByRole('link', { name: '২. মূল ধারণা' })).toBeInTheDocument();
  });
});
