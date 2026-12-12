import { ChangeDetectionStrategy, Component, input } from '@angular/core';

import { IconName } from '@core/models/icon-name.model';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-icon',
  templateUrl: './icon.html',
  styleUrl: './icon.css',
})
export class Icon {
  readonly name = input.required<IconName>();
}
