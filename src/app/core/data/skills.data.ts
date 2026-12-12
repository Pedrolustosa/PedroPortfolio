import { localized } from '../i18n/locale';
import { SkillGroup } from '../models/skill-group.model';

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    title: 'Frontend',
    description: localized(
      'Interfaces web e aplicações mobile.',
      'Web interfaces and mobile applications.',
    ),
    technologies: ['Angular', 'TypeScript', 'JavaScript', 'React', 'React Native', 'Next.js'],
  },
  {
    title: 'Backend',
    description: localized(
      'APIs, serviços e regras de negócio.',
      'APIs, services, and business rules.',
    ),
    technologies: ['.NET', 'C#', 'Node.js', 'NestJS', 'Python', 'REST APIs'],
  },
  {
    title: 'Architecture',
    description: localized(
      'Práticas para sistemas sustentáveis.',
      'Practices for sustainable systems.',
    ),
    technologies: ['Clean Architecture', 'DDD', 'CQRS', 'SOLID', 'Design Patterns'],
  },
  {
    title: 'Cloud',
    description: localized('Serviços e aplicações em nuvem.', 'Cloud services and applications.'),
    technologies: ['AWS', 'Azure', 'S3', 'AWS Bedrock', 'Azure DevOps'],
  },
  {
    title: 'Data',
    description: localized('Persistência e modelagem de dados.', 'Data persistence and modeling.'),
    technologies: ['SQL Server', 'PostgreSQL', 'MySQL', 'Oracle', 'MongoDB', 'Cosmos DB'],
  },
  {
    title: 'Messaging & Quality',
    description: localized(
      'Integração, observabilidade e qualidade.',
      'Integration, observability, and quality.',
    ),
    technologies: ['RabbitMQ', 'Serilog', 'xUnit', 'TDD', 'Git', 'GitLab'],
  },
];
