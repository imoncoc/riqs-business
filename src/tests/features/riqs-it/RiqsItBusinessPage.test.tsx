import { act, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import RiqsItBusinessPage from '@/features/riqs-it/pages/RiqsItBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('RiqsItBusinessPage', () => {
  it('shows the English rules with a working table of contents', () => {
    render(<RiqsItBusinessPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'RiQS IT – Business Rules' })
    ).toBeVisible();
    // Front matter is not shown.
    expect(screen.queryByText(/module: riqs-it/)).not.toBeInTheDocument();

    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '7. Pin and order' });
    const target = document.getElementById(link.getAttribute('href')!.slice(1));
    expect(target).toHaveTextContent('7. Pin and order');
    expect(
      within(contents).getByRole('link', { name: '3. Roles and permissions (Role permission)' })
    ).toBeInTheDocument();

    // Tables render (permission matrix).
    expect(screen.getAllByRole('table').length).toBeGreaterThan(3);
  });

  // Scroll position can't be tested in jsdom (no layout) — that part is checked in the browser.
  it('marks a clicked section as the current one', async () => {
    const user = userEvent.setup();
    render(<RiqsItBusinessPage />);
    const contents = screen.getByRole('navigation', { name: 'Contents' });

    const pinLink = within(contents).getByRole('link', { name: '7. Pin and order' });
    await user.click(pinLink);
    expect(pinLink).toHaveAttribute('aria-current', 'location');
    expect(within(contents).getByRole('link', { name: '1. Purpose' })).not.toHaveAttribute(
      'aria-current'
    );
  });

  it('switches to the Bangla document when the language is Bangla', async () => {
    render(<RiqsItBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(
      within(contents).getByRole('link', { name: '৩. রোল ও অনুমতি (Role permission)' })
    ).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: '7. Pin and order' })).not.toBeInTheDocument();
  });
});
