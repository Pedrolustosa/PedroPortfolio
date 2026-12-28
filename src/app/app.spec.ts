import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';

import { App } from './app';
import { routes } from './app.routes';

describe('App', () => {
  let fixture: ComponentFixture<App>;
  let router: Router;
  let link: HTMLAnchorElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideZonelessChangeDetection(),
        provideRouter(routes, withComponentInputBinding()),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(App);
    router = TestBed.inject(Router);

    link = document.createElement('a');
    link.setAttribute('href', '#about');
    document.body.appendChild(link);
  });

  afterEach(() => link.remove());

  it('routes section links through the Router outside the home page', async () => {
    await router.navigateByUrl('/projects/identityhub');
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    const event = new MouseEvent('click', { bubbles: true, cancelable: true });
    link.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(true);
    expect(navigate).toHaveBeenCalledWith(['/'], { fragment: 'about' });
  });

  it('leaves native anchor behaviour alone on the home page', async () => {
    await router.navigateByUrl('/');
    const navigate = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    clickWithoutLeavingTestPage(link);

    expect(navigate).not.toHaveBeenCalled();
  });

  it('sets the page title per route', async () => {
    await router.navigateByUrl('/projects/identityhub');
    expect(document.title).toBe('IdentityHub | Pedro Lustosa');

    await router.navigateByUrl('/');
    expect(document.title).toBe('Pedro Lustosa | Software Engineer');
  });

  it('highlights no navigation section on the not found page', async () => {
    await router.navigateByUrl('/does-not-exist');
    await fixture.whenStable();

    expect(fixture.nativeElement.querySelector('.nav-link.active')).toBeNull();
  });

  for (const url of ['/does-not-exist', '/projects/does-not-exist']) {
    it(`shows the not found page at ${url}`, async () => {
      await router.navigateByUrl(url);
      await fixture.whenStable();

      expect(router.url).toBe(url);
      expect(document.title).toBe('404 | Pedro Lustosa');
      expect(fixture.nativeElement.querySelector('app-not-found h1')).not.toBeNull();
    });
  }
});

function clickWithoutLeavingTestPage(link: HTMLAnchorElement): void {
  const preventNativeNavigation = (event: Event) => event.preventDefault();
  document.addEventListener('click', preventNativeNavigation);
  link.dispatchEvent(new MouseEvent('click', { bubbles: true, cancelable: true }));
  document.removeEventListener('click', preventNativeNavigation);
}
