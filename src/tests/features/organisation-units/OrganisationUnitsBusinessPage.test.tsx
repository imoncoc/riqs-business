import { act, render, screen, within } from '@testing-library/react';
import OrganisationUnitsBusinessPage from '@/features/organisation-units/pages/OrganisationUnitsBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('OrganisationUnitsBusinessPage', () => {
  it('shows the Organisation & units rules in English with a table of contents', () => {
    render(<OrganisationUnitsBusinessPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Organisation & Units – Business Rules' })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '7. Rules' });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '7. Rules'
    );
  });

  it('switches to Bangla', async () => {
    render(<OrganisationUnitsBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(within(contents).getByRole('link', { name: '৭. নিয়মাবলি' })).toBeInTheDocument();
  });
});
