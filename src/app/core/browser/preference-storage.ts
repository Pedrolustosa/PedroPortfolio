import { Injectable, inject } from '@angular/core';

import { BROWSER_STORAGE } from './browser-storage';

@Injectable({ providedIn: 'root' })
export class PreferenceStorage {
  private readonly storage = inject(BROWSER_STORAGE);

  read<T extends string>(key: string, allowedValues: readonly T[]): T | null {
    const stored = this.readRaw(key);
    return allowedValues.find((value) => value === stored) ?? null;
  }

  write(key: string, value: string): boolean {
    try {
      this.storage?.setItem(key, value);
      return this.storage !== null;
    } catch {
      return false;
    }
  }

  private readRaw(key: string): string | null {
    try {
      return this.storage?.getItem(key) ?? null;
    } catch {
      return null;
    }
  }
}
