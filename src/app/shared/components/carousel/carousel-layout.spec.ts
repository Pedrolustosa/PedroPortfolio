import {
  calculateSlideSizePx,
  isOutsideVisibleRange,
  resolveSlidesPerView,
  slideSizeStyles,
} from './carousel-layout';

const SLIDES_PER_VIEW = { mobile: 1, tablet: 2, desktop: 3 };

describe('carousel layout', () => {
  it('picks slides per view from the viewport breakpoint', () => {
    expect(resolveSlidesPerView(375, SLIDES_PER_VIEW, 10)).toBe(1);
    expect(resolveSlidesPerView(768, SLIDES_PER_VIEW, 10)).toBe(2);
    expect(resolveSlidesPerView(1440, SLIDES_PER_VIEW, 10)).toBe(3);
  });

  it('never shows more slides than exist, nor fewer than one', () => {
    expect(resolveSlidesPerView(1440, SLIDES_PER_VIEW, 2)).toBe(2);
    expect(resolveSlidesPerView(1440, SLIDES_PER_VIEW, 0)).toBe(1);
  });

  it('splits the available space between slides and gaps', () => {
    expect(calculateSlideSizePx(1000, 3, 20)).toBeCloseTo(320);
    expect(calculateSlideSizePx(0, 3, 20)).toBe(0);
  });

  it('builds size styles for each orientation', () => {
    expect(slideSizeStyles(0, false)).toBeNull();
    expect(slideSizeStyles(320, false)).toEqual(
      jasmine.objectContaining({ flex: '0 0 320px', width: '320px' }),
    );
    expect(slideSizeStyles(200, true)).toEqual(
      jasmine.objectContaining({ height: '200px', width: '100%' }),
    );
  });

  it('detects slides outside the visible window', () => {
    expect(isOutsideVisibleRange(0, 1, 2)).toBeTrue();
    expect(isOutsideVisibleRange(1, 1, 2)).toBeFalse();
    expect(isOutsideVisibleRange(2, 1, 2)).toBeFalse();
    expect(isOutsideVisibleRange(3, 1, 2)).toBeTrue();
  });
});
