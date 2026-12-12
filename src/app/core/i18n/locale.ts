export type Locale = 'pt' | 'en';

export const LOCALES: readonly Locale[] = ['pt', 'en'];

export interface LocalizedString {
  pt: string;
  en: string;
}

export function localized(pt: string, en: string): LocalizedString {
  return { pt, en };
}

export function sameInEveryLocale(text: string): LocalizedString {
  return { pt: text, en: text };
}

export function resolveLocale(value: LocalizedString, locale: Locale): string {
  return value[locale];
}
