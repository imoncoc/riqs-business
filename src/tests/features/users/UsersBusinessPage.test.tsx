import { act, render, screen, within } from '@testing-library/react';
import UsersBusinessPage from '@/features/users/pages/UsersBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('UsersBusinessPage', () => {
  it('shows the Users rules in English with a table of contents', () => {
    render(<UsersBusinessPage />);

    expect(screen.getByRole('heading', { level: 1, name: 'Users – Business Rules' })).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '7. Editing, roles and units' });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '7. Editing, roles and units'
    );
  });

  it('switches to Bangla', async () => {
    render(<UsersBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(
      within(contents).getByRole('link', { name: '৭. সম্পাদনা, রোল ও ইউনিট' })
    ).toBeInTheDocument();
  });
});
