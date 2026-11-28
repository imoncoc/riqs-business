import type { Task } from '@/entity-models/task.model';
import { getTaskStats } from '@/features/dashboard/utils/task-stats.utils';

function makeTask(id: string, status: Task['status']): Task {
  return { id, title: id, status, createdAt: '', updatedAt: '' };
}

describe('getTaskStats', () => {
  it('counts total, open and done tasks', () => {
    const stats = getTaskStats([
      makeTask('a', 'open'),
      makeTask('b', 'done'),
      makeTask('c', 'done'),
    ]);
    expect(stats).toEqual({ total: 3, open: 1, done: 2 });
  });

  it('returns zeros for an empty list', () => {
    expect(getTaskStats([])).toEqual({ total: 0, open: 0, done: 0 });
  });
});
