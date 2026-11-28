import type { en } from '@/i18n/locales/en';

type DeepStringify<T> = { [K in keyof T]: T[K] extends string ? string : DeepStringify<T[K]> };

/** Every locale must provide exactly the keys defined in `en`. */
export type TranslationShape = DeepStringify<typeof en>;
