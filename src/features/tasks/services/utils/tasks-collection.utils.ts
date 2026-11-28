import { createMockCollection } from '@/app/services/mock/mock-collection';
import { STORAGE_KEYS } from '@/constants/app.constants';
import type { Task } from '@/entity-models/task.model';

const SEED_TASKS: Task[] = [
  {
    id: 'seed-1',
    title: 'Set up the project structure',
    status: 'done',
    createdAt: '2026-11-27T00:00:00.000Z',
    updatedAt: '2026-11-27T00:00:00.000Z',
  },
  {
    id: 'seed-2',
    title: 'Build the first real feature',
    status: 'open',
    createdAt: '2026-11-27T00:00:00.000Z',
    updatedAt: '2026-11-27T00:00:00.000Z',
  },
];

/** Mock data source. Replace with real API calls in the service hooks when a backend exists. */
export const tasksCollection = createMockCollection<Task>(STORAGE_KEYS.tasks, SEED_TASKS);
