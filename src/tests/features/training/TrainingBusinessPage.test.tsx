import { act, render, screen, within } from '@testing-library/react';
import TrainingBusinessPage from '@/features/training/pages/TrainingBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('TrainingBusinessPage', () => {
  it('shows the Training rules in English with a table of contents', () => {
    render(<TrainingBusinessPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'Training – Business Rules' })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', {
      name: '8. Taking a training and the pass rule',
    });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '8. Taking a training and the pass rule'
    );
  });

  it('switches to Bangla', async () => {
    render(<TrainingBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(
      within(contents).getByRole('link', { name: '৮. প্রশিক্ষণ নেওয়া আর পাসের নিয়ম' })
    ).toBeInTheDocument();
  });
});
