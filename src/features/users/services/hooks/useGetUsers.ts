import { useDataQuery } from '@/app/hooks/useDataQuery';
import type { User } from '@/entity-models/user.model';
import { userKeys } from '@/features/users/services/constants/query-keys';
import { usersCollection } from '@/features/users/services/utils/users-collection.utils';

export function useGetUsers() {
  return useDataQuery<User[]>({
    queryKey: userKeys.lists(),
    queryFn: usersCollection.list,
  });
}
