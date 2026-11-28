import type { BaseEntity } from '@/shared/types/common.types';

export type TaskStatus = 'open' | 'done';

/** Task domain model — shared by the tasks and dashboard features. */
export interface Task extends BaseEntity {
  title: string;
  status: TaskStatus;
}
