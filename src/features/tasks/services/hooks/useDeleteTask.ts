import { useDataMutation } from '@/app/hooks/useDataMutation';
import { taskKeys } from '@/features/tasks/services/constants/query-keys';
import { tasksCollection } from '@/features/tasks/services/utils/tasks-collection.utils';

export function useDeleteTask() {
  return useDataMutation<void, string>({
    mutationKey: taskKeys.remove(),
    mutationFn: (id) => tasksCollection.remove(id),
    invalidateKeys: [taskKeys.all()],
  });
}
