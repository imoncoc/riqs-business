import { useCreateTask } from '@/features/tasks/services/hooks/useCreateTask';
import { useDeleteTask } from '@/features/tasks/services/hooks/useDeleteTask';
import { useGetTasks } from '@/features/tasks/services/hooks/useGetTasks';
import { useUpdateTaskStatus } from '@/features/tasks/services/hooks/useUpdateTaskStatus';

/** Public API of the tasks data layer. Always use `TaskService.useXxx()`. */
export const TaskService = {
  useGetTasks,
  useCreateTask,
  useUpdateTaskStatus,
  useDeleteTask,
};
