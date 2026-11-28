import type { UserRole } from '@/entity-models/user.model';

export const USERS_PAGE_SIZE = 10;

export const ROLE_LABEL_KEYS: Record<UserRole, string> = {
  management: 'APP_USERS.ROLE_MANAGEMENT',
  professional: 'APP_USERS.ROLE_PROFESSIONAL',
  power: 'APP_USERS.ROLE_POWER',
};
