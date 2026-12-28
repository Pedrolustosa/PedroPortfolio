import { ChangeDetectionStrategy, Component, inject } from '@angular/core';

import { CLOCK } from '@core/browser/clock';
import { HomeLinkDirective } from '@shared/directives/home-link.directive';
import { Icon } from '@shared/icon/icon';
import { TranslatePipe } from '@shared/pipes/translate.pipe';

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
