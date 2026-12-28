import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';

import { TranslationKey } from '@core/i18n/translations';
import { ActiveSection } from '@core/navigation/active-section';
import { LanguageService } from '@core/services/language.service';
import { ThemeService } from '@core/services/theme.service';
import { HomeLinkDirective } from '@shared/directives/home-link.directive';
import { Icon } from '@shared/icon/icon';
import { TranslatePipe } from '@shared/pipes/translate.pipe';

interface NavItem {
  sectionId: string;
  label: TranslationKey;
}

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-navbar',
  imports: [Icon, TranslatePipe, HomeLinkDirective],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
  host: {
    '(window:scroll)': 'activeSection.updateOnScroll()',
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

  protected readonly activeSection = inject(ActiveSection);
  protected readonly themeService = inject(ThemeService);
  protected readonly language = inject(LanguageService);

  private readonly menuToggle = viewChild.required<ElementRef<HTMLButtonElement>>('menuToggle');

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
}
