import type { RiqsNoteAttachment } from '@/features/riqs-it/types/riqs-it.types';
import {
  getFileExtension,
  validateAttachment,
} from '@/features/riqs-it/utils/riqs-it-attachment.utils';

const MB = 1024 * 1024;

describe('attachments', () => {
  it('reads the extension in lower case', () => {
    expect(getFileExtension('Report.PDF')).toBe('pdf');
    expect(getFileExtension('archive.tar.7z')).toBe('7z');
    expect(getFileExtension('noextension')).toBe('');
  });

  it('documents: allowed types up to 10 MB', () => {
    expect(validateAttachment({ name: 'a.pdf', size: 10 * MB }, 'document', [])).toBeNull();
    expect(validateAttachment({ name: 'a.pdf', size: 10 * MB + 1 }, 'document', [])).toBe(
      'TOO_LARGE'
    );
    expect(validateAttachment({ name: 'a.exe', size: 1 }, 'document', [])).toBe('TYPE_NOT_ALLOWED');
  });

  it('images: image types up to 100 MB', () => {
    expect(validateAttachment({ name: 'a.png', size: 50 * MB }, 'image', [])).toBeNull();
    expect(validateAttachment({ name: 'a.pdf', size: 1 }, 'image', [])).toBe('TYPE_NOT_ALLOWED');
  });

  it('rejects the same file twice', () => {
    const existing: RiqsNoteAttachment[] = [
      { id: '1', name: 'a.pdf', extension: 'pdf', sizeBytes: 1, kind: 'document' },
    ];
    expect(validateAttachment({ name: 'a.pdf', size: 1 }, 'document', existing)).toBe(
      'ALREADY_ATTACHED'
    );
  });
});
