import { provideZonelessChangeDetection } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { BackToTop } from './back-to-top';

const nextFrame = () => new Promise((resolve) => requestAnimationFrame(resolve));

describe('BackToTop', () => {
  let fixture: ComponentFixture<BackToTop>;
  let main: HTMLElement;

  const button = (): HTMLButtonElement | null => fixture.nativeElement.querySelector('button');

  const scrollPageTo = async (positionPx: number) => {
    vi.spyOn(window, 'scrollY', 'get').mockReturnValue(positionPx);
    window.dispatchEvent(new Event('scroll'));
    await nextFrame();
    await fixture.whenStable();
  };

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [provideZonelessChangeDetection(), provideRouter([])],
    });

    main = document.createElement('main');
    main.id = 'main-content';
    main.tabIndex = -1;
    document.body.append(main);
    fixture = TestBed.createComponent(BackToTop);
    await fixture.whenStable();
  });

  afterEach(() => main.remove());

  it('scrolls up and returns focus to the start of the page', async () => {
    const scrollTo = vi.spyOn(window, 'scrollTo').mockReturnValue(undefined);
    await scrollPageTo(601);

    button()!.click();

    expect(scrollTo).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ top: 0 }));
    expect(document.activeElement).toBe(main);
  });
});
