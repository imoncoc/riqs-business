import { act, render, screen, within } from '@testing-library/react';
import EquipmentBusinessPage from '@/features/equipment/pages/EquipmentBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('EquipmentBusinessPage', () => {
  it('shows the Equipment rules in English with a table of contents', () => {
    render(<EquipmentBusinessPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Equipment – Business Rules' })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', {
      name: '8. Event rules (maintenance and validation)',
    });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '8. Event rules (maintenance and validation)'
    );
  });

  it('switches to Bangla', async () => {
    render(<EquipmentBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(
      within(contents).getByRole('link', { name: '৮. ইভেন্টের নিয়ম (রক্ষণাবেক্ষণ আর যাচাই)' })
    ).toBeInTheDocument();
  });
});
