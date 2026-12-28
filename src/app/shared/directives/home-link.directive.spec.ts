import { ChangeDetectionStrategy, Component, provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HomeNavigation } from '@core/navigation/home-navigation';
import { HomeLinkDirective } from './home-link.directive';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [HomeLinkDirective],
  template: `<a href="/" appHomeLink>Home</a>`,
})
class Host {}

describe('HomeLinkDirective', () => {
  let fixture: ComponentFixture<Host>;
  let homeNavigation: jasmine.SpyObj<HomeNavigation>;
  let wasDefaultPrevented: boolean;

  const recordAndCancelClick = (event: Event) => {
    wasDefaultPrevented = event.defaultPrevented;
    event.preventDefault();
  };

  const clickLink = (modifiers: MouseEventInit = {}) =>
    fixture.nativeElement
      .querySelector('a')
      .dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true, ...modifiers }));

  beforeEach(() => {
    homeNavigation = jasmine.createSpyObj<HomeNavigation>('HomeNavigation', ['navigateToHomeTop']);

    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        { provide: HomeNavigation, useValue: homeNavigation },
      ],
    });

    fixture = TestBed.createComponent(Host);
    fixture.detectChanges();
    fixture.nativeElement.addEventListener('click', recordAndCancelClick);
  });

  it('navigates inside the app on a plain click', () => {
    clickLink();

    expect(homeNavigation.navigateToHomeTop).toHaveBeenCalledTimes(1);
    expect(wasDefaultPrevented).toBeTrue();
  });

  for (const modifier of ['ctrlKey', 'metaKey', 'shiftKey', 'altKey'] as const) {
    it(`leaves the click to the browser when ${modifier} is pressed`, () => {
      clickLink({ [modifier]: true });

      expect(homeNavigation.navigateToHomeTop).not.toHaveBeenCalled();
      expect(wasDefaultPrevented).toBeFalse();
    });
  }
});
