// Public API of the RiQS IT feature: the business rules only (no screens yet).
// See docs/business/riqs-it-business-rules.en.md (English) and .bn.md (Bangla).
export { getRiqsItPermissions, getRiqsItRole } from './utils/riqs-it-permissions.utils';
export {
  countUnread,
  formatBadgeCount,
  getOrderNumberBetween,
  getOrderNumberForMove,
  getTopOrderNumber,
  isNoteContentEmpty,
  isNoteUnread,
  splitAndSortNotes,
} from './utils/riqs-it-notes.utils';
export { validateAttachment } from './utils/riqs-it-attachment.utils';
export type {
  RiqsItBoard,
  RiqsItPermissions,
  RiqsItRole,
  RiqsItViewer,
  RiqsNote,
  RiqsNoteAttachment,
  RiqsNoteComment,
} from './types/riqs-it.types';
