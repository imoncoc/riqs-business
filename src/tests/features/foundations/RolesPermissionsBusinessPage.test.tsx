import { act, render, screen, within } from '@testing-library/react';
import RolesPermissionsBusinessPage from '@/features/foundations/pages/RolesPermissionsBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('RolesPermissionsBusinessPage', () => {
  it('shows the Roles & Permissions rules in English with a table of contents', () => {
    render(<RolesPermissionsBusinessPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Roles & Permissions – Business Rules' })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '2. The six main roles' });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '2. The six main roles'
    );
  });

  it('switches to Bangla', async () => {
    render(<RolesPermissionsBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(within(contents).getByRole('link', { name: '২. ছয়টি মূল রোল' })).toBeInTheDocument();
  });
});
