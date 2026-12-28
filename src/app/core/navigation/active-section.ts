import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import { Injectable, PLATFORM_ID, afterNextRender, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

import { throttleToAnimationFrame } from '../browser/animation-frame-throttle';
import { HOME_PATH, pathOf } from './url-path';

const ACTIVE_SECTION_THRESHOLD_PX = 140;

const FIRST_SECTION_ID = 'home';

const PROJECTS_SECTION_ID = 'projects';

const PROJECT_PATH_PREFIX = '/projects/';

const NO_SECTION_ID = '';

@Injectable({ providedIn: 'root' })
export class ActiveSection {
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly activeId = signal(FIRST_SECTION_ID);

  readonly id = this.activeId.asReadonly();

  readonly updateOnScroll = throttleToAnimationFrame(() => this.updateFromScrollPosition());

  constructor() {
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => this.updateFromPath(pathOf(event.urlAfterRedirects)));

    afterNextRender(() => this.updateFromScrollPosition());
  }

  private updateFromPath(path: string): void {
    if (path !== HOME_PATH) {
      this.activeId.set(path.startsWith(PROJECT_PATH_PREFIX) ? PROJECTS_SECTION_ID : NO_SECTION_ID);
      return;
    }

    if (this.isBrowser) {
      requestAnimationFrame(() => this.updateFromScrollPosition());
    }
  }

  private updateFromScrollPosition(): void {
    const sections = Array.from(this.document.querySelectorAll<HTMLElement>('section[id]'));

    if (sections.length === 0) {
      return;
    }

    const passedSections = sections.filter(
      (section) => section.getBoundingClientRect().top <= ACTIVE_SECTION_THRESHOLD_PX,
    );

    this.activeId.set(passedSections.at(-1)?.id ?? FIRST_SECTION_ID);
  }
}
