import { MOCK_LATENCY_MS } from '@/constants/app.constants';
import type { BaseEntity } from '@/shared/types/common.types';

/**
 * In-browser stand-in for a backend collection, persisted in localStorage.
 * Feature services call this today; when a real API exists, only the service hooks change.
 */
export interface MockCollection<T extends BaseEntity> {
  list: () => Promise<T[]>;
  getById: (id: string) => Promise<T | undefined>;
  insert: (data: Omit<T, keyof BaseEntity>) => Promise<T>;
  update: (id: string, patch: Partial<Omit<T, keyof BaseEntity>>) => Promise<T>;
  remove: (id: string) => Promise<void>;
}

export function createMockCollection<T extends BaseEntity>(
  storageKey: string,
  seed: T[] = []
): MockCollection<T> {
  function readAll(): T[] {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? (JSON.parse(raw) as T[]) : seed;
    } catch {
      return seed;
    }
  }

  function writeAll(items: T[]) {
    try {
      localStorage.setItem(storageKey, JSON.stringify(items));
    } catch {
      // Storage can be unavailable (private mode, quota). Data then lives only for this call.
    }
  }

  return {
    async list() {
      await wait();
      return readAll();
    },

    async getById(id) {
      await wait();
      return readAll().find((item) => item.id === id);
    },

    async insert(data) {
      await wait();
      const now = new Date().toISOString();
      const item = { ...data, id: crypto.randomUUID(), createdAt: now, updatedAt: now } as T;
      writeAll([item, ...readAll()]);
      return item;
    },

    async update(id, patch) {
      await wait();
      const items = readAll();
      const existing = items.find((item) => item.id === id);
      if (!existing) throw new Error(`Item ${id} not found in ${storageKey}`);
      const updated = { ...existing, ...patch, updatedAt: new Date().toISOString() };
      writeAll(items.map((item) => (item.id === id ? updated : item)));
      return updated;
    },

    async remove(id) {
      await wait();
      writeAll(readAll().filter((item) => item.id !== id));
    },
  };
}

function wait() {
  return new Promise<void>((resolve) => setTimeout(resolve, MOCK_LATENCY_MS));
}
