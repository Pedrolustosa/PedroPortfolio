import { LocalizedString } from '../i18n/locale';

export interface Certification {
  title: LocalizedString;
  issuer: string;
  image: string;
  date: LocalizedString;
  credentialId: string;
}
