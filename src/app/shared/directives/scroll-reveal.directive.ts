import { Directive, ElementRef, OnDestroy, afterNextRender, inject } from '@angular/core';

const VISIBLE_RATIO_TO_REVEAL = 0.12;

@Directive({
  selector: '[appScrollReveal]',
})
export class ScrollRevealDirective implements OnDestroy {
  private readonly element = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  private observer?: IntersectionObserver;

  constructor() {
    afterNextRender(() => this.hideUntilScrolledIntoView());
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }

  private hideUntilScrolledIntoView(): void {
    this.element.classList.add('scroll-reveal');

    this.observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          this.reveal();
        }
      },
      { threshold: VISIBLE_RATIO_TO_REVEAL },
    );

    this.observer.observe(this.element);
  }

  private reveal(): void {
    this.element.classList.add('is-visible');
    this.observer?.unobserve(this.element);
  }
}
