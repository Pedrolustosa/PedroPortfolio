import { Directive, InjectionToken, Signal, computed, inject } from '@angular/core';

import { slideSizeStyles } from './carousel-layout';

export interface CarouselSlideHost {
  readonly slideSizePx: Signal<number>;
  readonly isVertical: Signal<boolean>;
  isSlideOffscreen(slide: CarouselSlideDirective): boolean;
}

export const CAROUSEL_SLIDE_HOST = new InjectionToken<CarouselSlideHost>('CAROUSEL_SLIDE_HOST');

@Directive({
  selector: '[appCarouselSlide]',
  host: {
    class: 'carousel-slide',
    '[style]': 'sizeStyles()',
    '[attr.inert]': 'isOffscreen() ? "" : null',
  },
})
export class CarouselSlideDirective {
  private readonly carousel = inject(CAROUSEL_SLIDE_HOST);

  protected readonly sizeStyles = computed(() =>
    slideSizeStyles(this.carousel.slideSizePx(), this.carousel.isVertical()),
  );

  protected readonly isOffscreen = computed(() => this.carousel.isSlideOffscreen(this));
}
