export const APP_NAME = 'Personal RiQS';

/** Placeholder unit / organisation shown in the shell until real authentication exists. */
export const UNIT_NAME = 'Marketing1';
export const ORGANISATION_NAME = '1-QA-RIQS';

/** Every localStorage key the app uses — keep them in one place to avoid collisions. */
export const STORAGE_KEYS = {
  config: 'personal-riqs:config',
  tasks: 'personal-riqs:tasks',
  users: 'personal-riqs:users',
} as const;

/** Simulated network latency for the mock data layer (no backend yet). */
export const MOCK_LATENCY_MS = 300;
