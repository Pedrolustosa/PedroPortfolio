import { localized, sameInEveryLocale } from '../i18n/locale';
import { ContactLink } from '../models/contact.model';

export const RESUME_FILE_NAME = localized(
  'Curriculo_Pedro_Lustosa.pdf',
  'Pedro_Lustosa_Resume.pdf',
);

export const RESUME_URL = localized(`/${RESUME_FILE_NAME.pt}`, `/${RESUME_FILE_NAME.en}`);

export const CONTACT_LINKS: readonly ContactLink[] = [
  {
    label: sameInEveryLocale('E-mail'),
    value: sameInEveryLocale('pedroeternalss@gmail.com'),
    url: sameInEveryLocale('mailto:pedroeternalss@gmail.com'),
    icon: 'email',
  },
  {
    label: sameInEveryLocale('LinkedIn'),
    value: sameInEveryLocale('Pedro Henrique Lustosa e Silva'),
    url: sameInEveryLocale('https://www.linkedin.com/in/pedrolustosadev/'),
    icon: 'linkedin',
    external: true,
  },
  {
    label: sameInEveryLocale('GitHub'),
    value: sameInEveryLocale('Pedrolustosa'),
    url: sameInEveryLocale('https://github.com/Pedrolustosa'),
    icon: 'github',
    external: true,
  },
  {
    label: localized('Currículo', 'Resume'),
    value: localized('Baixar PDF', 'Download PDF'),
    url: RESUME_URL,
    icon: 'download',
    downloadFileName: RESUME_FILE_NAME,
  },
];
