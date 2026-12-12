import { Component, ChangeDetectionStrategy } from '@angular/core';

import { EXPERIENCES } from '@core/data/experience.data';
import { ScrollRevealDirective } from '@shared/directives/scroll-reveal.directive';
import { Carousel } from '@shared/components/carousel/carousel';
import { CarouselSlideDirective } from '@shared/components/carousel/carousel-slide.directive';
import { LocalizePipe, TranslatePipe } from '@shared/pipes/translate.pipe';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-experience',
  imports: [ScrollRevealDirective, Carousel, CarouselSlideDirective, TranslatePipe, LocalizePipe],
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class ExperienceSection {
  protected readonly chronologicalExperiences = [...EXPERIENCES].reverse();
}
