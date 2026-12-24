import { localized } from '../i18n/locale';
import { Project } from '../models/project.model';

export const PROJECTS: readonly Project[] = [
  {
    slug: 'identityhub',
    title: 'IdentityHub',
    category: 'Full Stack',
    featured: true,
    stage: 'completed',
    teaser: localized(
      'Plataforma auto-hospedada de gestão de identidade e acesso em .NET 10 e Angular 22: login com 2FA, permissões granulares, acesso temporário com aprovação, chaves de API, auditoria verificável e provedor OpenID Connect.',
      'Self-hosted identity and access management platform on .NET 10 and Angular 22: sign-in with 2FA, granular permissions, temporary access with approval, API keys, a verifiable audit log, and an OpenID Connect provider.',
    ),
    keyTechnologies: [
      '.NET 10',
      'ASP.NET Core',
      'ASP.NET Core Identity',
      'OpenIddict',
      'EF Core',
      'SQLite',
      'Angular 22',
      'Tailwind CSS',
    ],
    caseStudy: {
      summary: localized(
        'Plataforma full stack de gestão de identidade e acesso: login com 2FA, permissões granulares, acesso temporário com aprovação, chaves de API, auditoria verificável e provedor OpenID Connect.',
        'Full-stack identity and access management platform: sign-in with 2FA, granular permissions, temporary access with approval, API keys, a verifiable audit log, and an OpenID Connect provider.',
      ),
      description: localized(
        'IdentityHub cobre o ciclo completo de identidade. O usuário entra com JWT de vida curta e refresh token rotativo em cookie HttpOnly, ativa 2FA por TOTP com códigos de recuperação e encerra as próprias sessões remotamente. Quando precisa de mais acesso, pede um papel por algumas horas: outra pessoa aprova e o acesso acaba sozinho. Para integrações, há chaves de API de leitura ou acesso total e um provedor OpenID Connect ("Entrar com IdentityHub"). O administrador cria contas, monta papéis com permissões resource.action, simula mudanças antes de aplicá-las e acompanha tudo por um dashboard e uma trilha de auditoria encadeada por HMAC. Um assistente de IA opcional responde perguntas sobre os dados, só com leitura. O app é instalável (PWA), em português e inglês, e roda localmente com Docker Compose.',
        'IdentityHub covers the full identity lifecycle. Users sign in with a short-lived JWT and a rotating refresh token in an HttpOnly cookie, enable TOTP 2FA with recovery codes, and end their own sessions remotely. When they need more access, they request a role for a few hours: someone else approves it and the access ends by itself. For integrations, there are read-only or full-access API keys and an OpenID Connect provider ("Sign in with IdentityHub"). Administrators create accounts, build roles from resource.action permissions, simulate changes before applying them, and follow everything through a dashboard and an HMAC-chained audit log. An optional AI assistant answers questions about the data, read-only. The app is installable (PWA), available in Portuguese and English, and runs locally with Docker Compose.',
      ),
      problem: localized(
        'Autenticação e autorização costumam ser reescritas em cada sistema, e quase sempre param no login. Sem sessões visíveis, chaves de API seguras, trilha de auditoria e uma forma de prever o efeito de mudar um papel, o administrador descobre um acesso indevido só depois que ele aconteceu.',
        'Authentication and authorization tend to be rewritten for every system, and they usually stop at login. Without visible sessions, safe API keys, an audit trail, and a way to predict the effect of changing a role, an administrator only finds unwanted access after it has happened.',
      ),
      solution: localized(
        'Uma plataforma única de identidade, em que o acesso é decidido por permissões, não por nomes de papel. O servidor confere as permissões a cada requisição, a partir dos papéis do token, com cache invalidado quando um papel muda. O acesso extra é temporário e aprovado por outra pessoa, a auditoria revela adulterações, e o simulador recalcula o acesso efetivo e aponta riscos (como ficar sem nenhum admin ativo) antes de qualquer alteração real.',
        'A single identity platform where access is decided by permissions, not role names. The server checks permissions on every request, from the roles in the token, with a cache that is invalidated when a role changes. Extra access is temporary and approved by someone else, the audit log reveals tampering, and the simulator recomputes effective access and flags risks (such as no active admin being left) before any real change.',
      ),
      technologies: [
        '.NET 10',
        'ASP.NET Core',
        'ASP.NET Core Identity',
        'EF Core',
        'SQLite',
        'JWT',
        'OpenIddict',
        'OpenTelemetry',
        'Swagger',
        'xUnit',
        'Angular 22',
        'TypeScript',
        'Tailwind CSS',
        'PWA',
        'Vitest',
        'Playwright',
        'Docker',
        'GitHub Actions',
      ],
      architecture: [
        localized(
          'Clean Architecture: Api, Application, Domain e Infrastructure, com dependências apontando para dentro',
          'Clean Architecture: Api, Application, Domain, and Infrastructure, with dependencies pointing inward',
        ),
        localized(
          'Cada caso de uso é um comando ou consulta com handler próprio (ICommandHandler / IQueryHandler), agrupado por feature',
          'Each use case is a command or query with its own handler (ICommandHandler / IQueryHandler), grouped by feature',
        ),
        localized(
          'JWT de 15 minutos só na memória da aba e refresh token rotativo em cookie HttpOnly, com revogação imediata de sessões',
          '15-minute JWT kept only in tab memory and a rotating refresh token in an HttpOnly cookie, with immediate session revocation',
        ),
        localized(
          'Permissões resource.action conferidas no servidor a cada requisição, com cache de 5 minutos invalidado na hora',
          'resource.action permissions checked on the server on every request, with a 5-minute cache invalidated immediately',
        ),
        localized(
          'Provedor OpenID Connect com OpenIddict, só Authorization Code + PKCE (S256)',
          'OpenID Connect provider on OpenIddict, Authorization Code + PKCE (S256) only',
        ),
        localized(
          'Auditoria encadeada por HMAC: alterar, remover ou inserir um evento quebra a cadeia e aparece na verificação',
          'HMAC-chained audit log: changing, removing, or inserting an entry breaks the chain and shows up in the check',
        ),
        localized(
          'SPA em Angular 22 organizada por feature (auth, usuários, papéis, auditoria, OIDC…), com i18n em português e inglês',
          'Angular 22 SPA organized by feature (auth, users, roles, audit, OIDC…), with i18n in Portuguese and English',
        ),
        localized(
          'Mais de 800 testes xUnit no servidor, testes Vitest no cliente e testes ponta a ponta com Playwright',
          'More than 800 xUnit tests on the server, Vitest tests on the client, and end-to-end tests with Playwright',
        ),
      ],
      decisions: [
        {
          title: localized('Permissões, não nomes de papel', 'Permissions, not role names'),
          description: localized(
            'O catálogo de permissões vive no código e o banco guarda só quais permissões cada papel personalizado tem. As permissões não entram no JWT: o servidor as resolve a partir dos papéis, então mudar um papel vale na hora, sem esperar o token expirar.',
            'The permission catalog lives in code, and the database only stores which permissions each custom role has. Permissions are not in the JWT: the server resolves them from the roles, so a role change takes effect right away, without waiting for the token to expire.',
          ),
        },
        {
          title: localized(
            'Acesso temporário em vez de permanente',
            'Temporary access instead of permanent',
          ),
          description: localized(
            'O papel pedido nunca entra no JWT nem nos papéis do usuário: vale da aprovação até a hora exata em que expira, conferido a cada requisição. Ninguém aprova o próprio pedido, e quem não é Admin só aprova um papel cujas permissões já tem de forma permanente.',
            'A requested role never enters the JWT or the roles of the user: it counts from approval to the exact expiry time, checked on every request. Nobody approves their own request, and a reviewer who is not an Admin can only approve a role whose permissions they already hold permanently.',
          ),
        },
        {
          title: localized('Segredos guardados só como hash', 'Secrets stored only as a hash'),
          description: localized(
            'Senhas, chaves de API, refresh tokens e segredos de clientes OIDC são guardados apenas como hash, e a chave do autenticador (TOTP) fica cifrada no banco. Tokens, códigos e chaves nunca vão para os logs nem para a auditoria.',
            'Passwords, API keys, refresh tokens, and OIDC client secrets are stored only as hashes, and the authenticator (TOTP) key is encrypted in the database. Tokens, codes, and keys never reach the logs or the audit trail.',
          ),
        },
        {
          title: localized('IA com ferramentas somente leitura', 'AI with read-only tools'),
          description: localized(
            'O assistente nunca acessa o banco: só chama ferramentas de leitura definidas pela API, que valida cada parâmetro. Os resultados não incluem senhas, hashes nem tokens, e ao explicar uma simulação o modelo recebe apenas rótulos anônimos, nunca nomes ou e-mails.',
            'The assistant never touches the database: it only calls read-only tools defined by the API, which validates every parameter. Results carry no passwords, hashes, or tokens, and when it explains a simulation the model receives only anonymous labels, never names or emails.',
          ),
        },
        {
          title: localized('Simular antes de aplicar', 'Simulate before applying'),
          description: localized(
            'O simulador aplica até 20 mudanças em memória, com as mesmas regras e códigos de erro das operações reais, e aponta riscos como remover o último admin ou dar uma permissão sensível. Nada é salvo e nenhum token é emitido.',
            'The simulator applies up to 20 changes in memory, with the same rules and error codes as the real operations, and flags risks such as removing the last admin or granting a sensitive permission. Nothing is saved and no token is issued.',
          ),
        },
      ],
      status: localized(
        'Concluído, aberto a melhorias — código aberto no GitHub (licença MIT)',
        'Completed, open to improvements — open source on GitHub (MIT license)',
      ),
    },
    githubUrl: 'https://github.com/Pedrolustosa/IdentityHub',
  },
  {
    slug: 'punchclock',
    title: 'PunchClock',
    category: 'Full Stack',
    featured: false,
    stage: 'in-progress',
    teaser: localized(
      'Sistema de controle de ponto em Python (FastAPI) e Angular 22: registro de entrada, almoço e saída, folha mensal, banco de horas, ajustes com aprovação, ausências e feriados.',
      'Time clock system in Python (FastAPI) and Angular 22: entry, lunch, and exit punches, monthly timesheet, hour bank, adjustments with approval, absences, and holidays.',
    ),
    keyTechnologies: [
      'Python 3.13',
      'FastAPI',
      'SQLAlchemy',
      'Pydantic',
      'SQLite',
      'Angular 22',
      'Tailwind CSS',
    ],
    caseStudy: {
      summary: localized(
        'Sistema full stack de controle de ponto: marcações do dia, folha mensal com saldo de horas, banco de horas, ajustes com aprovação, ausências e feriados.',
        'Full-stack time clock system: daily punches, monthly timesheet with hour balance, hour bank, adjustments with approval, absences, and holidays.',
      ),
      description: localized(
        'No PunchClock, o funcionário registra entrada, almoço e saída, acompanha a folha do mês e o banco de horas e pede correção quando esquece ou erra uma marcação. O administrador cadastra funcionários e jornadas, aprova ou recusa os ajustes, lança ausências e créditos ou débitos no banco de horas e mantém o calendário de feriados, com importação dos nacionais. A API é em FastAPI, com SQLAlchemy assíncrono e migrações Alembic; a interface é uma SPA em Angular 22, em português e inglês.',
        'In PunchClock, employees register entry, lunch, and exit, follow their monthly timesheet and hour bank, and request a correction when they miss or mistype a punch. Administrators manage employees and work schedules, approve or reject adjustments, record absences and hour bank credits or debits, and maintain the holiday calendar, with an import of Brazilian national holidays. The API runs on FastAPI, with async SQLAlchemy and Alembic migrations; the interface is an Angular 22 SPA in Portuguese and English.',
      ),
      problem: localized(
        'Somar horas parece simples até aparecerem as exceções: marcação esquecida, tolerância de atraso, atestado, férias, feriado e dia sem saída registrada. Em planilhas, cada caso vira um ajuste manual, e o saldo deixa de ser confiável.',
        'Adding up hours looks simple until the exceptions show up: missed punches, lateness tolerance, medical certificates, vacations, holidays, and days with no exit. In spreadsheets, each case becomes a manual fix, and the balance can no longer be trusted.',
      ),
      solution: localized(
        'As regras de jornada ficam em um só lugar, no domínio. Cada dia é calculado a partir das marcações, da jornada do funcionário, das ausências e dos feriados, e o banco de horas soma esses resultados com os lançamentos manuais. Toda correção de marcação passa por um pedido, que só altera o ponto depois de aprovado.',
        'Work-time rules live in one place, the domain. Each day is calculated from the punches, the schedule of the employee, absences, and holidays, and the hour bank adds those results to the manual entries. Every punch correction goes through a request, which only changes the record once approved.',
      ),
      technologies: [
        'Python 3.13',
        'FastAPI',
        'Pydantic',
        'SQLAlchemy',
        'Alembic',
        'SQLite',
        'JWT',
        'Swagger',
        'Pytest',
        'Ruff',
        'Angular 22',
        'TypeScript',
        'Tailwind CSS',
        'Sass',
        'GitHub Actions',
      ],
      architecture: [
        localized(
          'Arquitetura hexagonal em módulos por funcionalidade, com camadas de API, aplicação, domínio e infraestrutura',
          'Hexagonal architecture in feature modules, with API, application, domain, and infrastructure layers',
        ),
        localized(
          'Cada caso de uso tem o próprio handler, que depende de portas (interfaces) e não do banco',
          'Each use case has its own handler, which depends on ports (interfaces) rather than the database',
        ),
        localized(
          'Cálculo da folha e do banco de horas em funções puras, fáceis de testar',
          'Timesheet and hour bank calculated by pure functions that are easy to test',
        ),
        localized(
          'JWT com refresh token guardado como hash, senhas com Argon2 e papéis de administrador e usuário',
          'JWT with refresh tokens stored as hashes, Argon2 passwords, and administrator and user roles',
        ),
        localized(
          'Mais de 300 testes com Pytest cobrindo marcações, folha, banco de horas, ajustes, ausências e feriados',
          'More than 300 Pytest tests covering punches, timesheet, hour bank, adjustments, absences, and holidays',
        ),
        localized(
          'CI no GitHub Actions com lint, testes, verificação das migrações e build do cliente',
          'GitHub Actions CI with linting, tests, a migration check, and the client build',
        ),
      ],
      decisions: [
        {
          title: localized(
            'Calcular o saldo, não guardar',
            'Calculate the balance, do not store it',
          ),
          description: localized(
            'O saldo é recalculado a partir das marcações, da jornada, das ausências e dos feriados. Assim, um ajuste aprovado ou um feriado novo aparece na folha e no banco de horas sem rotina de correção.',
            'The balance is recalculated from punches, schedule, absences, and holidays. An approved adjustment or a new holiday shows up in the timesheet and the hour bank with no repair job.',
          ),
        },
        {
          title: localized('Ajuste só com aprovação', 'Adjustments only with approval'),
          description: localized(
            'A aprovação e a mudança no ponto acontecem na mesma transação, e um pedido só pode ser decidido uma vez. O administrador não decide o próprio pedido, e a marcação guarda se veio do relógio ou de um ajuste.',
            'The approval and the punch change happen in the same transaction, and a request can only be decided once. Administrators cannot decide their own requests, and each punch records whether it came from the clock or from an adjustment.',
          ),
        },
        {
          title: localized('Cada ausência com seu efeito', 'Each absence with its own effect'),
          description: localized(
            'Férias, atestado e falta justificada abonam o dia. A compensação desconta as horas do banco, e um dia de trabalho sem marcação nem justificativa conta como falta.',
            'Vacations, medical certificates, and justified absences excuse the day. Compensation takes the hours from the bank, and a work day with no punches and no justification counts as an absence.',
          ),
        },
      ],
      status: localized(
        'Em construção — código disponível no GitHub',
        'In progress — code available on GitHub',
      ),
    },
    githubUrl: 'https://github.com/Pedrolustosa/PunchClock',
  },
  {
    slug: 'voxsenseai',
    title: 'VoxSenseAI',
    category: 'Full Stack + AI',
    featured: false,
    stage: 'in-progress',
    teaser: localized(
      'Plataforma de voz e linguagem natural em .NET 10 e Angular 22. A base de contas e autenticação está pronta; a integração com Azure AI Speech e Azure AI Language é a próxima etapa.',
      'Voice and natural language platform on .NET 10 and Angular 22. The account and authentication foundation is ready; the integration with Azure AI Speech and Azure AI Language comes next.',
    ),
    keyTechnologies: [
      '.NET 10',
      'ASP.NET Core',
      'ASP.NET Core Identity',
      'EF Core',
      'SQLite',
      'Angular 22',
      'Tailwind CSS',
    ],
    caseStudy: {
      summary: localized(
        'Plataforma full stack para aplicar IA a voz e texto. Em construção: a base de contas e autenticação está pronta, e os recursos de IA são a próxima etapa.',
        'Full-stack platform for applying AI to voice and text. In progress: the account and authentication foundation is ready, and the AI features come next.',
      ),
      description: localized(
        'O VoxSenseAI nasceu para explorar IA aplicada à voz e à linguagem natural. Hoje ele tem cadastro, login com JWT e refresh token rotativo, perfil do usuário e gestão de papéis, com uma SPA em português e inglês. O plano é integrar o Azure AI Speech, para reconhecer, transcrever e sintetizar fala, e o Azure AI Language, para analisar sentimento e extrair frases-chave e entidades.',
        'VoxSenseAI was created to explore AI applied to voice and natural language. Today it has registration, JWT sign-in with a rotating refresh token, a user profile, and role management, with an SPA in Portuguese and English. The plan is to integrate Azure AI Speech, to recognize, transcribe, and synthesize speech, and Azure AI Language, to analyze sentiment and extract key phrases and entities.',
      ),
      problem: localized(
        'Áudio guarda informação difícil de consultar: para saber o que foi dito, em que tom e sobre qual assunto, alguém precisa ouvir tudo. Transcrição e análise de texto costumam ficar em ferramentas separadas.',
        'Audio holds information that is hard to search: to know what was said, in what tone, and about which subject, someone has to listen to all of it. Transcription and text analysis usually live in separate tools.',
      ),
      solution: localized(
        'Reunir em uma única aplicação o caminho da fala ao texto analisado. A primeira etapa, já concluída, é a base de identidade e a estrutura em camadas; as próximas conectam os serviços de voz e de linguagem do Azure.',
        'Bring the path from speech to analyzed text into a single application. The first step, already done, is the identity foundation and the layered structure; the next ones connect the Azure speech and language services.',
      ),
      technologies: [
        '.NET 10',
        'ASP.NET Core',
        'ASP.NET Core Identity',
        'EF Core',
        'SQLite',
        'JWT',
        'Swagger',
        'xUnit',
        'Angular 22',
        'TypeScript',
        'Tailwind CSS',
        'Sass',
      ],
      architecture: [
        localized(
          'Clean Architecture: Api, Application, Domain e Infrastructure, com dependências apontando para dentro',
          'Clean Architecture: Api, Application, Domain, and Infrastructure, with dependencies pointing inward',
        ),
        localized(
          'Comandos e consultas com handlers próprios, agrupados por funcionalidade',
          'Commands and queries with their own handlers, grouped by feature',
        ),
        localized(
          'JWT com refresh token rotativo: cada renovação revoga o token anterior',
          'JWT with a rotating refresh token: each renewal revokes the previous one',
        ),
        localized(
          'SPA em Angular 22 organizada por funcionalidade, com i18n em português e inglês',
          'Angular 22 SPA organized by feature, with i18n in Portuguese and English',
        ),
      ],
      decisions: [
        {
          title: localized('Base antes da IA', 'Foundation before AI'),
          description: localized(
            'Contas, papéis e tratamento de erros vieram primeiro, para que os recursos de voz e linguagem já nasçam com usuário autenticado e respostas de erro padronizadas.',
            'Accounts, roles, and error handling came first, so the voice and language features start out with an authenticated user and standardized error responses.',
          ),
        },
        {
          title: localized(
            'Aplicação sem depender da infraestrutura',
            'Application independent of infrastructure',
          ),
          description: localized(
            'Os casos de uso dependem de interfaces, implementadas na camada de infraestrutura. Os serviços do Azure podem entrar pelo mesmo caminho, sem mudar as regras da aplicação.',
            'Use cases depend on interfaces implemented in the infrastructure layer. The Azure services can come in the same way, without changing the application rules.',
          ),
        },
      ],
      status: localized(
        'Em construção — base pronta, recursos de IA a caminho',
        'In progress — foundation ready, AI features on the way',
      ),
    },
    githubUrl: 'https://github.com/Pedrolustosa/VoxSenseAI',
  },
];

export function findProjectBySlug(slug: string | null | undefined): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
