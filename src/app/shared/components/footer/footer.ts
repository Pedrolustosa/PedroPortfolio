import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { CLOCK } from '@core/browser/clock';
import { HomeLinkDirective } from '../../directives/home-link.directive';
import { Icon } from '../../icon/icon';
import { TranslatePipe } from '../../pipes/translate.pipe';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-footer',
  imports: [Icon, TranslatePipe, HomeLinkDirective],
  templateUrl: './footer.html',
  styleUrl: './footer.css',
})
export class Footer {
  protected readonly year = inject(CLOCK)().getFullYear();
}
