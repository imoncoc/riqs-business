import { act, render, screen, within } from '@testing-library/react';
import AiFeaturesBusinessPage from '@/features/ai-features/pages/AiFeaturesBusinessPage';
import i18n from '@/i18n/i18n';

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('AiFeaturesBusinessPage', () => {
  it('shows the AI Features rules in English with a table of contents', () => {
    render(<AiFeaturesBusinessPage />);

    expect(
      screen.getByRole('heading', { level: 1, name: 'AI Features – Business Rules' })
    ).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    const link = within(contents).getByRole('link', { name: '2. Status at a glance' });
    expect(document.getElementById(link.getAttribute('href')!.slice(1))).toHaveTextContent(
      '2. Status at a glance'
    );
  });

  it('switches to Bangla', async () => {
    render(<AiFeaturesBusinessPage />);
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(within(contents).getByRole('link', { name: '২. স্ট্যাটাস এক নজরে' })).toBeInTheDocument();
  });
});
