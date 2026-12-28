import { readHeaderOffsetPx } from './header-offset';

const root = document.documentElement;

describe('readHeaderOffsetPx', () => {
  afterEach(() => root.style.removeProperty('--header-offset'));

  it('reads the offset in pixels from the stylesheet variable', () => {
    root.style.setProperty('--header-offset', '96px');

    expect(readHeaderOffsetPx(document)).toBe(96);
  });

  it('falls back to zero when the variable is not a number', () => {
    root.style.setProperty('--header-offset', 'none');

    expect(readHeaderOffsetPx(document)).toBe(0);
  });

  it('falls back to zero for a document without a window', () => {
    expect(readHeaderOffsetPx(document.implementation.createHTMLDocument())).toBe(0);
  });
});
