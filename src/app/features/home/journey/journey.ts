import { Component, ChangeDetectionStrategy } from '@angular/core';

import { JOURNEY_STEPS } from '@core/data/journey.data';
import { ScrollRevealDirective } from '@shared/directives/scroll-reveal.directive';
import { LocalizePipe, TranslatePipe } from '@shared/pipes/translate.pipe';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-journey',
  imports: [ScrollRevealDirective, TranslatePipe, LocalizePipe],
  templateUrl: './journey.html',
  styleUrl: './journey.css',
})
export class JourneySection {
  protected readonly steps = JOURNEY_STEPS;
}
