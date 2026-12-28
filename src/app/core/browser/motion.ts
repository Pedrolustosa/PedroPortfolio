export function prefersReducedMotion(view: Window | null): boolean {
  return view?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? true;
}

export function preferredScrollBehavior(view: Window | null): ScrollBehavior {
  return prefersReducedMotion(view) ? 'auto' : 'smooth';
}
