import { LocalizedString } from '../i18n/locale';

export interface JourneyStep {
  year: string;
  title: LocalizedString;
  description: LocalizedString;
}
