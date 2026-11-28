export const taskKeys = {
  all: () => ['tasks'] as const,
  lists: () => ['tasks', 'list'] as const,
  create: () => ['tasks', 'create'] as const,
  updateStatus: () => ['tasks', 'update-status'] as const,
  remove: () => ['tasks', 'remove'] as const,
};
