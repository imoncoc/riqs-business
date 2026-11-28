import {
  RIQS_IT_DOCUMENT_EXTENSIONS,
  RIQS_IT_DOCUMENT_MAX_BYTES,
  RIQS_IT_IMAGE_EXTENSIONS,
  RIQS_IT_IMAGE_MAX_BYTES,
} from '@/features/riqs-it/constants/riqs-it-attachment.constants';
import type { RiqsNoteAttachment } from '@/features/riqs-it/types/riqs-it.types';

export type AttachmentKind = RiqsNoteAttachment['kind'];

export type AttachmentValidationError = 'TYPE_NOT_ALLOWED' | 'TOO_LARGE' | 'ALREADY_ATTACHED';

export interface AttachmentFileInfo {
  name: string;
  size: number;
}

export function getFileExtension(fileName: string): string {
  const dotIndex = fileName.lastIndexOf('.');
  return dotIndex <= 0 ? '' : fileName.slice(dotIndex + 1).toLowerCase();
}

/**
 * Documents: pdf, Office, txt and archives up to 10 MB.
 * Images: common image types up to 100 MB (separate "Upload image" button).
 * The same file name cannot be attached twice.
 */
export function validateAttachment(
  file: AttachmentFileInfo,
  kind: AttachmentKind,
  existing: RiqsNoteAttachment[]
): AttachmentValidationError | null {
  const extension = getFileExtension(file.name);
  const allowed: readonly string[] =
    kind === 'image' ? RIQS_IT_IMAGE_EXTENSIONS : RIQS_IT_DOCUMENT_EXTENSIONS;
  const maxBytes = kind === 'image' ? RIQS_IT_IMAGE_MAX_BYTES : RIQS_IT_DOCUMENT_MAX_BYTES;

  if (!allowed.includes(extension)) return 'TYPE_NOT_ALLOWED';
  if (file.size > maxBytes) return 'TOO_LARGE';
  if (existing.some((attachment) => attachment.name === file.name)) return 'ALREADY_ATTACHED';
  return null;
}

export function toAttachment(file: AttachmentFileInfo, kind: AttachmentKind): RiqsNoteAttachment {
  return {
    id: crypto.randomUUID(),
    name: file.name,
    extension: getFileExtension(file.name),
    sizeBytes: file.size,
    kind,
  };
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
