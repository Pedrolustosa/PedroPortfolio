import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { BROWSER_STORAGE } from './browser-storage';
import { PreferenceStorage } from './preference-storage';

const ALLOWED = ['light', 'dark'] as const;

function createPreferences(storage: Storage | null): PreferenceStorage {
  TestBed.configureTestingModule({
    providers: [provideZonelessChangeDetection(), { provide: BROWSER_STORAGE, useValue: storage }],
  });
  return TestBed.inject(PreferenceStorage);
}

describe('PreferenceStorage', () => {
  afterEach(() => localStorage.clear());

  it('reads a stored value only when it is allowed', () => {
    localStorage.setItem('key', 'light');
    const preferences = createPreferences(localStorage);

    expect(preferences.read('key', ALLOWED)).toBe('light');

    localStorage.setItem('key', 'sepia');

    expect(preferences.read('key', ALLOWED)).toBeNull();
  });

  it('writes values and reports success', () => {
    const preferences = createPreferences(localStorage);

    expect(preferences.write('key', 'dark')).toBe(true);
    expect(localStorage.getItem('key')).toBe('dark');
  });

  it('degrades gracefully without storage', () => {
    const preferences = createPreferences(null);

    expect(preferences.read('key', ALLOWED)).toBeNull();
    expect(preferences.write('key', 'dark')).toBe(false);
  });

  it('swallows storage failures', () => {
    const failingStorage: Pick<Storage, 'getItem' | 'setItem'> = {
      getItem: () => {
        throw new Error('SecurityError');
      },
      setItem: () => {
        throw new Error('QuotaExceededError');
      },
    };
    const preferences = createPreferences(failingStorage as Storage);

    expect(preferences.read('key', ALLOWED)).toBeNull();
    expect(preferences.write('key', 'dark')).toBe(false);
  });
});
