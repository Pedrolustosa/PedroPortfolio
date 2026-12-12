import { Directive, inject } from '@angular/core';

import { HomeNavigation } from '@core/navigation/home-navigation';

@Directive({
  selector: 'a[appHomeLink]',
  host: {
    '(click)': 'navigateHome($event)',
  },
})
export class HomeLinkDirective {
  private readonly homeNavigation = inject(HomeNavigation);

  protected navigateHome(event: Event): void {
    event.preventDefault();
    this.homeNavigation.navigateToHomeTop();
  }
}
