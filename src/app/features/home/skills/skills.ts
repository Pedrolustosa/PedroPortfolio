import { Component, ChangeDetectionStrategy } from '@angular/core';

import { SKILL_GROUPS } from '@core/data/skills.data';
import { ScrollRevealDirective } from '@shared/directives/scroll-reveal.directive';
import { Carousel } from '@shared/components/carousel/carousel';
import { CarouselSlideDirective } from '@shared/components/carousel/carousel-slide.directive';
import { LocalizePipe, TranslatePipe } from '@shared/pipes/translate.pipe';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-skills',
  imports: [ScrollRevealDirective, Carousel, CarouselSlideDirective, TranslatePipe, LocalizePipe],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class SkillsSection {
  protected readonly skillGroups = SKILL_GROUPS;
}
