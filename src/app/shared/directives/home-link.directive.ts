import { Directive, inject } from '@angular/core';

import { isModifiedClick } from '@core/browser/modified-click';
import { HomeNavigation } from '@core/navigation/home-navigation';

@Directive({
  selector: 'a[appHomeLink]',
  host: {
    '(click)': 'navigateHome($event)',
  },
})
export class HomeLinkDirective {
  private readonly homeNavigation = inject(HomeNavigation);

  protected navigateHome(event: MouseEvent): void {
    if (isModifiedClick(event)) {
      return;
    }

    event.preventDefault();
    this.homeNavigation.navigateToHomeTop();
  }
}
