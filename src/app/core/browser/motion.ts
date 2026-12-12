export function preferredScrollBehavior(view: Window | null): ScrollBehavior {
  const prefersReducedMotion = view?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? true;
  return prefersReducedMotion ? 'auto' : 'smooth';
}
