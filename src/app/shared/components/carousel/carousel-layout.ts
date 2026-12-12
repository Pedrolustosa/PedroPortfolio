export interface SlidesPerView {
  mobile: number;
  tablet: number;
  desktop: number;
}

export interface ViewportSize {
  width: number;
  height: number;
}

export type SlideSizeStyles = Record<string, string>;

export const TAILWIND_BREAKPOINTS_PX = {
  md: 768,
  lg: 1024,
} as const;

export function resolveSlidesPerView(
  viewportWidth: number,
  slidesPerView: SlidesPerView,
  slideCount: number,
): number {
  const preferred =
    viewportWidth >= TAILWIND_BREAKPOINTS_PX.lg
      ? slidesPerView.desktop
      : viewportWidth >= TAILWIND_BREAKPOINTS_PX.md
        ? slidesPerView.tablet
        : slidesPerView.mobile;

  return Math.max(1, Math.min(preferred, slideCount));
}

export function calculateSlideSizePx(
  availablePx: number,
  visibleSlides: number,
  gapPx: number,
): number {
  if (availablePx <= 0) {
    return 0;
  }

  return (availablePx - gapPx * (visibleSlides - 1)) / visibleSlides;
}

export function slideSizeStyles(sizePx: number, isVertical: boolean): SlideSizeStyles | null {
  if (sizePx <= 0) {
    return null;
  }

  const size = `${sizePx}px`;
  const flex = `0 0 ${size}`;

  return isVertical
    ? {
        flex,
        height: size,
        'min-height': size,
        'max-height': size,
        width: '100%',
        'min-width': '100%',
        'max-width': '100%',
      }
    : { flex, width: size, 'min-width': size, 'max-width': size };
}

export function isOutsideVisibleRange(
  index: number,
  firstVisible: number,
  visibleCount: number,
): boolean {
  return index < firstVisible || index >= firstVisible + visibleCount;
}
