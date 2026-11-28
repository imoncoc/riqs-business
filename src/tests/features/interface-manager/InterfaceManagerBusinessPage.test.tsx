import { act, render, screen, within } from '@testing-library/react';
import InterfaceManagerBusinessPage from '@/features/interface-manager/pages/InterfaceManagerBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('InterfaceManagerBusinessPage', () => {
  it('shows the Interface Manager rules in English with a table of contents', () => {
    render(<InterfaceManagerBusinessPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Interface Manager – Business Rules' })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '6. Documents: rules' });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '6. Documents: rules'
    );
  });

  it('switches to Bangla', async () => {
    render(<InterfaceManagerBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(within(contents).getByRole('link', { name: '৬. ডকুমেন্ট: নিয়ম' })).toBeInTheDocument();
  });
});
