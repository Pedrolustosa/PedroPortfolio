import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import indexHtml from '../../../index.html' with { loader: 'text' };
import { LanguageService } from './language.service';
import { ThemeService } from './theme.service';

const THEME_KEY = 'pedro-portfolio-theme';

const LOCALE_KEY = 'pedro-portfolio-locale';

const firstPaintScript = new DOMParser()
  .parseFromString(indexHtml, 'text/html')
  .querySelector('head script:not([src])')!.textContent;

const root = document.documentElement;

const readRootState = () => ({
  theme: root.getAttribute('data-theme'),
  colorScheme: root.style.colorScheme,
  lang: root.lang,
});

const resetRoot = () => {
  root.removeAttribute('data-theme');
  root.removeAttribute('style');
  root.removeAttribute('lang');
};

const stateAfterFirstPaintScript = () => {
  resetRoot();
  const script = document.createElement('script');
  script.textContent = firstPaintScript;
  document.head.append(script);
  script.remove();
  return readRootState();
};

const stateAfterServices = () => {
  resetRoot();
  TestBed.inject(ThemeService).applyStoredTheme();
  TestBed.inject(LanguageService).applyStoredLocale();
  return readRootState();
};

describe('first paint preferences', () => {
  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideZonelessChangeDetection()] });
  });

  afterEach(() => {
    localStorage.clear();
    resetRoot();
  });

  for (const theme of ['light', 'dark', 'unsupported']) {
    for (const locale of ['pt', 'en', 'unsupported']) {
      it(`match the services for stored theme "${theme}" and locale "${locale}"`, () => {
        localStorage.setItem(THEME_KEY, theme);
        localStorage.setItem(LOCALE_KEY, locale);

        const firstPaint = stateAfterFirstPaintScript();

        expect(firstPaint.theme).not.toBeNull();
        expect(firstPaint).toEqual(stateAfterServices());
      });
    }
  }

  for (const prefersLight of [true, false]) {
    for (const language of ['pt-BR', 'en-US', 'fr-FR']) {
      it(`match the services for system light=${prefersLight} and language ${language}`, () => {
        vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: prefersLight } as MediaQueryList);
        vi.spyOn(navigator, 'language', 'get').mockReturnValue(language);

        const firstPaint = stateAfterFirstPaintScript();

        expect(firstPaint.theme).toBe(prefersLight ? 'light' : 'dark');
        expect(firstPaint).toEqual(stateAfterServices());
      });
    }
  }
});
