import { act, render, screen, within } from '@testing-library/react';
import CockpitBusinessPage from '@/features/cockpit/pages/CockpitBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('CockpitBusinessPage', () => {
  it('shows the Cockpit rules in English with a table of contents', () => {
    render(<CockpitBusinessPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Cockpit (Workflow-Navi) – Business Rules' })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '8. Personal and unit view' });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '8. Personal and unit view'
    );
  });

  it('switches to Bangla', async () => {
    render(<CockpitBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(within(contents).getByRole('link', { name: '৯. মোছা (Delete)' })).toBeInTheDocument();
  });
});
