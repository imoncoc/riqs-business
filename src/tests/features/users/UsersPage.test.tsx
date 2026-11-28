import { act, fireEvent, render, screen } from '@testing-library/react';
import UsersPage from '@/features/users/pages/UsersPage';
import i18n from '@/i18n/i18n';

vi.mock('@/features/users/services/users.service', () => ({
  UserService: {
    useGetUsers: () => ({ data: [], isPending: false, isError: false }),
    useUpdateUserStatus: () => ({ mutate: vi.fn() }),
  },
}));

afterEach(async () => {
  await act(() => i18n.changeLanguage('en'));
});

describe('UsersPage tabs', () => {
  it('shows the user list by default and the business rules in the second tab', () => {
    render(<UsersPage />);

    expect(screen.getByRole('tab', { name: 'Users', selected: true })).toBeInTheDocument();
    expect(screen.getByPlaceholderText('Search by name')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('tab', { name: 'Business rules' }));

    expect(screen.getByRole('heading', { level: 1, name: 'Users – Business Rules' })).toBeVisible();
    expect(screen.queryByPlaceholderText('Search by name')).not.toBeInTheDocument();
    expect(screen.getByRole('tab', { name: 'Business rules', selected: true })).toBeInTheDocument();
  });

  it('switches back to the user list', () => {
    render(<UsersPage />);

    fireEvent.click(screen.getByRole('tab', { name: 'Business rules' }));
    fireEvent.click(screen.getByRole('tab', { name: 'Users' }));

    expect(screen.getByPlaceholderText('Search by name')).toBeInTheDocument();
  });
});
