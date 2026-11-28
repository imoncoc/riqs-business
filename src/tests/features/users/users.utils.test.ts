import type { User } from '@/entity-models/user.model';
import {
  filterUsers,
  formatUserDate,
  getUserStats,
  sortUsersByName,
} from '@/features/users/utils/users.utils';

function makeUser(overrides: Partial<User>): User {
  return {
    id: 'id',
    name: 'Name',
    email: 'name@example.com',
    unit: 'Unit',
    role: 'professional',
    designation: null,
    lastLogin: null,
    isActive: true,
    fte: 50,
    createdAt: '2026-11-26T09:00:00.000Z',
    updatedAt: '2026-11-26T09:00:00.000Z',
    ...overrides,
  };
}

const users = [
  makeUser({ id: '1', name: 'Anna', isActive: true, fte: 100 }),
  makeUser({ id: '2', name: 'bob', isActive: false, fte: 50 }),
  makeUser({ id: '3', name: 'Carla', isActive: false, fte: 30 }),
];

describe('users utils', () => {
  it('filters by search text and status', () => {
    expect(filterUsers(users, 'an', null).map((u) => u.id)).toEqual(['1']);
    expect(filterUsers(users, '', 'inactive').map((u) => u.id)).toEqual(['2', '3']);
    expect(filterUsers(users, 'car', 'active')).toEqual([]);
  });

  it('sorts by name in both directions', () => {
    expect(sortUsersByName(users, 'asc').map((u) => u.name)).toEqual(['Anna', 'bob', 'Carla']);
    expect(sortUsersByName(users, 'desc').map((u) => u.name)).toEqual(['Carla', 'bob', 'Anna']);
  });

  it('computes total and average FTE', () => {
    expect(getUserStats(users)).toEqual({ total: 3, fullTimeEquivalent: 60 });
    expect(getUserStats([])).toEqual({ total: 0, fullTimeEquivalent: 0 });
  });

  it('formats dates as dd.MM.yyyy', () => {
    expect(formatUserDate(null)).toBe('—');
    // Build the input from a local date so the test passes in every timezone.
    const localNoon = new Date(2026, 10, 26, 12, 0, 0).toISOString();
    expect(formatUserDate(localNoon)).toBe('26.11.2026');
  });
});
