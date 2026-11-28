import type { UserRole } from '@/entity-models/user.model';
import type {
  RiqsItPermissions,
  RiqsItRole,
  RiqsItViewer,
  RiqsNote,
  RiqsNoteComment,
} from '@/features/riqs-it/types/riqs-it.types';

/**
 * Maps an app user role to a RiQS IT role.
 * Power User and Management moderate the unit board; everyone else is a regular member.
 */
export function getRiqsItRole(userRole: UserRole, isRiqsAdmin: boolean): RiqsItRole {
  if (isRiqsAdmin) return 'riqs-admin';
  return userRole === 'power' || userRole === 'management' ? 'moderator' : 'member';
}

/**
 * Who can do what — follows the official Roles & Rights sheet (RiQS-IT):
 * - RiQS Administrator: read-only unit board, no personal board.
 * - Only the author edits a note or comment.
 * - Author deletes own; moderators delete any note or comment on the unit board.
 * - Author moves own; moderators also move others' unit notes. Nobody moves a pinned note.
 * - Only moderators pin, and only on the unit board.
 */
export function getRiqsItPermissions(viewer: RiqsItViewer): RiqsItPermissions {
  const isReadOnly = viewer.role === 'riqs-admin';
  const isModerator = viewer.role === 'moderator';
  const isAuthor = (item: { authorId: string }) => item.authorId === viewer.id;

  return {
    canSeePersonalBoard: !isReadOnly,
    canCreateNote: !isReadOnly,
    canComment: !isReadOnly,
    canPin: isModerator,
    canEditNote: (note: RiqsNote) => !isReadOnly && isAuthor(note),
    canDeleteNote: (note: RiqsNote) =>
      !isReadOnly && (isAuthor(note) || (isModerator && note.board === 'unit')),
    canMoveNote: (note: RiqsNote) =>
      !isReadOnly && !note.isPinned && (isAuthor(note) || (isModerator && note.board === 'unit')),
    canEditComment: (comment: RiqsNoteComment) => !isReadOnly && isAuthor(comment),
    canDeleteComment: (comment: RiqsNoteComment) =>
      !isReadOnly && (isAuthor(comment) || isModerator),
  };
}
