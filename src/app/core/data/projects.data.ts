import { L } from '../i18n/locale';
import { Project } from '../models/project.model';

export const PROJECTS: Project[] = [
  {
    title: 'Salary360',
    slug: 'salary360',
    category: 'Full Stack',
    description: L(
      'Finanças pessoais em .NET 10 e Angular 22: do salário bruto ao líquido, despesas, reservas, metas, investimentos e financiamento, com dashboard, alertas e perfil financeiro declarado.',
      'Personal finance on .NET 10 and Angular 22: from gross salary to net, expenses, reserves, goals, investments, and financing, with a dashboard, alerts, and a declared financial profile.'
    ),
    technologies: [
      '.NET 10',
      'ASP.NET Core',
      'EF Core 10',
      'Angular 22',
      'Tailwind CSS',
      'SignalR',
      'Chart.js',
      'SQLite'
    ],
    featured: true,
    githubUrl: 'https://github.com/Pedrolustosa/Salary360'
  },
  {
    title: 'CityReport',
    slug: 'cityreport',
    category: 'Full Stack',
    description: L(
      'Moradores registram problemas urbanos no mapa e a equipe da cidade acompanha o atendimento. A fundação — conta, permissões, mapas e i18n — já está pronta; o fluxo de ocorrências entra nas próximas etapas.',
      'Residents pin urban issues on a map and city staff track the response. The foundation — accounts, permissions, maps, and i18n — is already in place; the occurrence flow comes in the next stages.'
    ),
    technologies: [
      '.NET 10',
      'ASP.NET Core',
      'Angular 22',
      'Tailwind CSS',
      'SQLite',
      'JWT',
      'OpenStreetMap'
    ],
    featured: true,
    githubUrl: 'https://github.com/Pedrolustosa/CityReport'
  },
  {
    title: 'Dockweave',
    slug: 'dockweave',
    category: 'Full Stack',
    description: L(
      'Orquestração de docas e pátio para centros de distribuição. Autenticação, mapas e notificações em tempo real já estão na base; o domínio de agendamento ainda não foi implementado.',
      'Dock and yard orchestration for distribution centers. Authentication, maps, and real-time notifications are already in the base; the scheduling domain is not implemented yet.'
    ),
    technologies: [
      '.NET 10',
      'ASP.NET Core',
      'Angular 22',
      'Tailwind CSS',
      'SignalR',
      'SQLite'
    ],
    featured: false,
    githubUrl: 'https://github.com/Pedrolustosa/Dockweave'
  }
];
