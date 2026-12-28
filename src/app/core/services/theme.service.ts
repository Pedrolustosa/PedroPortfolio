import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, inject, signal } from '@angular/core';

import { PreferenceStorage } from '../browser/preference-storage';

export type ThemeMode = 'light' | 'dark';

const THEME_MODES: readonly ThemeMode[] = ['light', 'dark'];

const STORAGE_KEY = 'pedro-portfolio-theme';

const DEFAULT_THEME: ThemeMode = 'dark';

export const THEME_COLORS: Record<ThemeMode, string> = {
  dark: '#070707',
  light: '#fafaf7',
};

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly preferences = inject(PreferenceStorage);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  private readonly activeTheme = signal<ThemeMode>(this.storedOrSystemTheme());

  readonly theme = this.activeTheme.asReadonly();

  applyStoredTheme(): void {
    this.applyToDocument(this.theme());
  }

  toggle(): void {
    this.setTheme(this.theme() === 'dark' ? 'light' : 'dark');
  }

  setTheme(theme: ThemeMode): void {
    this.activeTheme.set(theme);
    this.applyToDocument(theme);
    this.preferences.write(STORAGE_KEY, theme);
  }

  private applyToDocument(theme: ThemeMode): void {
    const root = this.document.documentElement;
    root.setAttribute('data-theme', theme);
    root.style.colorScheme = theme;

    this.document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', THEME_COLORS[theme]);
  }

  private storedOrSystemTheme(): ThemeMode {
    return this.preferences.read(STORAGE_KEY, THEME_MODES) ?? this.systemTheme();
  }

  private systemTheme(): ThemeMode {
    if (!this.isBrowser) {
      return DEFAULT_THEME;
    }

    const prefersLight = this.document.defaultView?.matchMedia(
      '(prefers-color-scheme: light)',
    ).matches;
    return prefersLight ? 'light' : DEFAULT_THEME;
  }
}
