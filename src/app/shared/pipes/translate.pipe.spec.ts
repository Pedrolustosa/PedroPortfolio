import { Component, provideZonelessChangeDetection, ChangeDetectionStrategy } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { localized } from '@core/i18n/locale';
import { LanguageService } from '@core/services/language.service';
import { LocalizePipe, TranslatePipe } from './translate.pipe';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe, LocalizePipe],
  template: `<span id="key">{{ 'nav.home' | t }}</span
    ><span id="value">{{ greeting | localize }}</span>`,
})
class Host {
  protected readonly greeting = localized('Olá', 'Hello');
}

describe('TranslatePipe / LocalizePipe', () => {
  beforeEach(() => {
    localStorage.setItem('pedro-portfolio-locale', 'pt');
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection()],
    });
  });

  afterEach(() => localStorage.clear());

  it('re-renders the template when the locale changes', async () => {
    const fixture = TestBed.createComponent(Host);
    await fixture.whenStable();

    const text = (id: string) =>
      (fixture.nativeElement as HTMLElement).querySelector(`#${id}`)!.textContent;

    expect(text('key')).toBe('Início');
    expect(text('value')).toBe('Olá');

    TestBed.inject(LanguageService).setLocale('en');
    await fixture.whenStable();

    expect(text('key')).toBe('Home');
    expect(text('value')).toBe('Hello');
  });
});
