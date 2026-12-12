import { LocalizedString } from '../i18n/locale';
import { IconName } from './icon-name.model';

export interface ContactLink {
  label: LocalizedString;
  value: LocalizedString;
  url: LocalizedString;
  icon: IconName;
  external?: boolean;
  downloadFileName?: LocalizedString;
}
