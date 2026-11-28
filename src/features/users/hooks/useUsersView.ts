import { useState } from 'react';
import type { User } from '@/entity-models/user.model';
import { USERS_PAGE_SIZE } from '@/features/users/constants/user-table.constants';
import type { SortDirection, UserStatusFilter } from '@/features/users/types/user.types';
import { filterUsers, getUserStats, sortUsersByName } from '@/features/users/utils/users.utils';

/** Client-side search, status filter, name sorting and pagination for the users table. */
export function useUsersView(users: User[]) {
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState<UserStatusFilter | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [page, setPage] = useState(1);

  const filtered = filterUsers(users, search, status);
  const sorted = sortUsersByName(filtered, sortDirection);

  const pageCount = Math.max(1, Math.ceil(sorted.length / USERS_PAGE_SIZE));
  const currentPage = Math.min(page, pageCount);
  const pageStart = (currentPage - 1) * USERS_PAGE_SIZE;

  return {
    search,
    status,
    sortDirection,
    currentPage,
    pageCount,
    stats: getUserStats(filtered),
    visibleUsers: sorted.slice(pageStart, pageStart + USERS_PAGE_SIZE),
    changeSearch: (value: string) => {
      setSearch(value);
      setPage(1);
    },
    changeStatus: (value: UserStatusFilter | null) => {
      setStatus(value);
      setPage(1);
    },
    clearFilters: () => {
      setSearch('');
      setStatus(null);
      setPage(1);
    },
    toggleSortDirection: () => setSortDirection((value) => (value === 'asc' ? 'desc' : 'asc')),
    goToPage: (value: number) => setPage(Math.min(Math.max(1, value), pageCount)),
  };
}
