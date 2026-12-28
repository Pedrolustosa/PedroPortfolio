import { ChangeDetectionStrategy, Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';

import { HomeNavigation } from './home-navigation';

@Component({ changeDetection: ChangeDetectionStrategy.OnPush, template: '' })
class EmptyPage {}

describe('HomeNavigation', () => {
  let router: Router;
  let homeNavigation: HomeNavigation;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([{ path: '**', component: EmptyPage }]),
      ],
    });

    router = TestBed.inject(Router);
    homeNavigation = TestBed.inject(HomeNavigation);
  });

  it('recognizes the home page regardless of query and fragment', async () => {
    await router.navigateByUrl('/?ref=cv#about');
    expect(homeNavigation.isOnHomePage()).toBe(true);

    await router.navigateByUrl('/projects/identityhub');
    expect(homeNavigation.isOnHomePage()).toBe(false);
  });

  it('opens the home page before scrolling to its top', async () => {
    await router.navigateByUrl('/projects/identityhub');
    const urlsWhenScrolling: string[] = [];
    vi.spyOn(window, 'scrollTo').mockImplementation(() => {
      urlsWhenScrolling.push(router.url);
    });

    await homeNavigation.navigateToHomeTop();

    expect(urlsWhenScrolling).toEqual(['/']);
  });

  it('only scrolls when already on the home page', async () => {
    await router.navigateByUrl('/');
    const navigate = vi.spyOn(router, 'navigateByUrl');
    const scrollTo = vi.spyOn(window, 'scrollTo').mockReturnValue(undefined);
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: false } as MediaQueryList);

    await homeNavigation.navigateToHomeTop();

    expect(navigate).not.toHaveBeenCalled();
    expect(scrollTo).toHaveBeenCalledExactlyOnceWith({ top: 0, behavior: 'smooth' });
  });
});
