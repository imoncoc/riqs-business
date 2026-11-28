const MB = 1024 * 1024;

export const RIQS_IT_DOCUMENT_EXTENSIONS = [
  'pdf',
  'doc',
  'docx',
  'xls',
  'xlsx',
  'ppt',
  'pptx',
  'txt',
  'zip',
  'rar',
  '7z',
] as const;

export const RIQS_IT_IMAGE_EXTENSIONS = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'bmp'] as const;

export const RIQS_IT_DOCUMENT_MAX_BYTES = 10 * MB;
export const RIQS_IT_IMAGE_MAX_BYTES = 100 * MB;
