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
      'Serviços de IA generativa com AWS Bedrock, Hugging Face e Python (FastAPI), uso diário de ferramentas de IA no desenvolvimento e pós-graduação em Inteligência Artificial.',
      'Generative AI services with AWS Bedrock, Hugging Face, and Python (FastAPI), daily use of AI tools in development, and a postgraduate degree in Artificial Intelligence.',
    ),
  },
];
