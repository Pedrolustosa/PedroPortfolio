import { localized } from '../i18n/locale';
import { Education } from '../models/education.model';

export const EDUCATION: Education[] = [
  {
    title: localized(
      'Pós-graduação Lato Sensu em Inteligência Artificial',
      'Postgraduate Specialization in Artificial Intelligence',
    ),
    institution: 'Universidade de Pernambuco',
    location: localized('Recife, Pernambuco', 'Recife, Pernambuco'),
    start: localized('Abril de 2025', 'April 2025'),
    end: localized('Maio de 2026', 'May 2026'),
    type: localized('Pós-graduação', 'Postgraduate'),
  },
  {
    title: localized(
      'Pós-graduação Lato Sensu em Ciência de Dados e Analytics',
      'Postgraduate Specialization in Data Science and Analytics',
    ),
    institution: 'Universidade de Pernambuco',
    location: localized('Recife, Pernambuco', 'Recife, Pernambuco'),
    start: localized('Abril de 2024', 'April 2024'),
    end: localized('Junho de 2025', 'June 2025'),
    type: localized('Pós-graduação', 'Postgraduate'),
  },
  {
    title: localized(
      'Graduação em Sistemas de Informação',
      "Bachelor's Degree in Information Systems",
    ),
    institution: 'UNINASSAU',
    location: localized('Olinda, Pernambuco', 'Olinda, Pernambuco'),
    start: localized('Março de 2019', 'March 2019'),
    end: localized('Agosto de 2023', 'August 2023'),
    type: localized('Graduação', "Bachelor's"),
  },
  {
    title: localized(
      'Técnico em Manutenção e Suporte em Informática',
      'Technical Degree in IT Maintenance and Support',
    ),
    institution: 'Escola Técnica Estadual Professor Agamenon Magalhães',
    location: localized('Recife, Pernambuco', 'Recife, Pernambuco'),
    start: localized('Setembro de 2017', 'September 2017'),
    end: localized('Dezembro de 2019', 'December 2019'),
    type: localized('Técnico', 'Technical'),
  },
];
