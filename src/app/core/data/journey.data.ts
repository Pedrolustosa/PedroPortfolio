import { localized } from '../i18n/locale';
import { JourneyStep } from '../models/journey-step.model';

export const JOURNEY_STEPS: readonly JourneyStep[] = [
  {
    year: '2019',
    title: localized('Primeiros passos em TI', 'First steps in IT'),
    description: localized(
      'Início da trajetória profissional com suporte e manutenção de infraestrutura de TI.',
      'Started the professional journey with IT infrastructure support and maintenance.',
    ),
  },
  {
    year: '2020',
    title: localized('Governança & Dados', 'Governance & Data'),
    description: localized(
      'Experiência com Governança de TI e posteriormente atuação em banco de dados, modelagem e administração de ambientes.',
      'Experience with IT Governance, then database work — modeling and administering environments.',
    ),
  },
  {
    year: '2021',
    title: localized('Desenvolvimento', 'Development'),
    description: localized(
      'Evolução para desenvolvimento de sistemas utilizando .NET, C# e tecnologias frontend.',
      'Moved into software development with .NET, C#, and frontend technologies.',
    ),
  },
  {
    year: '2023',
    title: localized('Full Stack', 'Full Stack'),
    description: localized(
      'Atuação em aplicações web e mobile utilizando diferentes tecnologias frontend e backend.',
      'Working on web and mobile applications across different frontend and backend technologies.',
    ),
  },
  {
    year: '2024',
    title: localized('Arquitetura & Sistemas', 'Architecture & Systems'),
    description: localized(
      'Ampliação da atuação para arquitetura, mensageria, sistemas escaláveis e diferentes ambientes de desenvolvimento.',
      'Expanded into architecture, messaging, scalable systems, and varied development environments.',
    ),
  },
  {
    year: '2025',
    title: localized('IA Generativa', 'Generative AI'),
    description: localized(
      'Aplicação de IA generativa em produtos e fluxos reais, com integrações às APIs modernas do momento — OpenAI, Anthropic Claude, Google Gemini, Azure OpenAI e AWS Bedrock — além de especialização acadêmica em Inteligência Artificial.',
      'Applying generative AI in real products and workflows, integrating modern APIs — OpenAI, Anthropic Claude, Google Gemini, Azure OpenAI, and AWS Bedrock — plus academic specialization in Artificial Intelligence.',
    ),
  },
];
