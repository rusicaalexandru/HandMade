import type { Lang } from '../i18n/ui';

export interface Localized {
  en: string;
  pt: string;
}

export function pick(
  value: Localized | string | undefined | null,
  lang: Lang,
): string {
  if (!value) return '';
  if (typeof value === 'string') return value;
  return value[lang] ?? value.en;
}

/** Localized alt text for images, with an English fallback. */
export function imageAlt(
  value: Localized | string | undefined,
  fallback: string,
  lang: Lang,
): string {
  return pick(value, lang) || fallback;
}
