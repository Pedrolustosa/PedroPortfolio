import { LocalizedString } from '../i18n/locale';

export interface SkillGroup {
  title: string;
  description: LocalizedString;
  technologies: readonly string[];
}
