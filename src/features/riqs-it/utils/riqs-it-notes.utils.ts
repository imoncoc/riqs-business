import { RIQS_IT } from '@/features/riqs-it/constants/riqs-it.constants';
import type { RiqsNote } from '@/features/riqs-it/types/riqs-it.types';

export interface SplitRiqsNotes {
  pinned: RiqsNote[];
  others: RiqsNote[];
}

/** Highest order first. On the unit board, pinned notes go into their own section on top. */
export function splitAndSortNotes(notes: RiqsNote[]): SplitRiqsNotes {
  const sorted = [...notes].sort((a, b) => b.orderNumber - a.orderNumber);
  return {
    pinned: sorted.filter((note) => note.isPinned),
    others: sorted.filter((note) => !note.isPinned),
  };
}

/** Order number for a new note so it lands at the top of the board. */
export function getTopOrderNumber(notes: RiqsNote[]): number {
  if (notes.length === 0) return RIQS_IT.ORDER_NUMBER_DEFAULT;
  return Math.max(...notes.map((note) => note.orderNumber)) + RIQS_IT.ORDER_NUMBER_INCREMENT;
}

/**
 * Order number for a note dropped between `above` (higher order) and `below` (lower order):
 * at the top → above-most + 10, at the bottom → below-most ÷ 2, in between → the average.
 */
export function getOrderNumberBetween(above: number | null, below: number | null): number {
  if (above === null && below === null) return RIQS_IT.ORDER_NUMBER_DEFAULT;
  if (above === null) return (below as number) + RIQS_IT.ORDER_NUMBER_INCREMENT;
  if (below === null) return above / 2;
  return (above + below) / 2;
}

/**
 * New order number when moving `noteId` to `targetIndex` inside `orderedNotes`
 * (already sorted highest first). Returns null when nothing changes.
 */
export function getOrderNumberForMove(
  orderedNotes: RiqsNote[],
  noteId: string,
  targetIndex: number
): number | null {
  const currentIndex = orderedNotes.findIndex((note) => note.id === noteId);
  if (currentIndex === -1 || currentIndex === targetIndex) return null;

  const withoutNote = orderedNotes.filter((note) => note.id !== noteId);
  const index = Math.min(Math.max(targetIndex, 0), withoutNote.length);
  const above = withoutNote[index - 1]?.orderNumber ?? null;
  const below = withoutNote[index]?.orderNumber ?? null;
  return getOrderNumberBetween(above, below);
}

/** A unit note is new for the viewer until they have seen it. Own notes are never new. */
export function isNoteUnread(note: RiqsNote, viewerId: string): boolean {
  return (
    note.board === 'unit' && note.authorId !== viewerId && !note.readByUserIds.includes(viewerId)
  );
}

export function countUnread(notes: RiqsNote[], viewerId: string): number {
  return notes.filter((note) => isNoteUnread(note, viewerId)).length;
}

/** Badge text: the count up to 99, then "99+". Empty when there is nothing unread. */
export function formatBadgeCount(count: number): string {
  if (count <= 0) return '';
  return count > RIQS_IT.BADGE_MAX_COUNT ? `${RIQS_IT.BADGE_MAX_COUNT}+` : String(count);
}

/** True when the editor produced no visible text. */
export function isNoteContentEmpty(html: string): boolean {
  const text = html
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .trim();
  return text.length === 0;
}
