import type { User } from '@/entity-models/user.model';
import type { SortDirection, UserStats, UserStatusFilter } from '@/features/users/types/user.types';

export function filterUsers(users: User[], search: string, status: UserStatusFilter | null) {
  const query = search.trim().toLowerCase();

  return users.filter((user) => {
    if (status && user.isActive !== (status === 'active')) return false;
    if (query && !user.name.toLowerCase().includes(query)) return false;
    return true;
  });
}

export function sortUsersByName(users: User[], direction: SortDirection) {
  const factor = direction === 'asc' ? 1 : -1;
  return [...users].sort((a, b) => a.name.localeCompare(b.name) * factor);
}

export function getUserStats(users: User[]): UserStats {
  if (users.length === 0) return { total: 0, fullTimeEquivalent: 0 };

  const totalFte = users.reduce((sum, user) => sum + user.fte, 0);
  return { total: users.length, fullTimeEquivalent: Math.round(totalFte / users.length) };
}

/** Formats an ISO date as `dd.MM.yyyy`; returns an em dash when there is no date. */
export function formatUserDate(iso: string | null) {
  if (!iso) return '—';

  const date = new Date(iso);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${day}.${month}.${date.getFullYear()}`;
}
