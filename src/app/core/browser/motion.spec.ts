import { preferredScrollBehavior, prefersReducedMotion } from './motion';

const stubReducedMotion = (matches: boolean) =>
  vi.spyOn(window, 'matchMedia').mockReturnValue({ matches } as MediaQueryList);

describe('motion preferences', () => {
  it('scrolls smoothly when motion is welcome', () => {
    stubReducedMotion(false);

    expect(prefersReducedMotion(window)).toBe(false);
    expect(preferredScrollBehavior(window)).toBe('smooth');
  });

  it('jumps without animation when reduced motion is preferred', () => {
    stubReducedMotion(true);

    expect(prefersReducedMotion(window)).toBe(true);
    expect(preferredScrollBehavior(window)).toBe('auto');
  });

  it('assumes reduced motion without a window', () => {
    expect(prefersReducedMotion(null)).toBe(true);
    expect(preferredScrollBehavior(null)).toBe('auto');
  });
});
