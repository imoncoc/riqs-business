import { useGetUsers } from '@/features/users/services/hooks/useGetUsers';
import { useUpdateUserStatus } from '@/features/users/services/hooks/useUpdateUserStatus';

/** Public API of the users data layer. Always use `UserService.useXxx()`. */
export const UserService = {
  useGetUsers,
  useUpdateUserStatus,
};
