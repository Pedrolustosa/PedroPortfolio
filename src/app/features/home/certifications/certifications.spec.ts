import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CERTIFICATIONS } from '@core/data/certifications.data';
import { LanguageService } from '@core/services/language.service';
import { CertificationsSection } from './certifications';

describe('CertificationsSection', () => {
  let fixture: ComponentFixture<CertificationsSection>;
  let host: HTMLElement;

  const slides = () => host.querySelectorAll('.carousel-slide');
  const firstDate = () => host.querySelector('.carousel-slide .font-mono')!.textContent!.trim();

  beforeEach(async () => {
    localStorage.setItem('pedro-portfolio-locale', 'pt');
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()],
    });

    fixture = TestBed.createComponent(CertificationsSection);
    host = fixture.nativeElement;
    await fixture.whenStable();
  });

  afterEach(() => localStorage.clear());

  it('shows only Microsoft certifications', () => {
    expect(slides().length).toBe(CERTIFICATIONS.length);
    expect(
      CERTIFICATIONS.every((certification) => certification.issuer === 'Microsoft'),
    ).toBeTrue();
    expect(host.querySelector('button[aria-pressed]')).toBeNull();
  });

  it('links every card to its certificate image', () => {
    const links = host.querySelectorAll<HTMLAnchorElement>('.carousel-slide a[href]');

    expect(links.length).toBe(CERTIFICATIONS.length);
  });

  it('translates the dates when the locale changes', async () => {
    expect(firstDate()).toBe('24 de julho de 2022');

    TestBed.inject(LanguageService).setLocale('en');
    await fixture.whenStable();

    expect(firstDate()).toBe('July 24, 2022');
  });
});
