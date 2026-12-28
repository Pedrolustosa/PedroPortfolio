import { Directive, inject } from '@angular/core';

import { HomeNavigation } from '@core/navigation/home-navigation';

const opensOutsideCurrentTab = (event: MouseEvent): boolean =>
  event.ctrlKey || event.metaKey || event.shiftKey || event.altKey;

@Directive({
  selector: 'a[appHomeLink]',
  host: {
    '(click)': 'navigateHome($event)',
  },
})
export class HomeLinkDirective {
  private readonly homeNavigation = inject(HomeNavigation);

  protected navigateHome(event: MouseEvent): void {
    if (opensOutsideCurrentTab(event)) {
      return;
    }

    event.preventDefault();
    this.homeNavigation.navigateToHomeTop();
  }
}
