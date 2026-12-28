import { DOCUMENT } from '@angular/common';
import { provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { localized } from '@core/i18n/locale';
import { LanguageService } from '@core/services/language.service';
import { SITE_ORIGIN } from '@core/site';
import { SeoService } from './seo.service';

describe('SeoService', () => {
  let document: Document;
  let seo: SeoService;
  let language: LanguageService;

  const metaContent = (selector: string) =>
    document.querySelector(`meta[${selector}]`)?.getAttribute('content');

  beforeEach(() => {
    localStorage.setItem('pedro-portfolio-locale', 'pt');
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    });

    document = TestBed.inject(DOCUMENT);
    seo = TestBed.inject(SeoService);
    language = TestBed.inject(LanguageService);
    seo.trackPageMetadata();
  });

  afterEach(() => localStorage.clear());

  it('renders the described page in the active locale', () => {
    seo.describePage({
      title: 'IdentityHub',
      description: localized('Descrição', 'Description'),
      socialDescription: localized('Resumo', 'Summary'),
    });
    TestBed.tick();

    expect(metaContent('name="description"')).toBe('Descrição');
    expect(metaContent('property="og:title"')).toBe('IdentityHub');
    expect(metaContent('property="og:locale"')).toBe('pt_BR');

    language.setLocale('en');
    TestBed.tick();

    expect(metaContent('name="description"')).toBe('Description');
    expect(metaContent('name="twitter:description"')).toBe('Summary');
    expect(metaContent('property="og:locale"')).toBe('en_US');
  });

  it('asks search engines to skip pages marked as not indexable', () => {
    TestBed.tick();
    expect(metaContent('name="robots"')).toBe('index, follow');

    seo.describePage({
      title: '404',
      description: localized('Não encontrada', 'Not found'),
      socialDescription: localized('Não encontrada', 'Not found'),
      isIndexable: false,
    });
    TestBed.tick();
    expect(metaContent('name="robots"')).toBe('noindex');

    seo.resetPage();
    TestBed.tick();
    expect(metaContent('name="robots"')).toBe('index, follow');
  });

  it('points og:url at the site origin', () => {
    TestBed.tick();

    expect(metaContent('property="og:url"')).toBe(`${SITE_ORIGIN}/`);
  });
});
