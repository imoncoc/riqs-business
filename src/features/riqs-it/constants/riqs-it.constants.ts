/** Limits and defaults from the RiQS IT business rules. */
export const RIQS_IT = {
  TITLE_MAX_LENGTH: 50,
  ORDER_NUMBER_DEFAULT: 100,
  ORDER_NUMBER_INCREMENT: 10,
  BADGE_MAX_COUNT: 99,
  DRAWER_MIN_WIDTH: 360,
  DRAWER_MAX_WIDTH: 800,
  DRAWER_DEFAULT_WIDTH: 480,
} as const;

/**
 * Note background palette (5 × 4 grid, same colours as RiQS).
 * These are user-chosen content colours stored with each note, not UI theme colours.
 */
export const RIQS_IT_NOTE_COLORS = [
  '#C9FFC9',
  '#DDFFF9',
  '#FAE5FF',
  '#DEF7FF',
  '#E6E7FF',
  '#B1EFB1',
  '#BFF7EC',
  '#FDCCFF',
  '#BBEAF9',
  '#B0B1F2',
  '#FFF5E6',
  '#E1EFFF',
  '#FFEAEA',
  '#FFFDC9',
  '#F2F2F2',
  '#FFE1B6',
  '#A9D2FF',
  '#FDB0B0',
  '#F8F592',
  '#D7D7D7',
] as const;

export const RIQS_IT_DEFAULT_NOTE_COLOR = RIQS_IT_NOTE_COLORS[13];
