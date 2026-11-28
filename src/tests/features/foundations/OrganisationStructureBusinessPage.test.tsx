import { act, render, screen, within } from '@testing-library/react';
import OrganisationStructureBusinessPage from '@/features/foundations/pages/OrganisationStructureBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('OrganisationStructureBusinessPage', () => {
  it('shows the How RIQS Is Organised rules in English with a table of contents', () => {
    render(<OrganisationStructureBusinessPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'How RIQS Is Organised – Business Rules' })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '2. The building blocks' });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '2. The building blocks'
    );
  });

  it('switches to Bangla', async () => {
    render(<OrganisationStructureBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(within(contents).getByRole('link', { name: '২. মূল কাঠামো' })).toBeInTheDocument();
  });
});
