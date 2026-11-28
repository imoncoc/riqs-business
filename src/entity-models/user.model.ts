import type { BaseEntity } from '@/shared/types/common.types';

export type UserRole = 'management' | 'professional' | 'power';

/** User domain model — a member of a unit. */
export interface User extends BaseEntity {
  name: string;
  email: string;
  unit: string;
  role: UserRole;
  designation: string | null;
  /** ISO date-time of the last login, `null` if the user never logged in. */
  lastLogin: string | null;
  isActive: boolean;
  /** Full-time-equivalent workload in percent (0–100). */
  fte: number;
}
