import type { TaskStatus } from '@/entity-models/task.model';

export interface CreateTaskRequest {
  title: string;
}

export interface UpdateTaskStatusRequest {
  id: string;
  status: TaskStatus;
}
