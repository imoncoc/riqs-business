import { useDataMutation } from '@/app/hooks/useDataMutation';
import type { Task } from '@/entity-models/task.model';
import { taskKeys } from '@/features/tasks/services/constants/query-keys';
import { tasksCollection } from '@/features/tasks/services/utils/tasks-collection.utils';
import type { CreateTaskRequest } from '@/features/tasks/types/task.dto';

export function useCreateTask() {
  return useDataMutation<Task, CreateTaskRequest>({
    mutationKey: taskKeys.create(),
    mutationFn: ({ title }) => tasksCollection.insert({ title, status: 'open' }),
    invalidateKeys: [taskKeys.all()],
  });
}
