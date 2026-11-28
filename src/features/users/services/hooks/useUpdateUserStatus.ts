import { useDataMutation } from '@/app/hooks/useDataMutation';
import type { User } from '@/entity-models/user.model';
import { userKeys } from '@/features/users/services/constants/query-keys';
import { usersCollection } from '@/features/users/services/utils/users-collection.utils';
import type { UpdateUserStatusRequest } from '@/features/users/types/user.dto';

export function useUpdateUserStatus() {
  return useDataMutation<User, UpdateUserStatusRequest>({
    mutationKey: userKeys.updateStatus(),
    mutationFn: ({ id, isActive }) => usersCollection.update(id, { isActive }),
    invalidateKeys: [userKeys.all()],
  });
}
