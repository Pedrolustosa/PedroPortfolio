import { LocalizedString } from '../i18n/locale';
import { TRANSLATIONS } from '../i18n/translations';
import { SITE_TITLE } from '../site';

export interface PageSeo {
  title: string;
  description: LocalizedString;
  socialDescription: LocalizedString;
  isIndexable?: boolean;
}

export const DEFAULT_PAGE_SEO: PageSeo = {
  title: SITE_TITLE,
  description: TRANSLATIONS['meta.description'],
  socialDescription: TRANSLATIONS['meta.ogDescription'],
};
