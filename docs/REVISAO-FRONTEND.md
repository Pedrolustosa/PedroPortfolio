# Revisão de boas práticas — Frontend (pedro-portfolio)

> **Data:** 2026-12-11 · **Branch revisada:** `fix/project-review` (árvore de trabalho atual, com as correções da revisão anterior ainda não commitadas)
> **Escopo:** todo o `src/`, `public/`, `angular.json`, `tsconfig*.json`, `package.json`, testes e configuração do repositório.

## ⚠️ Premissa importante: o projeto está no Angular 20, não no 22

`ng version` mostra **Angular 20.3.36**, CLI 20.3.43, **TypeScript 5.9.3**, RxJS 7.8.2 e Node 24.15. A régua "Angular 22" do pedido foi aplicada assim:

- **Áreas 1 a 14:** o projeto foi avaliado contra as boas práticas e os defaults do **Angular 20**, a versão instalada. Por exemplo, OnPush não é default no 20 e Karma ainda é o runner gerado pelo CLI 20, então nada disso foi contado como "erro".
- **Área 15:** concentra o que muda ao ir para o 22 e o que já pode ser adotado no 20.
- **O que muda no Angular 22:** OnPush vira o default (o antigo default passa a se chamar `Eager`), Signal Forms ficam estáveis, Vitest vira o runner padrão, entram `@Service` e `injectAsync`, e o mínimo passa a ser TypeScript 6. Isso foi conferido em fontes secundárias (lista no fim do documento), não no changelog oficial. Confira as notas de release antes de agir.

---

## Status das correções (atualizado em 2026-12-11)

A **Fase 1** do plano de ação foi aplicada na branch `fix/project-review`. Depois dela: `npm run lint` passa, os testes passam (16/16) e o build pré-renderiza as 4 rotas sem warnings.

| Item                        | Status                                                                                                                                                                                                                                                                                     |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Q1: ESLint, Prettier e CI   | ✅ `angular-eslint` (com regras de acessibilidade e `prefer-on-push`), scripts `lint`, `test:ci`, `format` e `format:check`, e `.github/workflows/ci.yml`. **Pendente:** o Prettier ainda não está no CI, porque formatar o código atual alteraria 82 arquivos e merece um commit próprio. |
| A1: contraste               | ✅ As 31 ocorrências de `text-slate/zinc-500/600` viraram o token `text-muted` (`@theme inline` em `styles.css`).                                                                                                                                                                          |
| P1: OnPush                  | ✅ Todos os componentes, com a regra de lint impedindo regressão.                                                                                                                                                                                                                          |
| C1: remontagem do carrossel | ✅ Removido o `carouselKey`. O carrossel volta ao slide 1 e reaplica o `inert` quando o conteúdo muda.                                                                                                                                                                                     |
| A2 + I2: filtro e textos    | ✅ `aria-pressed`, grupo rotulado, `aria-live` com a contagem, categorias traduzidas, "Scroll" traduzido e alt redundante do QR removido. Testes em `certifications.spec.ts`.                                                                                                              |
| Q2: TypeScript              | ✅ `noUncheckedIndexedAccess` ativo e aliases `@core/*` e `@shared/*`, com 62 imports reescritos.                                                                                                                                                                                          |
| SEC1: headers               | ✅ Parcial: `vercel.json` com `nosniff`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` e uma CSP sem `script-src` (`frame-ancestors`, `base-uri`, `object-src`, `form-action`). **Pendente:** `script-src` com hashes dos scripts inline, a validar em um deploy de preview.  |

Os achados abaixo descrevem o estado **antes** dessas correções.

---

## 1. Resumo executivo

**Nota geral: 6,8 / 10**

É um site estático bem construído para o que é: um portfólio pré-renderizado, sem backend, sem formulários e sem autenticação. A base é moderna: tudo é standalone, `inject()`, control flow nativo, zoneless, signals, rotas lazy e SSG com hidratação. O TypeScript está em `strict` e o i18n é próprio, tipado e com PT/EN sincronizados.

As fraquezas estão na **camada de estilo**: o tema claro é feito sobrescrevendo classes do Tailwind com `!important`, e as paletas `slate`, `zinc` e `blue` se misturam e são remapeadas para outra cor. Também faltam **ferramentas de qualidade** (sem ESLint/Prettier executáveis e sem CI), a **cobertura de testes** é baixa (50% dos branches) e há **dívida de versão** (duas versões maiores atrás).

**Os 5 problemas mais importantes**

1. **Tema claro por sobrescrita de classes utilitárias com `!important`** (`src/styles.css:540-675`). É frágil: qualquer classe de cor nova quebra o tema sem aviso, e o template diz `blue` mas renderiza a cor `--green`. → [E1](#e1)
2. **Sem ESLint, Prettier executável nem CI.** `ng lint` falha por não haver builder, e não existe `.github/`. Nada impede regressões de entrar na `master`. → [Q1](#q1)
3. **Contraste abaixo do WCAG AA no tema escuro:** `text-slate-600` e `text-zinc-600` ficam em ~2,6:1 em 5 lugares, e `*-500` fica em ~4,2:1 em 26 ocorrências. → [A1](#a1)
4. **Cobertura de testes baixa e concentrada:** 13 testes, 75% das linhas, **50% dos branches**. Navbar, filtro de certificações, página de case e diretiva de scroll não têm testes. → [T1](#t1)
5. **Duas versões maiores atrás (20 → 22)**, e `npm audit` aponta 19 alertas no ferramental de dev (1 alto em `tar`, transitivo). O runtime de produção tem 0. → [D1](#d1)

---

## 2. Quadro de notas

| #   | Área                         |  Nota   | Justificativa curta                                                                                                                              |
| --- | ---------------------------- | :-----: | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1   | Arquitetura e organização    |  **8**  | `core`/`shared`/`features` claros, sem features importando features e sem barrels. Há dados espalhados entre `core/data` e componentes.          |
| 2   | Componentes e templates      |  **7**  | Arquivos separados, control flow e `track` em todos os `@for`. Há templates longos (até 493 linhas), um hack de remontagem e lógica no template. |
| 3   | Signals, estado e RxJS       |  **7**  | `signal`/`computed` bem usados e `effect` só para efeitos colaterais. Pipes impuros e decorators `@ViewChild`/`@ContentChildren` restantes.      |
| 4   | Formulários                  | **N/A** | O projeto não tem formulários.                                                                                                                   |
| 5   | HTTP, dados e erros          | **N/A** | Sem `HttpClient`; o conteúdo é estático. `provideBrowserGlobalErrorListeners()` está configurado.                                                |
| 6   | Roteamento                   |  **8**  | Lazy por rota, `title` por rota, curinga redireciona e slug inválido é tratado. Não há autenticação (não se aplica).                             |
| 7   | Estilo, UI e responsividade  |  **5**  | Tokens CSS existem, mas os templates não os usam. Há `!important` em massa, paletas misturadas e cores mágicas.                                  |
| 8   | Internacionalização          |  **7**  | Chaves tipadas, PT/EN completos e troca persistida sem recarregar. Restam alguns textos fixos, e o SSG sai só em PT.                             |
| 9   | Performance                  |  **7**  | ~100 kB comprimidos no carregamento inicial, prerender, hidratação e imagens WebP. Não usa `@defer`, `NgOptimizedImage` nem OnPush.              |
| 10  | Acessibilidade               |  **7**  | Skip link, landmarks, `aria-*`, foco devolvido, `inert` no carrossel e reduced-motion. Há falhas de contraste e o filtro não tem `aria-pressed`. |
| 11  | Segurança                    |  **8**  | Sem `innerHTML`, sem segredos e só preferências no `localStorage`. Faltam CSP e headers de segurança.                                            |
| 12  | Qualidade de código e TS     |  **6**  | `strict` e `strictTemplates` ativos, zero `any`. Sem lint, sem `noUncheckedIndexedAccess` e sem path aliases.                                    |
| 13  | Testes                       |  **5**  | 13/13 passam, mas com 50% de branches. Karma depende de Chrome instalado.                                                                        |
| 14  | Configuração, build e DevOps |  **5**  | Budgets ok e build limpo. Sem CI, versões maiores defasadas e `npm test` não roda sem `CHROME_BIN`.                                              |
| 15  | Prontidão para o Angular 22  |  **7**  | Já está zoneless, standalone, com `inject()` e control flow. Faltam OnPush, `viewChild()`/`contentChildren()` e Vitest.                          |

---

## 3. Achados detalhados

### Alto

#### <a id="e1"></a>[Alto] E1 — Tema claro implementado sobrescrevendo classes do Tailwind

- **Onde:**
  - `src/styles.css:540-675`: cerca de 20 blocos `[data-theme="light"] .text-slate-400 { … !important }`, `.bg-\[\#080b12\]`, `.text-blue-400` e outros, totalizando 24 `!important` (`src/styles.css:416, 541-674`).
  - Os templates usam **132** classes `zinc-*`, **40** `slate-*` e **43** `blue-*`. A cor `blue` é remapeada para `var(--green)` (`src/styles.css:628-675`).
- **Problema:**
  - O tema depende de uma lista manual de seletores. Qualquer classe nova (por exemplo `text-slate-450` ou `bg-zinc-900/40`) fica sem versão clara e quebra sem aviso.
  - O template mente: `text-blue-400` renderiza verde.
  - Os `!important` impedem sobrescritas legítimas.
- **Como corrigir:** registrar os tokens que já existem (`--surface`, `--text-muted`, `--green`, …) como cores do tema no Tailwind 4 e usá-los nos templates. Depois disso, remover as sobrescritas.
  ```css
  /* antes */
  [data-theme='light'] .text-slate-400 {
    color: var(--text-muted) !important;
  }
  /* depois — src/styles.css */
  @theme inline {
    --color-muted: var(--text-muted);
    --color-surface: var(--surface);
    --color-accent: var(--green);
  }
  ```
  ```html
  <!-- antes -->
  <p class="text-slate-400">…</p>
  <!-- depois -->
  <p class="text-muted">…</p>
  ```
  Para variações pontuais, use `@custom-variant dark (&:where([data-theme=dark], [data-theme=dark] *));` e a variante `dark:`.
- **Esforço:** G (atinge todos os templates; dá para migrar por seção).

#### <a id="q1"></a>[Alto] Q1 — Sem lint, formatação verificável nem CI

- **Onde:**
  - `ng lint` responde _"Cannot find 'lint' target… ng add angular-eslint"_.
  - Não há `eslint.config.*`, `.prettierrc` nem `.github/`.
  - O Prettier está configurado em `package.json:12-24`, mas não está instalado nem tem script.
- **Problema:** em um repositório com PRs (`#10`, `#11`, `#12`), nada verifica build, testes ou estilo antes do merge.
- **Como corrigir:**
  1. Rodar `ng add angular-eslint`.
  2. Rodar `npm i -D prettier` e criar os scripts `"lint": "ng lint"`, `"format:check": "prettier --check ."` e `"test:ci": "ng test --watch=false --browsers=ChromeHeadless"`.
  3. Criar `.github/workflows/ci.yml` com `npm ci` → `lint` → `format:check` → `test:ci` → `build`.
- **Esforço:** P.

#### <a id="a1"></a>[Alto] A1 — Contraste insuficiente no tema escuro

- **Onde:**
  - **~2,6:1** (texto pequeno): `text-zinc-600` em `certifications.html:149`, `:155` e `:173`; `text-slate-600` em `hero.html:351` e `projects.html:95`.
  - **~4,2:1:** 26 ocorrências de `text-slate-500`/`text-zinc-500` nos templates.
  - O fundo é `#070707` (`src/styles.css:7`). O tema escuro não remapeia essas classes, só o claro.
- **Problema:** o WCAG 2.x AA exige 4,5:1 para texto normal. Datas e IDs de credenciais nos cards de certificação ficam quase ilegíveis.
- **Como corrigir:** usar `--text-muted` (`#8f8b82`, 5,9:1 no escuro e 6,6:1 no claro) em todos os textos secundários. Isso sai junto com o E1.
- **Esforço:** P (pontual) / incluído no E1.

### Médio

#### <a id="t1"></a>[Médio] T1 — Cobertura baixa; componentes críticos sem teste

- **Onde:** os únicos specs são `app.spec.ts`, `language.service.spec.ts`, `theme.service.spec.ts`, `carousel.spec.ts` e `translate.pipe.spec.ts`. A cobertura do `ng test --code-coverage` foi: **Statements 75,25% · Branches 50% · Functions 68,68% · Lines 75,13%**.
- **Problema:** a lógica com mais ramificações não tem teste:
  - a seção ativa e o menu da navbar (`navbar.ts:110-144`);
  - o filtro de certificações (`certifications.ts:44-59`);
  - o redirecionamento de slug inválido e a troca de meta tags (`project-case.ts:32-58`);
  - `ScrollRevealDirective`;
  - `goHomeTop`.
- **Como corrigir:** testes de comportamento com `TestBed` e `RouterTestingHarness`. Exemplos: "slug inexistente navega para `/#projects`", "trocar idioma na página de case atualiza `meta[name=description]`" e "filtrar por Microsoft mostra só certificações Microsoft".
- **Esforço:** M.

#### [Médio] P1 — Nenhum componente usa OnPush

- **Onde:** nenhuma ocorrência de `ChangeDetectionStrategy` em `src/app` (são 20 componentes).
- **Problema:** em app zoneless a detecção já é por notificação, mas cada ciclo ainda percorre todos os componentes. Somado aos pipes impuros (S1), cada ciclo reavalia todas as traduções da página. No Angular 22 o default vira OnPush, e o `ng update` marca os componentes como `Eager`, o que perpetua o padrão antigo.
- **Como corrigir:** adicionar `changeDetection: ChangeDetectionStrategy.OnPush` em todos os componentes. Os estados já são signals, então o risco é baixo. Faça isso **antes** do upgrade, para o `ng update` não inserir `Eager`.
- **Esforço:** P.

#### [Médio] S1 — Pipes de tradução impuros

- **Onde:** `src/app/shared/pipes/translate.pipe.ts:9` e `:22` (`pure: false`). São mais de 100 usos nos templates.
- **Problema:** pipes impuros rodam em **todo** ciclo de detecção, para cada uso. Hoje funciona porque o pipe lê o signal `locale()`, mas é trabalho desnecessário e contraria a regra "pipes puros".
- **Como corrigir:** tornar o pipe puro e passar o idioma como argumento, ou expor traduções como `computed`:
  ```html
  <!-- antes -->
  {{ 'nav.home' | t }}
  <!-- depois -->
  {{ 'nav.home' | t: language.locale() }}
  <!-- pipe puro: muda só quando o locale muda -->
  ```
- **Esforço:** M (troca mecânica em todos os templates).

#### [Médio] C1 — Hack de remontagem do carrossel com `@for` sobre um array de um item

- **Onde:** `src/app/features/home/certifications/certifications.html:82` (`@for (_ of [carouselKey()]; track _)`) e `certifications.ts:41-42` e `:58`.
- **Problema:** usa o `track` para forçar a destruição e recriação do carrossel ao filtrar. Isso destrói o `ResizeObserver` e os timers e recria todos os cards. É um efeito colateral escondido, difícil de entender.
- **Como corrigir:** o `Carousel` já reage a `slides.changes` (`carousel.ts:147`). Basta voltar para o índice 0 quando a lista mudar e remover o `carouselKey`:
  ```ts
  // carousel.ts — dentro do subscribe de slides.changes
  this.activeIndex.set(0);
  ```
- **Esforço:** P.

#### [Médio] I1 — HTML pré-renderizado sempre em PT

- **Onde:**
  - `language.service.ts:69-71`: no servidor o idioma é sempre `'pt'`.
  - `index.html:40-68`: o script inline só ajusta `lang`, não o conteúdo.
- **Problema:** buscadores e prévias de link só veem PT, e quem usa o navegador em inglês vê a página trocar de idioma após a hidratação. Também não há `hreflang`.
- **Como corrigir:** rotas `/en/...` pré-renderizadas, com um parâmetro de rota definindo o idioma no servidor, mais `<link rel="alternate" hreflang>`. A alternativa é aceitar e documentar a limitação.
- **Esforço:** G.

#### [Médio] Q2 — `noUncheckedIndexedAccess` desligado e sem path aliases

- **Onde:**
  - `tsconfig.json:5-19`: estão ativos `strict`, `noImplicitOverride`, `noPropertyAccessFromIndexSignature`, `noImplicitReturns`, `strictTemplates` e outros, mas não `noUncheckedIndexedAccess`.
  - Os imports usam `../../../core/...`, como em `project-case.ts:5-11` e `certifications.ts:3-10`.
- **Como corrigir:** ativar `"noUncheckedIndexedAccess": true` (poucos acessos indexados no código, como `carousel.ts` com `perView()` desestruturado) e criar aliases `@core/*` e `@shared/*` em `compilerOptions.paths`.
- **Esforço:** P.

### Baixo

#### [Baixo] S2 — Decorators de query restantes

- **Onde:** `src/app/shared/components/carousel/carousel.ts:54` (`@ViewChild`), `:57` (`@ContentChildren`) e `:37` (`AfterContentInit`/`AfterViewInit`).
- **Como corrigir:** `viewChild.required<ElementRef>('viewport')` e `contentChildren(CarouselSlideDirective, { descendants: true })`. O `slides.changes` some, e um `effect`/`computed` sobre `this.slides()` assume o papel. Há um schematic: `ng g @angular/core:signal-queries-migration`.
- **Esforço:** P.

#### [Baixo] S3 — `subscribe` sem `takeUntilDestroyed` em componentes raiz

- **Onde:** `src/app/app.ts:46` e `src/app/shared/components/navbar/navbar.ts:112`.
- **Problema:** hoje não vaza, porque `App` e `Navbar` vivem a vida toda da aplicação, mas o padrão é frágil se o componente for reutilizado.
- **Como corrigir:** `.pipe(filter(...), takeUntilDestroyed())` no construtor.
- **Esforço:** P.

#### [Baixo] R1 — Página de case lê `snapshot` e não reage à troca de slug

- **Onde:** `src/app/features/projects/project-case/project-case.ts:32`.
- **Problema:** se um dia houver um link de um case para outro (`/projects/a` → `/projects/b`), o Router reaproveita o componente e a página continua mostrando o projeto antigo.
- **Como corrigir:** `provideRouter(routes, withComponentInputBinding())` em `app.config.ts:12`, mais `readonly slug = input.required<string>()` e `project = computed(() => PROJECT_CASES.find(...))`.
- **Esforço:** P.

#### [Baixo] I2 — Textos fixos e categorias sem tradução

- **Onde:**
  - `hero.html:353` (`Scroll`);
  - `projects.html:224` (`GitHub`, nome próprio, aceitável);
  - `footer.html:191` (alt do QR code);
  - `certifications.ts:29-37`: as categorias `'Cloud & Security'`, `'Professional'` e outras aparecem como texto de botão sem tradução.
- **Como corrigir:** chaves em `translations.ts`. Para as categorias, usar `{ id, label: L(...) }`.
- **Esforço:** P.

#### [Baixo] A2 — Filtro de certificações sem estado acessível

- **Onde:** `src/app/features/home/certifications/certifications.html:56-71`.
- **Problema:** o botão selecionado só muda de cor. Leitores de tela não sabem qual filtro está ativo, e o resultado do filtro não é anunciado.
- **Como corrigir:** `[attr.aria-pressed]="selectedCategory() === category"` nos botões e uma região `aria-live="polite"` com "N certificações". As classes condicionais (`[class.x]` × 8) também podem ir para um único `[class]` com objeto.
- **Esforço:** P.

#### [Baixo] P2 — Sem `@defer` nem hidratação incremental

- **Onde:** `src/app/features/home/home.html:1-17`: as 9 seções são carregadas e hidratadas juntas.
- **Como corrigir:** `provideClientHydration(withEventReplay(), withIncrementalHydration())` (`app.config.ts:11`) e `@defer (hydrate on viewport) { <app-certifications /> }` nas seções abaixo da dobra. O HTML continua pré-renderizado, o que preserva o SEO.
- **Esforço:** P.

#### [Baixo] P3 — `NgOptimizedImage` não usado

- **Onde:** os `<img>` em `hero.html:246`, `navbar.html:21`, `footer.html:22`, `footer.html:189` e `certifications.html:116`.
- **Problema:** as imagens já têm `width`/`height`, `loading="lazy"` e `fetchpriority` feitos à mão, então o ganho é pequeno. Mas o `NgOptimizedImage` avisa sobre LCP e dimensões em dev e gera `srcset` automaticamente.
- **Como corrigir:** `ngSrc` + `priority` no hero e `ngSrc` nos demais.
- **Esforço:** P.

#### [Baixo] C2 — Dados de conteúdo dentro de componentes

- **Onde:** `skills.ts:32+` (`skillGroups`), `journey.ts:24+` (`steps`), `hero.ts:24-30` e `certifications.ts:29-37`. O resto do conteúdo está em `src/app/core/data/*.ts`.
- **Como corrigir:** mover para `core/data/skills.data.ts` e `journey.data.ts`, com modelos em `core/models`, mantendo um único lugar para editar conteúdo.
- **Esforço:** P.

#### [Baixo] C3 — Templates longos e repetitivos

- **Onde:** `project-case.html` (493 linhas), `hero.html` (365) e `projects.html` (256). O padrão "eyebrow + h2" se repete em todas as seções, e os `class` ocupam de 5 a 10 linhas cada.
- **Como corrigir:** extrair um componente `app-section-header` (eyebrow, título e destaque) e classes de componente (`.eyebrow`, `.tech-chip`) em `styles.css` via `@utility`.
- **Esforço:** M.

#### [Baixo] E2 — `::ng-deep` no carrossel

- **Onde:** `src/app/shared/components/carousel/carousel.css:33`.
- **Como corrigir:** a classe `carousel-slide` é aplicada pela própria `CarouselSlideDirective`, então os estilos podem ir para um `@layer components` global ou para o `host` da diretiva com `[style]`. Justificável hoje, mas está marcado como deprecado.
- **Esforço:** P.

#### [Baixo] SEC1 — Sem CSP e headers de segurança

- **Onde:** não há `vercel.json`. O `index.html:40-68` tem um script inline, então uma CSP precisaria de hash ou nonce.
- **Problema:** para um site estático sem entrada de usuário o risco é baixo, mas `X-Content-Type-Options`, `Referrer-Policy`, `frame-ancestors` e uma CSP são baratos.
- **Como corrigir:** um `vercel.json` com `headers`, e a CSP com o hash `sha256-…` do script inline, mais `script-src 'self'` e os domínios da Vercel Analytics.
- **Esforço:** P.

#### [Baixo] Q3 — Pequenas inconsistências

- **Onde e o que fazer:**
  - `angular.json:88` tem um ID de analytics do CLI versionado. Não é segredo, mas é preferência pessoal; dá para remover com `ng analytics disable`.
  - `src/main.ts:11`: `console.error` no bootstrap é aceitável.
  - O `index.html` duplica as tags OG/Twitter que `LanguageService.apply` (`language.service.ts:50-57`) e `ProjectCasePage` reescrevem. Dá para centralizar num `SeoService`.
- **Esforço:** P.

### Sugestão

- **Sugestão — Barrels e smart/dumb:** o projeto não usa `index.ts`, o que está ok. Com a escala atual, não vale separar containers de componentes de apresentação.
- **Sugestão — `@angular/aria`:** só vale considerar após o upgrade para o 22. O único padrão complexo é o carrossel, e ele já tem rótulos, `inert` e botão de pausa feitos à mão.

---

## 4. Pontos fortes (manter)

- **Bootstrap moderno:** zoneless (`app.config.ts:10`), hidratação com replay de eventos (`:11`), `provideBrowserGlobalErrorListeners`, tudo standalone e 100% `inject()`, sem NgModules.
- **Control flow nativo em todo lugar.** Não há `*ngIf`, `*ngFor`, `ngClass` nem `ngStyle`, e todos os `@for` têm `track` estável. A única ressalva é o `credentialId || $index` em `certifications.html:92`, aceitável porque a lista é estática.
- **SSG correto:** `outputMode: "static"`, as 4 rotas são pré-renderizadas a partir de `PROJECT_CASES` (`app.routes.server.ts`), o sitemap é gerado no `prebuild` e há `title` e meta description por página.
- **Acesso a `window`/`document` protegido:** `isPlatformBrowser`, `afterNextRender` e `DOCUMENT` injetado. O build e o prerender rodam sem erros, e não houve erros de hidratação no navegador.
- **i18n próprio e tipado:** `TranslationKey = keyof typeof TRANSLATIONS` (`translations.ts`) impede chave inexistente em tempo de compilação. A troca de idioma é persistida e aplicada antes da primeira pintura (`index.html:40-68`).
- **Acessibilidade acima da média:**
  - skip link (`app.html:1`), `aria-current`, `aria-expanded` e `aria-controls` no menu;
  - foco devolvido ao voltar ao topo, `prefers-reduced-motion` respeitado (`styles.css:682+`, `carousel.ts`);
  - slides fora da tela com `inert` e botão de pausa da rotação.
- **Performance:** ~100 kB comprimidos no carregamento inicial (budget de 500 kB), chunk do case com 2 kB, imagens WebP com `srcset` e `fetchpriority`.
- **Segurança:** sem `innerHTML` nem `bypassSecurityTrust*`, links externos com `rel="noopener noreferrer"` e o `localStorage` guardando só tema e idioma.
- **TypeScript:** `strict`, `strictTemplates`, `typeCheckHostBindings` e zero `any` no código.

---

## 5. Plano de ação priorizado

**Fase 1: ganhos rápidos (≈ 1 dia)**

| Ordem | Item                                                                         | Esforço |
| :---: | ---------------------------------------------------------------------------- | :-----: |
|   1   | Q1: angular-eslint + Prettier + workflow de CI                               |    P    |
|   2   | A1: trocar `*-600`/`*-500` por `--text-muted` nos textos secundários         |    P    |
|   3   | P1: `OnPush` em todos os componentes (antes do upgrade)                      |    P    |
|   4   | C1: remover o hack `carouselKey`                                             |    P    |
|   5   | A2 + I2: `aria-pressed`/`aria-live` no filtro e traduzir os textos restantes |    P    |
|   6   | Q2: `noUncheckedIndexedAccess` + path aliases                                |    P    |
|   7   | SEC1: `vercel.json` com headers                                              |    P    |

**Fase 2: estrutura (≈ 2–4 dias)**

| Ordem | Item                                                                 | Esforço |
| :---: | -------------------------------------------------------------------- | :-----: |
|   8   | T1: testes de navbar, certificações, página de case e diretiva       |    M    |
|   9   | Upgrade 20 → 21 → 22 com `ng update` (passo a passo), incluindo TS 6 |    M    |
|  10   | Karma → Vitest                                                       |    M    |
|  11   | S1: pipes puros                                                      |    M    |
|  12   | P2: `@defer (hydrate on viewport)` nas seções abaixo da dobra        |    P    |

**Fase 3: maior esforço**

| Ordem | Item                                                                    | Esforço |
| :---: | ----------------------------------------------------------------------- | :-----: |
|  13   | E1: tema por tokens do Tailwind 4 (remover sobrescritas e `!important`) |    G    |
|  14   | C3: `app-section-header` e utilitários de componente                    |    M    |
|  15   | I1: rotas `/en` pré-renderizadas + `hreflang`                           |    G    |

---

## 6. Migração para o estilo Angular 22 (área 15)

| Padrão atual                          | Destino                                 | Onde                                      | Esforço | Schematic / ferramenta                                                                                                                |
| ------------------------------------- | --------------------------------------- | ----------------------------------------- | :-----: | ------------------------------------------------------------------------------------------------------------------------------------- |
| `@ViewChild` / `@ContentChildren`     | `viewChild()` / `contentChildren()`     | `carousel.ts:54, 57`                      |    P    | `ng g @angular/core:signal-queries-migration`                                                                                         |
| Default CD (sem OnPush)               | OnPush (default no 22)                  | 20 componentes                            |    P    | Manual. O `ng update` para o 22 insere `Eager`.                                                                                       |
| Karma + Jasmine                       | Vitest                                  | `angular.json` (`test`), `package.json`   |    M    | No CLI 21+: `ng g @angular/core:refactor-jasmine-vitest` e o builder `@angular/build:unit-test` (confira o nome na versão de destino) |
| `ActivatedRoute.snapshot`             | `withComponentInputBinding` + `input()` | `project-case.ts:32`                      |    P    | Manual                                                                                                                                |
| Pipes impuros                         | Pipes puros / `computed`                | `translate.pipe.ts:9, 22`                 |    M    | Manual                                                                                                                                |
| TypeScript 5.9                        | TypeScript 6 (exigido pelo 22)          | `package.json`                            |    P    | `ng update @angular/core@22 @angular/cli@22`                                                                                          |
| `@Injectable({ providedIn: 'root' })` | `@Service` (opcional no 22)             | `language.service.ts`, `theme.service.ts` |    P    | Manual. É opcional, avalie depois do upgrade.                                                                                         |

**Já está no padrão moderno:**

- control flow nativo, então `ng g @angular/core:control-flow` não é necessário;
- tudo standalone (`standalone-migration` não é necessário);
- `inject()` (`inject-migration` não é necessário);
- zoneless;
- `input()` no lugar de `@Input`, sem `@Output`;
- `[class]`/`[style]` no lugar de `ngClass`/`ngStyle`.

**Não se aplica:** Signal Forms (não há formulários), `httpResource` (não há HTTP) e `@angular/aria` (ver Sugestão).

**Caminho de upgrade:** rodar `ng update @angular/core@21 @angular/cli@21`, rodar os testes, depois `ng update @angular/core@22 @angular/cli@22`. Não pule versões maiores. O Node 24 instalado é compatível.

---

## 7. Resultado dos comandos

| Comando        | Resultado                                                                                                                                                                                                    |
| -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm ci`       | OK (avisos de install-scripts bloqueados: `@parcel/watcher`, `msgpackr-extract`)                                                                                                                             |
| `ng version`   | Angular 20.3.36 · CLI 20.3.43 · TypeScript 5.9.3 · RxJS 7.8.2 · Node 24.15.0                                                                                                                                 |
| `ng build`     | OK, sem warnings. **Initial: 376 kB bruto / 100,2 kB transfer.** Lazy: `home` 56,9 / 13,1 kB; `project-case` 6,5 / 2,0 kB. 4 rotas pré-renderizadas.                                                         |
| `ng lint`      | **Falha:** não há target `lint` (angular-eslint não instalado).                                                                                                                                              |
| `ng test`      | **Falha** sem navegador: _"Can not find the binary …chrome.exe"_. Com `CHROME_BIN` apontando para o Edge: **13/13 passando**. Cobertura: Statements 75,25% · Branches 50% · Functions 68,68% · Lines 75,13%. |
| `npm audit`    | **Produção: 0 vulnerabilidades.** Total com dev: 19 (18 moderadas, 1 alta em `tar`, transitivo do CLI). Correção real só com o upgrade de versão maior do CLI/build.                                         |
| `npm outdated` | Angular 20.3 → 22.3; TypeScript 5.9 → 7.0 (o Angular 22 exige o 6.x); Jasmine 5 → 7; `@types/jasmine` 5 → 7. Sem pacotes sem uso: as 15 dependências são usadas.                                             |

---

## 8. Limitações

- **Versão:** a régua do Angular 22 vem de fontes secundárias (blogs de release). Não consultei o changelog oficial em angular.dev para cada item. Confira os nomes exatos dos schematics e builders (Vitest, `@Service`, `injectAsync`) na versão de destino.
- **Contraste:** calculei só para os pares de cor principais (tokens e classes `*-500`/`*-600` sobre o fundo escuro, usando a paleta padrão do Tailwind 4). Não rodei uma ferramenta automatizada (axe/Lighthouse) em todas as telas e estados (hover, foco, tema claro).
- **Visual e responsividade:** não houve inspeção visual em dispositivos ou breakpoints; a análise foi das classes nos templates.
- **Leitores de tela:** sem teste real com NVDA ou VoiceOver.
- **Lighthouse/Web Vitals:** não medidos. Só os tamanhos de bundle do build.
- **Vercel:** a configuração do projeto na Vercel (headers, redirects, variáveis) não está no repositório e não foi revisada.
- **Árvore de trabalho:** a revisão reflete a branch `fix/project-review` com alterações ainda não commitadas da rodada anterior (hidratação, separação da página de case, acessibilidade do carrossel e outras). Se essas alterações forem descartadas, a seção "Pontos fortes" fica otimista em hidratação, SEO por projeto e `inert`.

---

### Fontes externas consultadas (Angular 22)

- [What's new in Angular 22.0? — Ninja Squad](https://blog.ninja-squad.com/2026/06/03/what-is-new-angular-22.0)
- [Angular v22 released — InfoQ](https://infoq.com/news/2026/08/angular-v22-released)
- [Angular 22: The Most Important New Features at a Glance — Angular Architects](https://www.angulararchitects.io/en/?p=33917)
- [Angular 22 key features and changes — angular.love](https://angular.love/angular-22-key-features-and-changes)
- [The New Standard: OnPush as the Default — JavaScript Conference](https://javascript-conference.com/blog/angular-22-new-features-onpush-resource-api/)
