import { DOCUMENT } from '@angular/common';
import { DestroyRef, Injectable, Injector, effect, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Meta } from '@angular/platform-browser';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

import { Locale, resolveLocale } from '../i18n/locale';
import { HOME_PATH, pathOf } from '../navigation/url-path';
import { LanguageService } from '../services/language.service';
import { SITE_ORIGIN } from '../site';
import { DEFAULT_PAGE_SEO, PageSeo } from './page-seo';

const OPEN_GRAPH_LOCALES: Record<Locale, string> = {
  pt: 'pt_BR',
  en: 'en_US',
};

@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);
  private readonly router = inject(Router);
  private readonly language = inject(LanguageService);
  private readonly injector = inject(Injector);
  private readonly destroyRef = inject(DestroyRef);

  private readonly page = signal<PageSeo>(DEFAULT_PAGE_SEO);
  private readonly path = signal(HOME_PATH);

  trackPageMetadata(): void {
    this.router.events
      .pipe(
        filter((event) => event instanceof NavigationEnd),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((event) => this.path.set(pathOf(event.urlAfterRedirects)));

    effect(() => this.renderPage(this.page(), this.language.locale()), { injector: this.injector });
    effect(() => this.renderCanonicalUrl(this.path()), { injector: this.injector });
  }

  describePage(page: PageSeo): void {
    this.page.set(page);
  }

  resetPage(): void {
    this.page.set(DEFAULT_PAGE_SEO);
  }

  private renderPage(page: PageSeo, locale: Locale): void {
    const description = resolveLocale(page.description, locale);
    const socialDescription = resolveLocale(page.socialDescription, locale);

    this.meta.updateTag({
      name: 'robots',
      content: page.isIndexable === false ? 'noindex' : 'index, follow',
    });
    this.meta.updateTag({ name: 'description', content: description });
    this.meta.updateTag({ property: 'og:title', content: page.title });
    this.meta.updateTag({ property: 'og:description', content: socialDescription });
    this.meta.updateTag({ property: 'og:locale', content: OPEN_GRAPH_LOCALES[locale] });
    this.meta.updateTag({ name: 'twitter:title', content: page.title });
    this.meta.updateTag({ name: 'twitter:description', content: socialDescription });
  }

  private renderCanonicalUrl(path: string): void {
    const url = SITE_ORIGIN + path;

    this.document.querySelector('link[rel="canonical"]')?.setAttribute('href', url);
    this.meta.updateTag({ property: 'og:url', content: url });
  }
}
