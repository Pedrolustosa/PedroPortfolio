import { Component, ChangeDetectionStrategy } from '@angular/core';

import { AI_DEVELOPMENT_TOOLS } from '@core/data/skills.data';
import { ScrollRevealDirective } from '@shared/directives/scroll-reveal.directive';
import { TranslatePipe } from '@shared/pipes/translate.pipe';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-about',
  imports: [ScrollRevealDirective, TranslatePipe],
  templateUrl: './about.html',
  styleUrl: './about.css',
})
export class AboutSection {
  protected readonly aiTools = AI_DEVELOPMENT_TOOLS;
}
