import { Pipe, PipeTransform, inject } from '@angular/core';

import { LocalizedString } from '@core/i18n/locale';
import { TranslationKey } from '@core/i18n/translations';
import { LanguageService } from '@core/services/language.service';

@Pipe({
  name: 't',
  pure: false,
})
export class TranslatePipe implements PipeTransform {
  private readonly language = inject(LanguageService);

  transform(key: TranslationKey): string {
    return this.language.translate(key);
  }
}

@Pipe({
  name: 'localize',
  pure: false,
})
export class LocalizePipe implements PipeTransform {
  private readonly language = inject(LanguageService);

  transform(value: LocalizedString): string {
    return this.language.localize(value);
  }
}
