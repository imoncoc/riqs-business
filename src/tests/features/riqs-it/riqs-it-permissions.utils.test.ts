import type {
  RiqsItViewer,
  RiqsNote,
  RiqsNoteComment,
} from '@/features/riqs-it/types/riqs-it.types';
import {
  getRiqsItPermissions,
  getRiqsItRole,
} from '@/features/riqs-it/utils/riqs-it-permissions.utils';

function makeNote(overrides: Partial<RiqsNote>): RiqsNote {
  return {
    id: 'note',
    board: 'unit',
    unitName: 'Unit',
    title: '',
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

function makeComment(authorId: string): RiqsNoteComment {
  return {
    id: 'c',
    noteId: 'note',
    parentCommentId: null,
    text: 'hi',
    authorId,
    authorName: authorId,
    createdAt: '',
    updatedAt: '',
  };
}

const member: RiqsItViewer = { id: 'me', name: 'Me', role: 'member' };
const moderator: RiqsItViewer = { id: 'me', name: 'Me', role: 'moderator' };
const riqsAdmin: RiqsItViewer = { id: 'me', name: 'Me', role: 'riqs-admin' };

describe('getRiqsItRole', () => {
  it('maps Power User and Management to moderator, others to member', () => {
    expect(getRiqsItRole('power', false)).toBe('moderator');
    expect(getRiqsItRole('management', false)).toBe('moderator');
    expect(getRiqsItRole('professional', false)).toBe('member');
  });

  it('RiQS Administrator wins over the user role', () => {
    expect(getRiqsItRole('power', true)).toBe('riqs-admin');
  });
});

describe('getRiqsItPermissions', () => {
  const own = makeNote({ authorId: 'me' });
  const others = makeNote({ authorId: 'someone-else' });
  const pinnedOwn = makeNote({ authorId: 'me', isPinned: true });
  const othersPersonal = makeNote({ authorId: 'someone-else', board: 'personal' });

  it('member: edits, deletes and moves only own notes; cannot pin', () => {
    const p = getRiqsItPermissions(member);
    expect(p.canPin).toBe(false);
    expect(p.canEditNote(own)).toBe(true);
    expect(p.canDeleteNote(own)).toBe(true);
    expect(p.canMoveNote(own)).toBe(true);
    expect(p.canEditNote(others)).toBe(false);
    expect(p.canDeleteNote(others)).toBe(false);
    expect(p.canMoveNote(others)).toBe(false);
  });

  it('moderator: pins, deletes and moves others’ unit notes but never edits them', () => {
    const p = getRiqsItPermissions(moderator);
    expect(p.canPin).toBe(true);
    expect(p.canDeleteNote(others)).toBe(true);
    expect(p.canMoveNote(others)).toBe(true);
    expect(p.canEditNote(others)).toBe(false);
    // Moderator rights apply to the unit board only.
    expect(p.canDeleteNote(othersPersonal)).toBe(false);
  });

  it('nobody moves a pinned note, not even its author', () => {
    expect(getRiqsItPermissions(member).canMoveNote(pinnedOwn)).toBe(false);
    expect(getRiqsItPermissions(moderator).canMoveNote(pinnedOwn)).toBe(false);
  });

  it('RiQS Administrator is read-only with no personal board', () => {
    const p = getRiqsItPermissions(riqsAdmin);
    expect(p.canSeePersonalBoard).toBe(false);
    expect(p.canCreateNote).toBe(false);
    expect(p.canComment).toBe(false);
    expect(p.canPin).toBe(false);
    expect(p.canDeleteNote(own)).toBe(false);
    expect(p.canEditNote(own)).toBe(false);
  });

  it('comments: author edits; author or moderator deletes', () => {
    expect(getRiqsItPermissions(member).canEditComment(makeComment('me'))).toBe(true);
    expect(getRiqsItPermissions(moderator).canEditComment(makeComment('x'))).toBe(false);
    expect(getRiqsItPermissions(member).canDeleteComment(makeComment('x'))).toBe(false);
    expect(getRiqsItPermissions(moderator).canDeleteComment(makeComment('x'))).toBe(true);
  });
});
