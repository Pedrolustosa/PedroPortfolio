import { L } from '../i18n/locale';
import { ProjectCase } from '../models/project-case.model';

export const PROJECT_CASES: ProjectCase[] = [
  {
    slug: 'salary360',
    title: 'Salary360',
    category: 'Full Stack',
    summary: L(
      'Produto full stack de finanças pessoais, na versão 0.10.0, que organiza o mês a partir do salário e acompanha despesas, reservas, metas, investimentos e financiamento.',
      'Full-stack personal finance product, at version 0.10.0, that organizes the month from a paycheck and tracks expenses, reserves, goals, investments, and financing.'
    ),
    description: L(
      'Salary360 cobre o ciclo do salário: bruto, benefícios, descontos e líquido, com gráficos de evolução e poder de compra (IPCA/IBGE). Em cima disso entram despesas fixas e variáveis, destinação do líquido em reservas e investimentos, metas de economia, carteira manual de investimentos e simulação de financiamento SAC × Price. O dashboard autenticado reúne mês, patrimônio e administração. Alertas persistem lembretes com ciclo de vida, avaliação diária e notificação in-app. O perfil financeiro é declarado pelo usuário — meses de reserva, taxa de poupança, divisão 50/30/20 — e os módulos só leem esse perfil; o app não infere um perfil de investidor. API em .NET 10 com EF Core e SQLite, SPA em Angular 22 (pt-BR, en-US e es-ES) com tema claro e escuro.',
      'Salary360 covers the paycheck cycle: gross, benefits, deductions, and net, with evolution charts and purchasing power (IPCA/IBGE). On top of that sit fixed and variable expenses, allocation of net pay into reserves and investments, savings goals, a manual investment portfolio, and SAC × Price financing simulation. The authenticated dashboard brings together month, patrimony, and administration. Alerts persist reminders with a lifecycle, a daily evaluation, and in-app notification. The financial profile is declared by the user — reserve months, savings rate, a 50/30/20 split — and modules only read it; the app does not infer an investor profile. API on .NET 10 with EF Core and SQLite, and an Angular 22 SPA (pt-BR, en-US, and es-ES) with light and dark themes.'
    ),
    problem: L(
      'O salário líquido some em planilhas soltas: descontos de um lado, contas do outro, e ninguém vê se a reserva, as metas e o financiamento cabem no que sobrou do mês.',
      'Net pay disappears into scattered spreadsheets: deductions on one side, bills on the other, and nobody can see whether the reserve, the goals, and the financing fit what is left of the month.'
    ),
    solution: L(
      'Um domínio por competência (ano/mês) em que o líquido é a base das despesas, da destinação e dos indicadores. Cada módulo expõe leituras próprias no dashboard, protegidas pela permissão View daquele módulo. Alertas não recalculam regras: providers de atenção calculam na leitura, e o módulo de alertas só persiste, reconcilia e entrega. Projeções de investimento e CET de financiamento são sempre estimativas rotuladas, nunca recomendação de produto.',
      'A competence-based domain (year/month) in which net pay is the base for expenses, allocation, and indicators. Each module exposes its own dashboard reads, gated by that module’s View permission. Alerts do not recompute rules: attention providers calculate on read, and the alerts module only persists, reconciles, and delivers. Investment projections and financing CET are always labelled estimates, never a product recommendation.'
    ),
    technologies: [
      '.NET 10',
      'ASP.NET Core',
      'EF Core 10',
      'ASP.NET Core Identity',
      'SQLite',
      'JWT',
      'SignalR',
      'Angular 22',
      'Tailwind CSS',
      'Chart.js',
      'xUnit',
      'Vitest'
    ],
    architecture: [
      L(
        'Clean Architecture: API, Application, Domain, Infrastructure e IoC, com o Domain livre de frameworks',
        'Clean Architecture: API, Application, Domain, Infrastructure, and IoC, with a framework-free Domain'
      ),
      L(
        'CQRS com dispatcher próprio (sem MediatR): o handler passa por FluentValidation antes de executar',
        'CQRS with an in-house dispatcher (no MediatR): the handler runs through FluentValidation before it executes'
      ),
      L(
        'EF Core 10 + SQLite, com migrations aplicadas na inicialização e seed idempotente só em Development',
        'EF Core 10 + SQLite, with migrations applied at startup and an idempotent seed only in Development'
      ),
      L(
        'JWT com permissões Resource.Action como claims de papel, uma policy por permissão',
        'JWT with Resource.Action permissions as role claims, one policy per permission'
      ),
      L(
        'SignalR em /hubs/notifications, com o cliente Angular reconectando ao abrir o shell',
        'SignalR at /hubs/notifications, with the Angular client reconnecting when the shell opens'
      ),
      L(
        'Angular 22 standalone, signals e OnPush, i18n em pt-BR, en-US e es-ES, tema claro e escuro',
        'Standalone Angular 22, signals and OnPush, i18n in pt-BR, en-US, and es-ES, light and dark theme'
      ),
      L(
        'Erros RFC 9457 com code estável; o interceptor traduz o code, nunca o texto da API',
        'RFC 9457 errors with a stable code; the interceptor translates the code, never the API text'
      )
    ],
    decisions: [
      {
        title: L(
          'Perfil financeiro declarado',
          'Declared financial profile'
        ),
        description: L(
          'Reserva, taxa de poupança e a divisão 50/30/20 são escolhas do usuário. Os módulos só leem esse registro; o produto não infere perfil de investidor nem recomenda produto.',
          'Reserve, savings rate, and the 50/30/20 split are the user’s choices. Modules only read that record; the product does not infer an investor profile or recommend a product.'
        )
      },
      {
        title: L(
          'Atenção calculada, alerta persistido',
          'Attention computed, alert persisted'
        ),
        description: L(
          'As regras ficam em IAttentionProvider e alimentam o painel na leitura. O módulo de alertas reconcilia por ReferenceKey, aplica cooldown de reabertura e entrega notificação e, no máximo, um e-mail diário sem valores.',
          'Rules live in IAttentionProvider and feed the panel on read. The alerts module reconciles by ReferenceKey, applies a reopen cooldown, and delivers a notification plus at most one daily e-mail with no amounts.'
        )
      },
      {
        title: L(
          'Estimativa rotulada, não recomendação',
          'Labelled estimate, not a recommendation'
        ),
        description: L(
          'Retorno Modified Dietz, projeção de carteira e CET do financiamento são calculados e exibidos como estimativa. O app não inventa taxa de mercado nem sugere banco.',
          'Modified Dietz return, portfolio projection, and financing CET are calculated and shown as estimates. The app does not invent a market rate or suggest a bank.'
        )
      },
      {
        title: L('Segredos fora do repositório', 'Secrets outside the repository'),
        description: L(
          'Jwt:Secret e senhas de seed não entram no código. Fora de Development a API recusa subir sem um segredo válido, e a resposta de erro nunca leva texto final para o usuário.',
          'Jwt:Secret and seed passwords never enter source control. Outside Development the API refuses to start without a valid secret, and error responses never carry end-user copy.'
        )
      }
    ],
    status: L(
      'v0.10.0 — em desenvolvimento ativo, código aberto no GitHub',
      'v0.10.0 — in active development, open source on GitHub'
    ),
    githubUrl: 'https://github.com/Pedrolustosa/Salary360'
  },
  {
    slug: 'cityreport',
    title: 'CityReport',
    category: 'Full Stack',
    summary: L(
      'Plataforma para registrar, acompanhar e entender problemas urbanos. A etapa 0 — conta, permissões, mapas e painel — está concluída; ocorrências e triagem estão no roadmap.',
      'Platform to report, track, and understand urban issues. Stage 0 — accounts, permissions, maps, and dashboard — is done; occurrences and triage are on the roadmap.'
    ),
    description: L(
      'CityReport é o lugar em que um morador marca no mapa um buraco, um poste apagado, lixo não recolhido ou um alagamento, anexa fotos e acompanha a resolução. A equipe da cidade tria os relatos, move cada um por um fluxo claro e mede o tempo de resposta. Hoje o repositório entrega a fundação: cadastro com confirmação de e-mail, papéis e permissões, perfil com endereço (BrasilAPI e IBGE), mapa com busca, geocodificação reversa e rota, dashboard de usuários e i18n em inglês, português e espanhol. O domínio de ocorrência — criar, fotos, mapa de relatos, apoio da comunidade, kanban de triagem e análise de foto — está desenhado e entra em fatias verticais nas etapas seguintes. API em .NET 10 e SPA Angular 22 zoneless.',
      'CityReport is where a resident pins a pothole, a broken streetlight, uncollected garbage, or flooding on a map, attaches photos, and follows the resolution. City staff triage the reports, move each one through a clear workflow, and measure response time. Today the repository ships the foundation: sign-up with e-mail confirmation, roles and permissions, a profile with address (BrasilAPI and IBGE), a map with search, reverse geocoding, and routing, a user dashboard, and i18n in English, Portuguese, and Spanish. The occurrence domain — create, photos, a report map, community support, a triage kanban, and photo analysis — is designed and lands as vertical slices in later stages. API on .NET 10 and a zoneless Angular 22 SPA.'
    ),
    problem: L(
      'Problemas da rua se perdem em grupos de mensagem: o morador não sabe se alguém viu, e a cidade não tem uma fila única com severidade, apoio da vizinhança e tempo em aberto.',
      'Street problems get lost in message groups: the resident never knows if anyone saw them, and the city has no single queue with severity, neighborhood support, and time open.'
    ),
    solution: L(
      'Uma ocorrência com categoria, ponto no mapa e histórico imutável, e um fluxo Open → InReview → InProgress → Resolved, com Rejected exigindo nota. A prioridade da triagem é uma função só: severidade × (1 + apoios) × fator de idade. O navegador não chama BrasilAPI, IBGE, Nominatim nem o provedor de IA; essas chaves ficam no servidor. A etapa 0 já sustenta conta, permissão, mapa e tema; as ocorrências entram em seguida, cada etapa com domínio, API, UI, traduções e testes.',
      'An occurrence with a category, a map point, and an immutable history, and a workflow Open → InReview → InProgress → Resolved, with Rejected requiring a note. Triage priority is a single function: severity × (1 + support count) × age factor. The browser never calls BrasilAPI, IBGE, Nominatim, or the AI provider; those keys stay on the server. Stage 0 already carries accounts, permissions, the map, and theme; occurrences come next, each stage with domain, API, UI, translations, and tests.'
    ),
    technologies: [
      '.NET 10',
      'ASP.NET Core',
      'EF Core',
      'SQLite',
      'JWT',
      'Angular 22',
      'Tailwind CSS',
      'OpenStreetMap',
      'xUnit',
      'Vitest'
    ],
    architecture: [
      L(
        'Clean Architecture: API → Application → Domain ← Infrastructure ← IoC',
        'Clean Architecture: API → Application → Domain ← Infrastructure ← IoC'
      ),
      L(
        'CQRS próprio: IDispatcher localiza o handler por varredura de assembly e valida com FluentValidation',
        'In-house CQRS: IDispatcher finds the handler by assembly scanning and validates with FluentValidation'
      ),
      L(
        'ProblemDetails RFC 9457 com code estável; o cliente traduz pelo code, nunca pelo texto',
        'RFC 9457 ProblemDetails with a stable code; the client translates by code, never by message text'
      ),
      L(
        'BFF para terceiros: CEP, IBGE, geocodificação, rotas e IA só saem do servidor',
        'BFF for third parties: postal code, IBGE, geocoding, routing, and AI only leave the server'
      ),
      L(
        'Permissões em vez de papéis fixos: uma policy por permissão, papéis são conjuntos nomeados',
        'Permissions over fixed roles: one policy per permission, roles are named sets'
      ),
      L(
        'Provedores (e-mail, armazenamento, rota, geocode, IA) com implementação real e fake; testes não saem da rede',
        'Providers (e-mail, storage, routing, geocoding, AI) with real and fake implementations; tests never hit the network'
      ),
      L(
        'Angular 22 zoneless, com signals, Tailwind CSS 4 e checagem de paridade das três línguas',
        'Zoneless Angular 22, with signals, Tailwind CSS 4, and a parity check across the three languages'
      )
    ],
    decisions: [
      {
        title: L(
          'Chave de terceiro nunca no browser',
          'Third-party keys never in the browser'
        ),
        description: L(
          'BrasilAPI, IBGE, Nominatim, OSRM e o classificador de foto são interfaces no servidor. O cliente só fala com a API.',
          'BrasilAPI, IBGE, Nominatim, OSRM, and the photo classifier are server-side interfaces. The client only talks to the API.'
        )
      },
      {
        title: L(
          'Fluxo de status no domínio',
          'Status workflow in the domain'
        ),
        description: L(
          'As transições Open, InReview, InProgress, Resolved, Rejected e Reopened são regra da entidade. Rejected exige nota. A pontuação de prioridade é uma função testada, não uma coluna editável.',
          'The Open, InReview, InProgress, Resolved, Rejected, and Reopened transitions are entity rules. Rejected requires a note. The priority score is a tested function, not an editable column.'
        )
      },
      {
        title: L(
          'Sugestão de IA não grava sozinha',
          'An AI suggestion never saves itself'
        ),
        description: L(
          'Quando a etapa 8 existir, a foto perde EXIF antes de sair do servidor, a resposta tem de caber num JSON de categorias conhecidas, e o usuário aceita cada campo. Sem credencial, o recurso some e o relato continua igual.',
          'When stage 8 exists, the photo loses EXIF before it leaves the server, the response must fit a JSON schema of known categories, and the user accepts each field. Without credentials the feature disappears and reporting stays the same.'
        )
      },
      {
        title: L('Fatia vertical por etapa', 'A vertical slice per stage'),
        description: L(
          'Cada etapa do roadmap só fecha quando build e testes passam nos dois lados, com as mesmas chaves de tradução em en, pt-BR e es.',
          'Each roadmap stage closes only when build and tests pass on both sides, with the same translation keys in en, pt-BR, and es.'
        )
      }
    ],
    status: L(
      'Etapa 0 concluída — ocorrências, triagem e IA estão no roadmap',
      'Stage 0 done — occurrences, triage, and AI are on the roadmap'
    ),
    githubUrl: 'https://github.com/Pedrolustosa/CityReport'
  },
  {
    slug: 'dockweave',
    title: 'Dockweave',
    category: 'Full Stack',
    summary: L(
      'Base de uma plataforma para coordenar a chegada e a espera de caminhões nas docas. Autenticação, mapas e SignalR estão prontos; o domínio de agendamento ainda não.',
      'Base of a platform that coordinates truck arrival and waiting at dock doors. Authentication, maps, and SignalR are in place; the scheduling domain is not.'
    ),
    description: L(
      'Dockweave existe para centros de distribuição em que a grade de docas quebra quando um caminhão atrasa, uma porta libera antes da hora ou uma carga demora mais do que o previsto. A ideia é uma malha viva de janelas: os horários seguintes se reorganizam, as pessoas envolvidas são avisadas, e doca parada e fila no pátio diminuem. O repositório de hoje é o esqueleto dessa plataforma. Já existem Identity com JWT, permissões por claim, confirmação de e-mail, ProblemDetails, EF Core 10 com SQLite, SignalR, consulta de CEP e mapa com geocodificação e rota. O cliente Angular 22 traz login, cadastro, dashboard, perfil, mapas, administração de usuários e páginas 403/404/500, em pt-BR, en-US e es-ES. O domínio de agendamento não está implementado, e o gráfico de ocupação das docas no dashboard usa dados ilustrativos.',
      'Dockweave is for distribution centers whose dock grid breaks when a truck is late, a door frees up early, or a load runs long. The idea is a living fabric of windows: the following appointments reorganize themselves, the people involved are notified, and idle docks and yard queues shrink. Today’s repository is that platform’s skeleton. Identity with JWT, claim-based permissions, e-mail confirmation, ProblemDetails, EF Core 10 with SQLite, SignalR, postal-code lookup, and a map with geocoding and routing are already there. The Angular 22 client has sign-in, sign-up, dashboard, profile, maps, user administration, and 403/404/500 pages, in pt-BR, en-US, and es-ES. The scheduling domain is not implemented, and the dock occupancy chart on the dashboard uses illustrative sample data.'
    ),
    problem: L(
      'Uma grade estática de docas não aguenta atraso. Uma porta fica ociosa enquanto a fila do pátio cresce, e ninguém é avisado a tempo de puxar o próximo caminhão.',
      'A static dock grid cannot absorb a delay. A door sits idle while the yard queue grows, and nobody is told in time to pull the next truck.'
    ),
    solution: L(
      'A plataforma foi começada pelo que todo fluxo de pátio vai precisar: quem entra, o que pode ver, onde o caminhão está e como avisar em tempo real. Geolocalização e rota ficam no servidor (Nominatim e OSRM, ou OpenRouteService quando há chave). O agendamento que reorganiza as janelas é o próximo domínio, em cima dessa base — ainda não está no código.',
      'The platform started with what every yard flow will need: who signs in, what they can see, where the truck is, and how to notify in real time. Geocoding and routing stay on the server (Nominatim and OSRM, or OpenRouteService when a key is set). The scheduling that reorganizes the windows is the next domain, on top of this base — it is not in the code yet.'
    ),
    technologies: [
      '.NET 10',
      'ASP.NET Core',
      'EF Core 10',
      'SQLite',
      'JWT',
      'SignalR',
      'Angular 22',
      'Tailwind CSS',
      'Chart.js'
    ],
    architecture: [
      L(
        'Clean Architecture no .NET 10: API → Application → Domain ← Infrastructure ← IoC',
        'Clean Architecture on .NET 10: API → Application → Domain ← Infrastructure ← IoC'
      ),
      L(
        'CQRS com dispatcher próprio e FluentValidation, sem MediatR',
        'CQRS with an in-house dispatcher and FluentValidation, no MediatR'
      ),
      L(
        'ASP.NET Identity, JWT e uma policy por permissão gravada como claim de papel',
        'ASP.NET Identity, JWT, and one policy per permission stored as a role claim'
      ),
      L(
        'SignalR em /hubs/notifications, com notificação de teste a partir do dashboard',
        'SignalR at /hubs/notifications, with a test notification sent from the dashboard'
      ),
      L(
        'Mapas como BFF: Nominatim e OSRM sem chave, OpenRouteService quando Routing:ApiKey existe',
        'Maps as a BFF: Nominatim and OSRM with no key, OpenRouteService when Routing:ApiKey is set'
      ),
      L(
        'Angular 22 standalone, signals, Tailwind CSS 4, ngx-translate e tema claro/escuro',
        'Standalone Angular 22, signals, Tailwind CSS 4, ngx-translate, and light/dark theme'
      ),
      L(
        'Testes de integração com WebApplicationFactory, SQLite temporário e provedores offline no ambiente Testing',
        'Integration tests with WebApplicationFactory, a temporary SQLite file, and offline providers in the Testing environment'
      )
    ],
    decisions: [
      {
        title: L(
          'Primeiro a plataforma, depois a grade',
          'Platform first, schedule second'
        ),
        description: L(
          'Conta, permissão, mapa e aviso em tempo real já servem para qualquer tela de pátio. O domínio que remarca janelas quando um caminhão atrasa ainda não foi escrito, e o gráfico de ocupação é amostra.',
          'Accounts, permissions, the map, and real-time notice already serve any yard screen. The domain that rebooks windows when a truck is late has not been written, and the occupancy chart is sample data.'
        )
      },
      {
        title: L(
          'Rota calculada no servidor',
          'Route calculated on the server'
        ),
        description: L(
          'O browser pede geocode e rota à API. Sem chave, o servidor usa Nominatim e OSRM com User-Agent e fallback; com chave, usa OpenRouteService. Em Testing, provedores offline, então o teste não sai da máquina.',
          'The browser asks the API for geocode and route. Without a key, the server uses Nominatim and OSRM with a User-Agent and a fallback; with a key, it uses OpenRouteService. In Testing, offline providers, so the test never leaves the machine.'
        )
      },
      {
        title: L(
          'Segredo gerado no primeiro run',
          'Secret generated on first run'
        ),
        description: L(
          'Em Development, o bootstrap grava Jwt:Secret e as senhas de seed nos user-secrets se ainda não existirem, e não sobrescreve valor válido. Fora de Development a API não sobe sem o segredo.',
          'In Development, bootstrap writes Jwt:Secret and the seed passwords into user-secrets when they are missing, and does not overwrite a valid value. Outside Development the API does not start without the secret.'
        )
      }
    ],
    status: L(
      'Esqueleto da plataforma — domínio de agendamento ainda não implementado',
      'Platform skeleton — scheduling domain not implemented yet'
    ),
    githubUrl: 'https://github.com/Pedrolustosa/Dockweave'
  }
];
