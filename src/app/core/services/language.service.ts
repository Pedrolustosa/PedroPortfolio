import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';

import { PreferenceStorage } from '../browser/preference-storage';
import { LOCALES, Locale, LocalizedString, resolveLocale } from '../i18n/locale';
import { TRANSLATIONS, TranslationKey } from '../i18n/translations';

const STORAGE_KEY = 'pedro-portfolio-locale';

const DEFAULT_LOCALE: Locale = 'pt';

const HTML_LANG: Record<Locale, string> = {
  pt: 'pt-BR',
  en: 'en',
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  private readonly document = inject(DOCUMENT);
  private readonly preferences = inject(PreferenceStorage);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly activeLocale = signal<Locale>(this.storedOrBrowserLocale());

  readonly locale = this.activeLocale.asReadonly();

  applyStoredLocale(): void {
    this.applyToDocument(this.locale());
  }

  toggle(): void {
    this.setLocale(this.locale() === 'pt' ? 'en' : 'pt');
  }

  setLocale(locale: Locale): void {
    this.activeLocale.set(locale);
    this.applyToDocument(locale);
    this.preferences.write(STORAGE_KEY, locale);
  }

  translate(key: TranslationKey): string {
    return TRANSLATIONS[key][this.locale()];
  }

  localize(value: LocalizedString): string {
    return resolveLocale(value, this.locale());
  }

  private applyToDocument(locale: Locale): void {
    this.document.documentElement.setAttribute('lang', HTML_LANG[locale]);
  }

  private storedOrBrowserLocale(): Locale {
    return this.preferences.read(STORAGE_KEY, LOCALES) ?? this.browserLocale();
  }

  private browserLocale(): Locale {
    if (!this.isBrowser) {
      return DEFAULT_LOCALE;
    }

    const browserLanguage = this.document.defaultView?.navigator.language.toLowerCase();
    return browserLanguage?.startsWith('en') ? 'en' : DEFAULT_LOCALE;
  }
}
