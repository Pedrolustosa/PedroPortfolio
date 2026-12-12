import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

import { preferredScrollBehavior } from '../browser/motion';
import { HOME_PATH, pathOf } from './url-path';

@Injectable({ providedIn: 'root' })
export class HomeNavigation {
  private readonly router = inject(Router);
  private readonly document = inject(DOCUMENT);

  isOnHomePage(): boolean {
    return pathOf(this.router.url) === HOME_PATH;
  }

  async navigateToHomeTop(): Promise<void> {
    if (!this.isOnHomePage()) {
      await this.router.navigateByUrl(HOME_PATH);
    }

    this.scrollToTop();
  }

  scrollToTop(): void {
    const view = this.document.defaultView;
    view?.scrollTo({ top: 0, behavior: preferredScrollBehavior(view) });
  }
}
