import { ViewportScroller } from '@angular/common';
import { ChangeDetectionStrategy, Component, provideZonelessChangeDetection } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';

import { HashLinkNavigation } from './hash-link-navigation';

@Component({ changeDetection: ChangeDetectionStrategy.OnPush, template: '' })
class EmptyPage {}

describe('HashLinkNavigation', () => {
  let router: Router;
  let page: HTMLElement;

  const clickOn = (selector: string, options: MouseEventInit = {}) => {
    const event = new MouseEvent('click', { bubbles: true, cancelable: true, ...options });
    const cancelNativeNavigation = (click: Event) => click.preventDefault();
    let wasRouted = false;
    const route = (click: MouseEvent) => {
      TestBed.inject(HashLinkNavigation).routeHashLinkClick(click);
      wasRouted = click.defaultPrevented;
    };

    page.addEventListener('click', route);
    document.addEventListener('click', cancelNativeNavigation, { once: true });
    page.querySelector(selector)!.dispatchEvent(event);
    page.removeEventListener('click', route);
    return wasRouted;
  };

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideZonelessChangeDetection(),
        provideRouter([{ path: '**', component: EmptyPage }]),
      ],
    });

    router = TestBed.inject(Router);
    page = document.createElement('div');
    page.innerHTML = `
      <a href="#about"><span id="nested">About</span></a>
      <a id="to-present" href="#present">Present</a>
      <a id="empty" href="#">Empty</a>
      <a id="other" href="/other">Other</a>
      <section id="present"></section>
    `;
    document.body.append(page);
    await router.navigateByUrl('/projects/identityhub');
    vi.spyOn(router, 'navigate').mockResolvedValue(true);
  });

  afterEach(() => page.remove());

  it('opens the home section when it is not on the current page', () => {
    expect(clickOn('#nested')).toBe(true);
    expect(router.navigate).toHaveBeenCalledExactlyOnceWith(['/'], { fragment: 'about' });
  });

  it('scrolls to a section that is already on the page', () => {
    const scrollToAnchor = vi
      .spyOn(TestBed.inject(ViewportScroller), 'scrollToAnchor')
      .mockReturnValue(undefined);

    expect(clickOn('#to-present')).toBe(true);
    expect(scrollToAnchor).toHaveBeenCalledExactlyOnceWith('present');
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('ignores links that do not point to a section', () => {
    expect(clickOn('#empty')).toBe(false);
    expect(clickOn('#other')).toBe(false);
    expect(router.navigate).not.toHaveBeenCalled();
  });

  it('leaves modified and secondary clicks to the browser', () => {
    expect(clickOn('#nested', { ctrlKey: true })).toBe(false);
    expect(clickOn('#nested', { metaKey: true })).toBe(false);
    expect(clickOn('#nested', { button: 1 })).toBe(false);
    expect(router.navigate).not.toHaveBeenCalled();
  });
});
