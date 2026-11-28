/** Fields every stored record has. */
export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

/** Make the given keys optional while keeping the rest required. */
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;
