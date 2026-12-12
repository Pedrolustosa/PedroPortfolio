const HEADER_OFFSET_PROPERTY = '--header-offset';

export function readHeaderOffsetPx(document: Document): number {
  const view = document.defaultView;

  if (!view) {
    return 0;
  }

  const offset = view
    .getComputedStyle(document.documentElement)
    .getPropertyValue(HEADER_OFFSET_PROPERTY);
  return Number.parseFloat(offset) || 0;
}
