import { localized } from '../i18n/locale';
import { Project } from '../models/project.model';

export const PROJECTS: readonly Project[] = [
  {
    slug: 'identityhub',
    title: 'IdentityHub',
    category: 'Full Stack',
    featured: true,
    teaser: localized(
      'Plataforma de gestão de identidade e acesso em .NET 10 e Angular 22: login com JWT e 2FA, permissões granulares, sessões, chaves de API, auditoria, provedor OpenID Connect e um assistente de IA para administradores.',
      'Identity and access management platform on .NET 10 and Angular 22: JWT login with 2FA, granular permissions, sessions, API keys, an audit log, an OpenID Connect provider, and an AI assistant for administrators.',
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
        'Plataforma full stack de gestão de identidade e acesso: autenticação com 2FA, permissões granulares, sessões, chaves de API, auditoria, provedor OpenID Connect e um assistente de IA para administradores.',
        'Full-stack identity and access management platform: authentication with 2FA, granular permissions, sessions, API keys, an audit log, an OpenID Connect provider, and an AI assistant for administrators.',
      ),
      description: localized(
        'IdentityHub cobre o ciclo completo de identidade. O usuário se cadastra, entra com JWT de vida curta e refresh token rotativo, ativa 2FA por TOTP com códigos de recuperação e acompanha as próprias sessões por dispositivo e IP, podendo encerrá-las remotamente. Para integrações, cria chaves de API pessoais, somente leitura ou com acesso total. O acesso às áreas administrativas é decidido por permissões resource.action agrupadas em papéis do sistema e personalizados. Cada ação sensível vai para um log de auditoria com filtros e paginação, e um dashboard reúne métricas de usuários, logins, 2FA, sessões e chaves. O IdentityHub também funciona como provedor OpenID Connect ("Entrar com IdentityHub") e tem um simulador de acesso que mostra quem ganha ou perde permissões antes de qualquer mudança. API em .NET 10 com Clean Architecture e cerca de 270 testes xUnit; SPA em Angular 22, em português e inglês.',
        'IdentityHub covers the full identity lifecycle. Users register, sign in with a short-lived JWT and a rotating refresh token, enable TOTP 2FA with recovery codes, and track their own sessions by device and IP, ending them remotely. For integrations, they create personal API keys, read-only or with full access. Access to admin areas is decided by resource.action permissions grouped into system and custom roles. Every sensitive action goes to an audit log with filters and paging, and a dashboard brings together user, login, 2FA, session, and key metrics. IdentityHub also works as an OpenID Connect provider ("Sign in with IdentityHub") and has an access simulator that shows who gains or loses permissions before anything changes. API on .NET 10 with Clean Architecture and about 270 xUnit tests; Angular 22 SPA in Portuguese and English.',
      ),
      problem: localized(
        'Autenticação e autorização costumam ser reescritas em cada sistema, e quase sempre param no login. Sem sessões visíveis, chaves de API seguras, trilha de auditoria e uma forma de prever o efeito de mudar um papel, o administrador descobre um acesso indevido só depois que ele aconteceu.',
        'Authentication and authorization tend to be rewritten for every system, and they usually stop at login. Without visible sessions, safe API keys, an audit trail, and a way to predict the effect of changing a role, an administrator only finds unwanted access after it has happened.',
      ),
      solution: localized(
        'Uma plataforma única de identidade, em que o acesso é decidido por permissões, não por nomes de papel. O servidor confere as permissões a cada requisição, a partir dos papéis do token, com cache invalidado quando um papel muda. Cada recurso sensível tem limite de requisições e registro na auditoria, e o simulador recalcula o acesso efetivo e aponta riscos (como ficar sem nenhum admin ativo) antes de qualquer alteração real.',
        'A single identity platform where access is decided by permissions, not role names. The server checks permissions on every request, from the roles in the token, with a cache that is invalidated when a role changes. Every sensitive feature is rate limited and audited, and the simulator recomputes effective access and flags risks (such as no active admin being left) before any real change.',
      ),
      technologies: [
        '.NET 10',
        'ASP.NET Core',
        'ASP.NET Core Identity',
        'EF Core',
        'SQLite',
        'JWT',
        'OpenIddict',
        'MailKit',
        'Swagger',
        'xUnit',
        'Angular 22',
        'TypeScript',
        'Tailwind CSS',
        'ngx-translate',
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
          'JWT de 15 minutos com refresh token rotativo; um id de sessão (sid) acompanha a sessão inteira',
          '15-minute JWT with a rotating refresh token; a session id (sid) follows the whole session',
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
          'Limite de requisições nos endpoints sensíveis: 2FA, chaves de API, token OIDC, assistente e upload de avatar',
          'Rate limits on sensitive endpoints: 2FA, API keys, the OIDC token endpoint, the assistant, and avatar upload',
        ),
        localized(
          'SPA em Angular 22 organizada por feature (auth, usuários, papéis, auditoria, OIDC…), com i18n em português e inglês',
          'Angular 22 SPA organized by feature (auth, users, roles, audit, OIDC…), with i18n in Portuguese and English',
        ),
        localized(
          'Cerca de 270 testes xUnit cobrindo handlers, autenticação, autorização, auditoria, 2FA, OIDC e o assistente',
          'About 270 xUnit tests covering handlers, authentication, authorization, the audit log, 2FA, OIDC, and the assistant',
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
            'Segredos mostrados uma vez, guardados só como hash',
            'Secrets shown once, stored only as a hash',
          ),
          description: localized(
            'Chaves de API, segredos de clientes OIDC e códigos de recuperação do 2FA aparecem uma única vez. O servidor guarda apenas o hash, e tokens, códigos e chaves nunca vão para os logs nem para a auditoria.',
            'API keys, OIDC client secrets, and 2FA recovery codes are shown a single time. The server stores only their hash, and tokens, codes, and keys never reach the logs or the audit trail.',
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
        'Em desenvolvimento ativo — código aberto no GitHub (licença MIT)',
        'In active development — open source on GitHub (MIT license)',
      ),
    },
    githubUrl: 'https://github.com/Pedrolustosa/IdentityHub',
  },
];

export function findProjectBySlug(slug: string | null | undefined): Project | undefined {
  return PROJECTS.find((project) => project.slug === slug);
}
