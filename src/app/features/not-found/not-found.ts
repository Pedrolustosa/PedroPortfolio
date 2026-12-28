import { ChangeDetectionStrategy, Component, DestroyRef, inject } from '@angular/core';
import { RouterLink } from '@angular/router';

import { TRANSLATIONS } from '@core/i18n/translations';
import { SeoService } from '@core/seo/seo.service';
import { NOT_FOUND_TITLE } from '@core/site';
import { TranslatePipe } from '@shared/pipes/translate.pipe';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-not-found',
  imports: [RouterLink, TranslatePipe],
  templateUrl: './not-found.html',
})
export class NotFoundPage {
  constructor() {
    const seo = inject(SeoService);

    seo.describePage({
      title: NOT_FOUND_TITLE,
      description: TRANSLATIONS['notFound.description'],
      socialDescription: TRANSLATIONS['notFound.description'],
      isIndexable: false,
    });

    inject(DestroyRef).onDestroy(() => seo.resetPage());
  }
}
