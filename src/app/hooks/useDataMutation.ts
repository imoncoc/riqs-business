import { useMutation, useQueryClient, type QueryKey } from '@tanstack/react-query';

export interface UseDataMutationOptions<TData, TVariables> {
  mutationKey: QueryKey;
  mutationFn: (variables: TVariables) => Promise<TData>;
  /** Queries to refetch after a successful write. */
  invalidateKeys?: QueryKey[];
}

/** Single entry point for writes. Never retries automatically. */
export function useDataMutation<TData, TVariables>({
  mutationKey,
  mutationFn,
  invalidateKeys = [],
}: UseDataMutationOptions<TData, TVariables>) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationKey,
    mutationFn,
    retry: 0,
    onSuccess: () =>
      Promise.all(invalidateKeys.map((queryKey) => queryClient.invalidateQueries({ queryKey }))),
  });
}
