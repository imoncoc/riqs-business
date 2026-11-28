import { useDataMutation } from '@/app/hooks/useDataMutation';
import type { Task } from '@/entity-models/task.model';
import { taskKeys } from '@/features/tasks/services/constants/query-keys';
import { tasksCollection } from '@/features/tasks/services/utils/tasks-collection.utils';
import type { UpdateTaskStatusRequest } from '@/features/tasks/types/task.dto';

export function useUpdateTaskStatus() {
  return useDataMutation<Task, UpdateTaskStatusRequest>({
    mutationKey: taskKeys.updateStatus(),
    mutationFn: ({ id, status }) => tasksCollection.update(id, { status }),
    invalidateKeys: [taskKeys.all()],
  });
}
