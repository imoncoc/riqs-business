import type { BaseEntity } from '@/shared/types/common.types';

export type RiqsItBoard = 'personal' | 'unit';

/**
 * RiQS IT roles. Group Administrator and Administrator behave exactly like Professional here,
 * so they share the `member` role.
 */
export type RiqsItRole = 'riqs-admin' | 'moderator' | 'member';

export interface RiqsNoteAttachment {
  id: string;
  name: string;
  /** Lower-case file extension without the dot. */
  extension: string;
  sizeBytes: number;
  kind: 'document' | 'image';
}

export interface RiqsNote extends BaseEntity {
  board: RiqsItBoard;
  /** Unit the note belongs to. Personal notes keep the unit they were written in. */
  unitName: string;
  title: string;
  /** Sanitised HTML from the note editor. */
  contentHtml: string;
  backgroundColor: string;
  attachments: RiqsNoteAttachment[];
  mentionedUserIds: string[];
  authorId: string;
  authorName: string;
  /** Lists are sorted by this, highest first. */
  orderNumber: number;
  isPinned: boolean;
  /** Users who have seen this unit note. The author always counts as having read it. */
  readByUserIds: string[];
  commentCount: number;
}

export interface RiqsNoteComment extends BaseEntity {
  noteId: string;
  /** Set when this comment is a reply to another comment. */
  parentCommentId: string | null;
  text: string;
  authorId: string;
  authorName: string;
}

/** The person using RiQS IT right now. */
export interface RiqsItViewer {
  id: string;
  name: string;
  role: RiqsItRole;
}

export interface RiqsItPermissions {
  canSeePersonalBoard: boolean;
  canCreateNote: boolean;
  canComment: boolean;
  canPin: boolean;
  canEditNote: (note: RiqsNote) => boolean;
  canDeleteNote: (note: RiqsNote) => boolean;
  canMoveNote: (note: RiqsNote) => boolean;
  canEditComment: (comment: RiqsNoteComment) => boolean;
  canDeleteComment: (comment: RiqsNoteComment) => boolean;
}
