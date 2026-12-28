import { Component, provideZonelessChangeDetection, ChangeDetectionStrategy } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Carousel } from './carousel';
import { CarouselSlideDirective } from './carousel-slide.directive';

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Carousel, CarouselSlideDirective],
  template: `
    <div style="width: 900px">
      <app-carousel [autoplay]="false" [slidesPerView]="{ mobile: 2, tablet: 2, desktop: 2 }">
        @for (item of items; track item) {
          <article appCarouselSlide>{{ item }}</article>
        }
      </app-carousel>
    </div>
  `,
})
class Host {
  items = [1, 2, 3, 4, 5];
}

interface ProtectedCarouselApi {
  activeIndex(): number;
  maxIndex(): number;
  next(): void;
  previous(): void;
  goTo(index: number): void;
}

const AUTOPLAY_INTERVAL_MS = 1000;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Carousel, CarouselSlideDirective],
  template: `
    <app-carousel [intervalMs]="intervalMs" [slidesPerView]="{ mobile: 1, tablet: 1, desktop: 1 }">
      @for (item of items; track item) {
        <article appCarouselSlide>{{ item }}</article>
      }
    </app-carousel>
  `,
})
class AutoplayHost {
  readonly items = [1, 2, 3];
  readonly intervalMs = AUTOPLAY_INTERVAL_MS;
}

describe('Carousel', () => {
  let fixture: ComponentFixture<Host>;
  let carousel: ProtectedCarouselApi;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Host],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(Host);
    await fixture.whenStable();
    fixture.detectChanges();

    carousel = fixture.debugElement.query((el) => el.componentInstance instanceof Carousel)
      .componentInstance as unknown as ProtectedCarouselApi;
  });

  it('stops at the last position where a full page of slides is visible', () => {
    expect(carousel.maxIndex()).toBe(3);
  });

  it('wraps around when moving past either end', () => {
    carousel.previous();
    expect(carousel.activeIndex()).toBe(3);

    carousel.next();
    expect(carousel.activeIndex()).toBe(0);
  });

  it('clamps goTo to the valid range', () => {
    carousel.goTo(99);
    expect(carousel.activeIndex()).toBe(3);

    carousel.goTo(-5);
    expect(carousel.activeIndex()).toBe(0);
  });

  it('renders one dot per reachable position', () => {
    fixture.detectChanges();
    const dots = fixture.nativeElement.querySelectorAll('.carousel__dot');
    expect(dots.length).toBe(4);
  });
});

describe('Carousel autoplay', () => {
  let fixture: ComponentFixture<AutoplayHost>;
  let carousel: ProtectedCarouselApi;
  let region: HTMLElement;
  let nextButton: HTMLButtonElement;

  const passOneInterval = () => {
    fixture.detectChanges();
    vi.advanceTimersByTime(AUTOPLAY_INTERVAL_MS);
  };

  const stubFocusVisible = (isVisible: boolean) =>
    vi
      .spyOn(nextButton, 'matches')
      .mockImplementation((selector: string) => selector === ':focus-visible' && isVisible);

  const focusNextButton = () =>
    nextButton.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));

  const blurNextButton = () =>
    nextButton.dispatchEvent(new FocusEvent('focusout', { bubbles: true }));

  const enterWithMouse = () => region.dispatchEvent(new MouseEvent('mouseenter'));

  const leaveWithMouse = () => region.dispatchEvent(new MouseEvent('mouseleave'));

  beforeEach(async () => {
    vi.spyOn(window, 'matchMedia').mockReturnValue({ matches: false } as MediaQueryList);

    await TestBed.configureTestingModule({
      imports: [AutoplayHost],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(AutoplayHost);
    await fixture.whenStable();

    carousel = fixture.debugElement.query((el) => el.componentInstance instanceof Carousel)
      .componentInstance as unknown as ProtectedCarouselApi;
    region = fixture.nativeElement.querySelector('.carousel');
    nextButton = fixture.nativeElement.querySelector('.carousel__nav--next');

    enterWithMouse();
    fixture.detectChanges();
    vi.useFakeTimers();
  });

  afterEach(() => vi.useRealTimers());

  it('pauses while hovered and resumes when the mouse leaves', () => {
    passOneInterval();
    expect(carousel.activeIndex()).toBe(0);

    leaveWithMouse();
    passOneInterval();
    expect(carousel.activeIndex()).toBe(1);
  });

  it('stays paused when the mouse leaves while keyboard focus is inside', () => {
    stubFocusVisible(true);
    focusNextButton();
    leaveWithMouse();
    passOneInterval();
    expect(carousel.activeIndex()).toBe(0);

    blurNextButton();
    passOneInterval();
    expect(carousel.activeIndex()).toBe(1);
  });

  it('resumes after a mouse click leaves focus on a control', () => {
    stubFocusVisible(false);
    focusNextButton();
    leaveWithMouse();
    passOneInterval();
    expect(carousel.activeIndex()).toBe(1);
  });
});
