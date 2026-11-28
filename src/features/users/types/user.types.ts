export type UserStatusFilter = 'active' | 'inactive';

export type SortDirection = 'asc' | 'desc';

export type UserStats = {
  total: number;
  /** Average full-time equivalent in percent, rounded. */
  fullTimeEquivalent: number;
};
