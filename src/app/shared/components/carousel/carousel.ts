import { DOCUMENT, isPlatformBrowser } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ElementRef,
  PLATFORM_ID,
  afterNextRender,
  computed,
  contentChildren,
  effect,
  forwardRef,
  inject,
  input,
  linkedSignal,
  signal,
  viewChild,
} from '@angular/core';

import { LanguageService } from '@core/services/language.service';
import { Icon } from '../../icon/icon';
import { TranslatePipe } from '../../pipes/translate.pipe';
import {
  SlidesPerView,
  ViewportSize,
  calculateSlideSizePx,
  isOutsideVisibleRange,
  resolveSlidesPerView,
} from './carousel-layout';
import {
  CAROUSEL_SLIDE_HOST,
  CarouselSlideDirective,
  CarouselSlideHost,
} from './carousel-slide.directive';

export type CarouselOrientation = 'horizontal' | 'vertical';

export type AutoplayDirection = 'next' | 'previous';

const DEFAULT_SLIDES_PER_VIEW: SlidesPerView = { mobile: 1, tablet: 2, desktop: 3 };

const sameViewportSize = (a: ViewportSize, b: ViewportSize): boolean =>
  a.width === b.width && a.height === b.height;

@Component({
  changeDetection: ChangeDetectionStrategy.OnPush,
  selector: 'app-carousel',
  imports: [Icon, TranslatePipe],
  templateUrl: './carousel.html',
  styleUrl: './carousel.css',
  providers: [{ provide: CAROUSEL_SLIDE_HOST, useExisting: forwardRef(() => Carousel) }],
  host: {
    '[class.is-vertical]': 'isVertical()',
    '[style.--carousel-duration]': 'durationMs() + "ms"',
    '(document:visibilitychange)': 'trackDocumentVisibility()',
  },
})
export class Carousel implements CarouselSlideHost {
  readonly autoplay = input(true);
  readonly intervalMs = input(7500);
  readonly durationMs = input(900);
  readonly ariaLabel = input('');
  readonly orientation = input<CarouselOrientation>('horizontal');
  readonly autoplayDirection = input<AutoplayDirection>('next');
  readonly slidesPerView = input<SlidesPerView>(DEFAULT_SLIDES_PER_VIEW);
  readonly gapPx = input(16);

  private readonly viewport = viewChild.required<ElementRef<HTMLElement>>('viewport');
  private readonly slides = contentChildren(CarouselSlideDirective, { descendants: true });

  private readonly language = inject(LanguageService);
  private readonly document = inject(DOCUMENT);
  private readonly isBrowser = isPlatformBrowser(inject(PLATFORM_ID));
  private readonly prefersReducedMotion =
    this.isBrowser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  private readonly viewportSize = signal<ViewportSize>(
    { width: 0, height: 0 },
    { equal: sameViewportSize },
  );
  private readonly isDocumentHidden = signal(false);
  private resizeObserver?: ResizeObserver;

  protected readonly isHovered = signal(false);
  protected readonly hasKeyboardFocus = signal(false);
  protected readonly isStoppedByUser = signal(false);

  readonly isVertical = computed(() => this.orientation() === 'vertical');

  private readonly slideCount = computed(() => this.slides().length);

  private readonly visibleSlideCount = computed(() =>
    resolveSlidesPerView(this.viewportSize().width, this.slidesPerView(), this.slideCount()),
  );

  readonly slideSizePx = computed(() => {
    const { width, height } = this.viewportSize();
    return calculateSlideSizePx(
      this.isVertical() ? height : width,
      this.visibleSlideCount(),
      this.gapPx(),
    );
  });

  protected readonly maxIndex = computed(() =>
    Math.max(0, this.slideCount() - this.visibleSlideCount()),
  );

  protected readonly activeIndex = linkedSignal<
    { slides: readonly CarouselSlideDirective[]; maxIndex: number },
    number
  >({
    source: () => ({ slides: this.slides(), maxIndex: this.maxIndex() }),
    computation: (source, previous) =>
      previous?.source.slides === source.slides ? Math.min(previous.value, source.maxIndex) : 0,
  });

  protected readonly showControls = computed(() => this.maxIndex() > 0);

  protected readonly canAutoplay = computed(
    () => this.isBrowser && this.autoplay() && this.showControls() && !this.prefersReducedMotion,
  );

  private readonly shouldAutoplay = computed(
    () =>
      this.canAutoplay() &&
      !this.isHovered() &&
      !this.hasKeyboardFocus() &&
      !this.isStoppedByUser() &&
      !this.isDocumentHidden(),
  );

  protected readonly dots = computed(() =>
    Array.from({ length: this.maxIndex() + 1 }, (_, index) => index),
  );

  protected readonly trackTransform = computed(() => {
    const offset = this.activeIndex() * (this.slideSizePx() + this.gapPx());
    return this.isVertical() ? `translateY(-${offset}px)` : `translateX(-${offset}px)`;
  });

  protected readonly resolvedAriaLabel = computed(
    () => this.ariaLabel() || this.language.translate('carousel.default'),
  );

  protected readonly previousLabel = computed(() =>
    this.language.translate(this.isVertical() ? 'carousel.prevExperience' : 'carousel.prev'),
  );

  protected readonly nextLabel = computed(() =>
    this.language.translate(this.isVertical() ? 'carousel.nextExperience' : 'carousel.next'),
  );

  protected readonly autoplayToggleLabel = computed(() =>
    this.language.translate(this.isStoppedByUser() ? 'carousel.play' : 'carousel.pause'),
  );

  constructor() {
    afterNextRender(() => this.observeViewportSize());
    inject(DestroyRef).onDestroy(() => this.resizeObserver?.disconnect());

    effect((onCleanup) => {
      if (!this.shouldAutoplay()) {
        return;
      }

      this.activeIndex();
      const timer = setInterval(() => this.advanceAutomatically(), this.intervalMs());
      onCleanup(() => clearInterval(timer));
    });
  }

  isSlideOffscreen(slide: CarouselSlideDirective): boolean {
    if (this.slideSizePx() <= 0) {
      return false;
    }

    return isOutsideVisibleRange(
      this.slides().indexOf(slide),
      this.activeIndex(),
      this.visibleSlideCount(),
    );
  }

  protected trackDocumentVisibility(): void {
    this.isDocumentHidden.set(this.document.hidden);
  }

  protected trackKeyboardFocus(event: FocusEvent): void {
    this.hasKeyboardFocus.set((event.target as HTMLElement).matches(':focus-visible'));
  }

  protected toggleAutoplay(): void {
    this.isStoppedByUser.update((isStopped) => !isStopped);
  }

  protected previous(): void {
    this.goTo(this.activeIndex() <= 0 ? this.maxIndex() : this.activeIndex() - 1);
  }

  protected next(): void {
    this.goTo(this.activeIndex() >= this.maxIndex() ? 0 : this.activeIndex() + 1);
  }

  protected goTo(index: number): void {
    this.activeIndex.set(Math.min(Math.max(0, index), this.maxIndex()));
  }

  private advanceAutomatically(): void {
    if (this.autoplayDirection() === 'previous') {
      this.previous();
    } else {
      this.next();
    }
  }

  private observeViewportSize(): void {
    const element = this.viewport().nativeElement;
    const measure = () =>
      this.viewportSize.set({ width: element.clientWidth, height: element.clientHeight });

    measure();
    this.resizeObserver = new ResizeObserver(measure);
    this.resizeObserver.observe(element);
  }
}
