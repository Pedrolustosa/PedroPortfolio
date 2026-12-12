import { ChangeDetectionStrategy, Component } from '@angular/core';

import { CERTIFICATIONS } from '@core/data/certifications.data';
import { Carousel } from '@shared/components/carousel/carousel';
import { CarouselSlideDirective } from '@shared/components/carousel/carousel-slide.directive';
import { ScrollRevealDirective } from '@shared/directives/scroll-reveal.directive';
import { LocalizePipe, TranslatePipe } from '@shared/pipes/translate.pipe';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-certifications',
  imports: [ScrollRevealDirective, Carousel, CarouselSlideDirective, TranslatePipe, LocalizePipe],
  templateUrl: './certifications.html',
  styleUrl: './certifications.css',
})
export class CertificationsSection {
  protected readonly certifications = CERTIFICATIONS;
}
