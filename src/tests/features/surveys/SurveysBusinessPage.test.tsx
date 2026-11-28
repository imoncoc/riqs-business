import { act, render, screen, within } from '@testing-library/react';
import SurveysBusinessPage from '@/features/surveys/pages/SurveysBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('SurveysBusinessPage', () => {
  it('shows the Surveys rules in English with a table of contents', () => {
    render(<SurveysBusinessPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Surveys – Business Rules' })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '8. Audit and committee' });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '8. Audit and committee'
    );
  });

  it('switches to Bangla', async () => {
    render(<SurveysBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(within(contents).getByRole('link', { name: '৮. নিরীক্ষা আর কমিটি' })).toBeInTheDocument();
  });
});
