import type { Task } from '@/entity-models/task.model';

export interface TaskStats {
  total: number;
  open: number;
  done: number;
}

export function getTaskStats(tasks: Task[]): TaskStats {
  const done = tasks.filter((task) => task.status === 'done').length;
  return { total: tasks.length, open: tasks.length - done, done };
}
