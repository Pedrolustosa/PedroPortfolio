import { Component, ChangeDetectionStrategy } from '@angular/core';
import { RouterLink } from '@angular/router';

import { PROJECTS } from '@core/data/projects.data';
import { ScrollRevealDirective } from '@shared/directives/scroll-reveal.directive';
import { Carousel } from '@shared/components/carousel/carousel';
import { CarouselSlideDirective } from '@shared/components/carousel/carousel-slide.directive';
import { LocalizePipe, TranslatePipe } from '@shared/pipes/translate.pipe';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-projects',
  imports: [
    RouterLink,
    ScrollRevealDirective,
    Carousel,
    CarouselSlideDirective,
    TranslatePipe,
    LocalizePipe,
  ],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class ProjectsSection {
  protected readonly projects = PROJECTS;
}
