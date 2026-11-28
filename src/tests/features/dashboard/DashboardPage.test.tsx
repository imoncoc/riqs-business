import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { act, render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import DashboardPage from '@/features/dashboard/pages/DashboardPage';
import i18n from '@/i18n/i18n';

function renderDashboard() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <MemoryRouter>
      <QueryClientProvider client={queryClient}>
        <DashboardPage />
      </QueryClientProvider>
    </MemoryRouter>
  );
}

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('DashboardPage', () => {
  it('shows the RIQS overview with all eight knowledge base topics', () => {
    renderDashboard();

    expect(screen.getByRole('heading', { level: 1, name: 'RIQS Overview' })).toBeVisible();
    const contents = screen.getByRole('navigation', { name: 'Contents' });
    for (const name of [
      '1. What is RIQS?',
      '2. Getting started',
      '3. All modules',
      '4. Glossary',
      '5. How-to index',
      '6. Downloads',
      '7. Decisions',
      '8. Contributing: how business rules are written',
    ]) {
      expect(within(contents).getByRole('link', { name })).toBeInTheDocument();
    }
  });

  it('links each module in the overview to its page', () => {
    renderDashboard();

    expect(screen.getByRole('link', { name: 'Day Planner' })).toHaveAttribute(
      'href',
      '/day-planner'
    );
    expect(screen.getByRole('link', { name: 'ToDos' })).toHaveAttribute('href', '/tasks');
    expect(screen.getByRole('link', { name: 'Price Config' })).toHaveAttribute(
      'href',
      '/price-config'
    );
  });

  it('switches the overview to Bangla', async () => {
    renderDashboard();
    await act(() => i18n.changeLanguage('bn'));

    const contents = screen.getByRole('navigation', { name: 'সূচিপত্র' });
    expect(within(contents).getByRole('link', { name: '৪. শব্দকোষ' })).toBeInTheDocument();
  });
});
