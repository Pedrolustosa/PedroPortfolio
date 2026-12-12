import { ChangeDetectionStrategy, Component } from '@angular/core';

import { RESUME_FILE_NAME, RESUME_URL } from '@core/data/contact.data';
import { HERO_TECHNOLOGIES } from '@core/data/hero.data';
import { Icon } from '@shared/icon/icon';
import { LocalizePipe, TranslatePipe } from '@shared/pipes/translate.pipe';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-hero',
  imports: [Icon, TranslatePipe, LocalizePipe],
  templateUrl: './hero.html',
  styleUrl: './hero.css',
})
export class HeroSection {
  protected readonly resumeUrl = RESUME_URL;
  protected readonly resumeFileName = RESUME_FILE_NAME;
  protected readonly technologies = HERO_TECHNOLOGIES;
}
