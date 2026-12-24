import { localized } from '../i18n/locale';
import { SkillGroup } from '../models/skill-group.model';

export const AI_DEVELOPMENT_TOOLS: readonly string[] = [
  'Claude Code',
  'GitHub Copilot',
  'ChatGPT',
  'Cursor',
];

export const SKILL_GROUPS: readonly SkillGroup[] = [
  {
    title: 'Frontend',
    description: localized(
      'Interfaces web e aplicações mobile.',
      'Web interfaces and mobile applications.',
    ),
    technologies: [
      'Angular',
      'TypeScript',
      'JavaScript',
      'React',
      'Next.js',
      'React Native',
      'Vue.js',
      'Tailwind CSS',
    ],
  },
  {
    title: 'Backend',
    description: localized(
      'APIs, serviços e regras de negócio.',
      'APIs, services, and business rules.',
    ),
    technologies: [
      '.NET',
      'C#',
      'ASP.NET Core',
      'Entity Framework',
      'Dapper',
      'Node.js',
      'NestJS',
      'Python',
      'FastAPI',
    ],
  },
  {
    title: 'AI',
    description: localized(
      'IA generativa em produtos e no dia a dia de desenvolvimento.',
      'Generative AI in products and in day-to-day development.',
    ),
    technologies: [...AI_DEVELOPMENT_TOOLS, 'AWS Bedrock', 'Hugging Face', 'Machine Learning'],
  },
  {
    title: 'Architecture',
    description: localized(
      'Práticas para sistemas sustentáveis.',
      'Practices for sustainable systems.',
    ),
    technologies: ['Clean Architecture', 'DDD', 'CQRS', 'SOLID', 'Design Patterns', 'REST APIs'],
  },
  {
    title: 'Cloud & DevOps',
    description: localized(
      'Nuvem, containers e entrega contínua.',
      'Cloud, containers, and continuous delivery.',
    ),
    technologies: ['AWS', 'Azure', 'S3', 'Azure DevOps', 'Docker', 'CI/CD'],
  },
  {
    title: 'Data',
    description: localized('Persistência e modelagem de dados.', 'Data persistence and modeling.'),
    technologies: [
      'SQL Server',
      'PostgreSQL',
      'MySQL',
      'Oracle',
      'MongoDB',
      'Cosmos DB',
      'Pandas',
      'ETL',
    ],
  },
  {
    title: 'Messaging & Observability',
    description: localized(
      'Mensageria, cache, automações e monitoramento.',
      'Messaging, caching, automation, and monitoring.',
    ),
    technologies: [
      'RabbitMQ',
      'Kafka',
      'Redis',
      'Hangfire',
      'n8n',
      'OpenTelemetry',
      'Serilog',
      'Prometheus',
      'Jaeger',
    ],
  },
  {
    title: 'Quality & Process',
    description: localized(
      'Testes, versionamento e métodos ágeis.',
      'Testing, version control, and agile methods.',
    ),
    technologies: ['TDD', 'xUnit', 'Git', 'GitLab', 'Scrum', 'Kanban', 'JIRA'],
  },
];
