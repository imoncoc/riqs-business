import { useDataQuery } from '@/app/hooks/useDataQuery';
import type { Task } from '@/entity-models/task.model';
import { taskKeys } from '@/features/tasks/services/constants/query-keys';
import { tasksCollection } from '@/features/tasks/services/utils/tasks-collection.utils';

export function useGetTasks() {
  return useDataQuery<Task[]>({
    queryKey: taskKeys.lists(),
    queryFn: tasksCollection.list,
  });
}
