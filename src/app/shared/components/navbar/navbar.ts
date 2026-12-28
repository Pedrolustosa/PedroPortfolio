import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

import { throttleToAnimationFrame } from '@core/browser/animation-frame-throttle';
import { TranslationKey } from '@core/i18n/translations';
import { HOME_PATH, pathOf } from '@core/navigation/url-path';
import { LanguageService } from '@core/services/language.service';
import { ThemeService } from '@core/services/theme.service';
import { HomeLinkDirective } from '../../directives/home-link.directive';
import { Icon } from '../../icon/icon';
import { TranslatePipe } from '../../pipes/translate.pipe';

interface NavItem {
  sectionId: string;
  label: TranslationKey;
}

const ACTIVE_SECTION_THRESHOLD_PX = 140;

const FIRST_SECTION_ID = 'home';

const PROJECTS_SECTION_ID = 'projects';

const PROJECT_PATH_PREFIX = '/projects/';

const NO_SECTION_ID = '';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-navbar',
  imports: [Icon, TranslatePipe, HomeLinkDirective],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  host: {
    '(window:scroll)': 'updateActiveSectionOnScroll()',
    '(document:keydown.escape)': 'dismissMenu()',
  },
})
export class Navbar {
  protected readonly navItems: readonly NavItem[] = [
    { sectionId: 'home', label: 'nav.home' },
    { sectionId: 'about', label: 'nav.about' },
    { sectionId: 'skills', label: 'nav.skills' },
    { sectionId: 'projects', label: 'nav.projects' },
    { sectionId: 'experience', label: 'nav.experience' },
    { sectionId: 'journey', label: 'nav.journey' },
    { sectionId: 'education', label: 'nav.education' },
    { sectionId: 'certifications', label: 'nav.certifications' },
  ];

  protected readonly isMenuOpen = signal(false);
  protected readonly activeSection = signal(FIRST_SECTION_ID);

  protected readonly themeService = inject(ThemeService);
  protected readonly language = inject(LanguageService);

  private readonly menuToggle = viewChild.required<ElementRef<HTMLButtonElement>>('menuToggle');
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));

  protected readonly updateActiveSectionOnScroll = throttleToAnimationFrame(() =>
    this.updateActiveSection(),
  );

  constructor() {
    inject(Router)
      .events.pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => this.highlightSectionFor(pathOf(event.urlAfterRedirects)));

    afterNextRender(() => this.updateActiveSection());
  }

  protected toggleMenu(): void {
    this.isMenuOpen.update((isOpen) => !isOpen);
  }

  protected closeMenu(): void {
    this.isMenuOpen.set(false);
  }

  protected dismissMenu(): void {
    if (!this.isMenuOpen()) {
      return;
    }

    this.closeMenu();
    this.menuToggle().nativeElement.focus();
  }

  private highlightSectionFor(path: string): void {
    if (path !== HOME_PATH) {
      this.activeSection.set(
        path.startsWith(PROJECT_PATH_PREFIX) ? PROJECTS_SECTION_ID : NO_SECTION_ID,
      );
      return;
    }

    if (this.isBrowser) {
      requestAnimationFrame(() => this.updateActiveSection());
    }
  }

  private updateActiveSection(): void {
    if (!this.isBrowser) {
      return;
    }

    const sections = Array.from(this.document.querySelectorAll<HTMLElement>('section[id]'));
    if (sections.length === 0) {
      return;
    }

    const passedSections = sections.filter(
      (section) => section.getBoundingClientRect().top <= ACTIVE_SECTION_THRESHOLD_PX,
    );

    this.activeSection.set(passedSections.at(-1)?.id ?? FIRST_SECTION_ID);
  }
}
