import type { RiqsNote } from '@/features/riqs-it/types/riqs-it.types';
import {
  countUnread,
  formatBadgeCount,
  getOrderNumberBetween,
  getOrderNumberForMove,
  getTopOrderNumber,
  isNoteContentEmpty,
  isNoteUnread,
  splitAndSortNotes,
} from '@/features/riqs-it/utils/riqs-it-notes.utils';

function makeNote(id: string, overrides: Partial<RiqsNote> = {}): RiqsNote {
  return {
    id,
    board: 'unit',
    unitName: 'Unit',
    title: id,
    contentHtml: '',
    backgroundColor: '#fff',
    attachments: [],
    mentionedUserIds: [],
    authorId: 'author',
    authorName: 'Author',
    orderNumber: 100,
    isPinned: false,
    readByUserIds: [],
    commentCount: 0,
    createdAt: '',
    updatedAt: '',
    ...overrides,
  };
}

describe('ordering', () => {
  it('sorts highest order first and puts pinned notes in their own group', () => {
    const { pinned, others } = splitAndSortNotes([
      makeNote('a', { orderNumber: 10 }),
      makeNote('b', { orderNumber: 30 }),
      makeNote('c', { orderNumber: 20, isPinned: true }),
    ]);
    expect(pinned.map((n) => n.id)).toEqual(['c']);
    expect(others.map((n) => n.id)).toEqual(['b', 'a']);
  });

  it('new notes go on top (+10), or start at 100 on an empty board', () => {
    expect(getTopOrderNumber([])).toBe(100);
    expect(getTopOrderNumber([makeNote('a', { orderNumber: 120 })])).toBe(130);
  });

  it('drop at top = next + 10, at bottom = previous ÷ 2, in between = average', () => {
    expect(getOrderNumberBetween(null, 100)).toBe(110);
    expect(getOrderNumberBetween(100, null)).toBe(50);
    expect(getOrderNumberBetween(100, 50)).toBe(75);
  });

  it('computes the new order for a move, or null when nothing changes', () => {
    const list = [
      makeNote('a', { orderNumber: 300 }),
      makeNote('b', { orderNumber: 200 }),
      makeNote('c', { orderNumber: 100 }),
    ];
    expect(getOrderNumberForMove(list, 'c', 0)).toBe(310);
    expect(getOrderNumberForMove(list, 'a', 2)).toBe(50);
    expect(getOrderNumberForMove(list, 'c', 1)).toBe(250);
    expect(getOrderNumberForMove(list, 'b', 1)).toBeNull();
  });
});

describe('unread', () => {
  it('only unit notes by others that the viewer has not seen are unread', () => {
    expect(isNoteUnread(makeNote('a'), 'me')).toBe(true);
    expect(isNoteUnread(makeNote('a', { authorId: 'me' }), 'me')).toBe(false);
    expect(isNoteUnread(makeNote('a', { readByUserIds: ['me'] }), 'me')).toBe(false);
    expect(isNoteUnread(makeNote('a', { board: 'personal' }), 'me')).toBe(false);
    expect(countUnread([makeNote('a'), makeNote('b', { readByUserIds: ['me'] })], 'me')).toBe(1);
  });

  it('badge shows up to 99, then 99+', () => {
    expect(formatBadgeCount(0)).toBe('');
    expect(formatBadgeCount(5)).toBe('5');
    expect(formatBadgeCount(99)).toBe('99');
    expect(formatBadgeCount(100)).toBe('99+');
  });
});

describe('content', () => {
  it('detects empty editor output', () => {
    expect(isNoteContentEmpty('')).toBe(true);
    expect(isNoteContentEmpty('<p></p>')).toBe(true);
    expect(isNoteContentEmpty('<p>&nbsp;</p>')).toBe(true);
    expect(isNoteContentEmpty('<p>x</p>')).toBe(false);
  });
});
