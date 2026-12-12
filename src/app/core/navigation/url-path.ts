export const HOME_PATH = '/';

export function pathOf(url: string): string {
  return url.split(/[?#]/)[0] || HOME_PATH;
}
