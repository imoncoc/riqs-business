import { useQuery, type QueryKey } from '@tanstack/react-query';

export interface UseDataQueryOptions<TData> {
  queryKey: QueryKey;
  queryFn: () => Promise<TData>;
  enabled?: boolean;
  staleTime?: number;
}

/** Single entry point for reads. Feature service hooks call this — components never do. */
export function useDataQuery<TData>({
  queryKey,
  queryFn,
  enabled,
  staleTime,
}: UseDataQueryOptions<TData>) {
  return useQuery({ queryKey, queryFn, enabled, staleTime });
}
