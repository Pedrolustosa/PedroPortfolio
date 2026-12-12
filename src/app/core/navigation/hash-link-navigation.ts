import { DOCUMENT, ViewportScroller } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Router } from '@angular/router';

import { HOME_PATH } from './url-path';
import { HomeNavigation } from './home-navigation';

const PRIMARY_MOUSE_BUTTON = 0;

@Injectable({ providedIn: 'root' })
export class HashLinkNavigation {
  private readonly router = inject(Router);
  private readonly viewportScroller = inject(ViewportScroller);
  private readonly document = inject(DOCUMENT);
  private readonly homeNavigation = inject(HomeNavigation);

  routeHashLinkClick(event: MouseEvent): void {
    const sectionId = this.sectionIdOutsideHomePage(event);

    if (sectionId === null) {
      return;
    }

    event.preventDefault();
    this.showSection(sectionId);
  }

  private sectionIdOutsideHomePage(event: MouseEvent): string | null {
    if (isModifiedClick(event) || this.homeNavigation.isOnHomePage()) {
      return null;
    }

    const link = (event.target as Element | null)?.closest('a[href^="#"]');
    return link?.getAttribute('href')?.slice(1) || null;
  }

  private showSection(sectionId: string): void {
    if (this.document.getElementById(sectionId)) {
      this.viewportScroller.scrollToAnchor(sectionId);
      return;
    }

    this.router.navigate([HOME_PATH], { fragment: sectionId });
  }
}

function isModifiedClick(event: MouseEvent): boolean {
  return (
    event.defaultPrevented ||
    event.button !== PRIMARY_MOUSE_BUTTON ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  );
}
