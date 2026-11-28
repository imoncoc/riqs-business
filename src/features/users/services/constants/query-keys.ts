export const userKeys = {
  all: () => ['users'] as const,
  lists: () => ['users', 'list'] as const,
  updateStatus: () => ['users', 'update-status'] as const,
};
