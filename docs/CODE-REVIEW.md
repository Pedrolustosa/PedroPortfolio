# Code Review — Comentários, POO, DDD, SOLID, Clean Code, Arquitetura e Nomenclatura

> **Data:** 2026-12-11 · **Branch:** `fix/project-review` (árvore de trabalho atual, incluindo alterações ainda não commitadas)
> **Stack:** frontend apenas: Angular 20.3 (standalone, zoneless, OnPush, SSG), TypeScript 5.9, Tailwind CSS 4. **Não há backend**: o conteúdo é estático, em `src/app/core/data/*.ts`.

## 1. Resumo executivo

**Nota geral: 5,8 / 10**

O código é pequeno (~2.300 linhas de TypeScript fora os dados), bem tipado e com arquitetura de frontend limpa. As dependências seguem só no sentido `features → shared/core`, e lint, testes e build passam.

A nota cai por três motivos:

- **A Regra 1 é obrigatória e não é cumprida:** há **52 comentários em 24 arquivos**, 40 deles em código TypeScript/CSS. Uma parte desses comentários foi escrita nas revisões anteriores desta mesma sessão.
- **Responsabilidades misturadas em três classes:** `App`, `LanguageService` e `Carousel`.
- **Lógica duplicada:** persistência de preferências e meta tags de SEO repetidas em mais de um lugar.

DDD não se aplica: não há domínio com regras, só conteúdo para exibir.

**Os 5 problemas mais importantes**

1. **Regra 1 violada:** 52 comentários, sendo 20 JSDoc/TSDoc, 18 de linha `//`, 4 de bloco em CSS/JSON e 10 `#` de configuração. Inventário completo na [seção 3](#3-regra-1--inventário-de-comentários).
2. **SEO espalhado em três lugares:** `App`, `LanguageService` e `ProjectCasePage` escrevem meta tags no `<head>` cada um do seu jeito, e a ordem de execução decide qual valor fica. → [A1](#a1)
3. **Persistência de preferência duplicada** em `ThemeService` e `LanguageService`, com `catch` que só não ficam vazios por causa de um comentário. → [A2](#a2)
4. **Inicialização por efeito colateral escondido:** `App` injeta dois services que nunca usa (`tsc --noUnusedLocals` acusa), só para que os construtores deles rodem. → [A3](#a3)
5. **`Carousel` com 307 linhas e quatro responsabilidades**, e um `Icon` que exige editar o template a cada ícone novo (OCP), com `name: string` sem tipo. → [M1](#m1), [M2](#m2)

---

## 2. Quadro de conformidade

| Regra                   |  Nota   | Status          | Resumo                                                                                                                                    |
| ----------------------- | :-----: | --------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| 1. Zero comentários     |  **0**  | ❌ Não conforme | 52 ocorrências em 24 arquivos                                                                                                             |
| 2. POO                  |  **7**  | 🟡 Parcial      | Bom encapsulamento (`protected`/`private readonly`, signals). Obsessão por primitivos em `category`, ícone e `LocalizedString \| string`. |
| 3. DDD                  | **N/A** | —               | Não há domínio nem backend. Aplicar DDD aqui seria "DDD cerimonial" (ver [seção 4.6](#46-ddd)).                                           |
| 4. SOLID                |  **6**  | 🟡 Parcial      | SRP quebrado em `App`, `LanguageService` e `Carousel`; OCP em `Icon`; acesso direto a `window`, `localStorage` e `Date`.                  |
| 5. Clean Code           |  **6**  | 🟡 Parcial      | Duplicação, números mágicos, efeito colateral escondido, código morto (2 ícones) e Prettier não aplicado (97 arquivos).                   |
| 6. Arquitetura de front |  **8**  | ✅ Conforme     | `core`/`shared`/`features`, lazy loading, sem features importando features, componentes só de apresentação.                               |
| 7. Nomenclatura         |  **7**  | 🟡 Parcial      | `L`, `t` e `pick` pouco descritivos, `shared/utils`, componentes com o mesmo nome de modelos, e `Project`/`ProjectCase` duplicados.       |

---

## 3. Regra 1 — Inventário de comentários

**Total: 52 ocorrências em 24 arquivos.**

- **Em código** (TypeScript, JavaScript e CSS): 40 ocorrências em 19 arquivos.
- **Em configuração** (`.gitignore`, `.editorconfig`, `.vscode/*.json`, `tsconfig.json`): 12 ocorrências em 6 arquivos.
- **Não encontrados:** `TODO`, `FIXME`, `HACK`, `XXX`, `#region`, `eslint-disable`, `@ts-ignore`, `@ts-expect-error`, código comentado e comentários HTML `<!-- -->`.

### 3.1 Código TypeScript / JavaScript / CSS

| arquivo:linha                                               | tipo          | trecho resumido                                         | ação recomendada                                                                                                                                          |
| ----------------------------------------------------------- | ------------- | ------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/app/app.routes.server.ts:5`                            | TSDoc         | "Every known page is prerendered…"                      | Remover. `RenderMode.Prerender` já diz isso.                                                                                                              |
| `src/app/app.ts:14`                                         | TSDoc         | "Must match `scroll-margin-top`…"                       | É uma regra escondida (acoplamento TS↔CSS). Mover o valor para um token único: ver [M4](#m4).                                                             |
| `src/app/app.ts:34`                                         | TSDoc         | "Ensures theme and locale are applied…"                 | Esconde uma inicialização por efeito colateral. Corrigir conforme [A3](#a3) e remover.                                                                    |
| `src/app/app.ts:58-61`                                      | TSDoc         | "`href=\"#section\"` resolves against `<base>`…"        | Extrair a lógica para `HashLinkNavigation` ([A1](#a1)), com nome que diga o que faz, e cobrir com o teste que já existe.                                  |
| `src/app/core/services/language.service.ts:38`              | `//`          | "Storage unavailable…: keep in-memory only."            | Extrair `PreferenceStorage` ([A2](#a2)). O nome do método passa a dizer a regra.                                                                          |
| `src/app/core/services/language.service.ts:74`              | `//`          | "Ignore storage errors and fall back…"                  | Idem [A2](#a2).                                                                                                                                           |
| `src/app/core/services/theme.service.ts:30`                 | `//`          | "Storage unavailable…"                                  | Idem [A2](#a2).                                                                                                                                           |
| `src/app/core/services/theme.service.ts:59`                 | `//`          | "Ignore storage errors…"                                | Idem [A2](#a2).                                                                                                                                           |
| `src/app/core/site.ts:1`                                    | TSDoc         | "Production origin used for canonical…"                 | Remover. Renomear para `SITE_ORIGIN` se quiser mais clareza.                                                                                              |
| `src/app/core/site.ts:4`                                    | TSDoc         | "Default document title…"                               | Remover. `SITE_TITLE` já é claro.                                                                                                                         |
| `src/app/core/site.ts:7`                                    | TSDoc         | "Page title for a single project case study."           | Remover. `projectPageTitle` já é claro.                                                                                                                   |
| `src/app/features/home/certifications/certifications.ts:16` | TSDoc         | "Matches `Certification.category`; `all` disables…"     | Esconde uma regra. Tipar a categoria ([M3](#m3)) e trocar a sentinela `'all'` por `null`.                                                                 |
| `src/app/features/home/experience/experience.ts:26`         | TSDoc (PT)    | "Ordem cronológica (mais antigo → atual)…"              | Renomear o campo para `chronologicalExperiences`, ou guardar os dados já em ordem cronológica.                                                            |
| `src/app/features/home/projects/projects.ts:13`             | TSDoc         | "Home page section listing…"                            | Remover. O seletor e a pasta já dizem isso.                                                                                                               |
| `src/app/features/projects/project-case/project-case.ts:14` | TSDoc         | "Standalone case-study page…"                           | Remover.                                                                                                                                                  |
| `src/app/features/projects/project-case/project-case.ts:37` | `//`          | "Unknown slug: send the visitor…"                       | Extrair `redirectToProjectsSection()` ou, melhor, um `CanMatchFn` na rota ([B1](#b1)).                                                                    |
| `src/app/features/projects/project-case/project-case.ts:45` | `//`          | "Per-project description… kept in sync…"                | Mover para o `SeoService` ([A1](#a1)): `seo.describePage(...)`.                                                                                           |
| `src/app/shared/components/back-to-top/back-to-top.ts:7`    | TSDoc         | "Scroll distance (px) after which…"                     | Renomear para `VISIBLE_AFTER_SCROLL_PX` e remover.                                                                                                        |
| `src/app/shared/components/back-to-top/back-to-top.ts:42`   | `//`          | "The button hides itself, so hand keyboard focus…"      | Extrair `returnFocusToPageStart()`.                                                                                                                       |
| `src/app/shared/components/carousel/carousel.spec.ts:24`    | TSDoc         | "Exposes the protected carousel API…"                   | Remover. `CarouselApi` já diz isso.                                                                                                                       |
| `src/app/shared/components/carousel/carousel.ts:44`         | TSDoc         | "horizontal \| vertical"                                | Remover. O tipo `input<'horizontal' \| 'vertical'>` já documenta.                                                                                         |
| `src/app/shared/components/carousel/carousel.ts:46-51`      | TSDoc (PT/EN) | "Autoplay direction. forward = next…"                   | Renomear os valores para `'next' \| 'previous'` e remover.                                                                                                |
| `src/app/shared/components/carousel/carousel.ts:52`         | TSDoc (PT)    | "Slides visíveis: mobile / tablet / desktop"            | Trocar a tupla por `{ mobile, tablet, desktop }` ([M5](#m5)).                                                                                             |
| `src/app/shared/components/carousel/carousel.ts:65`         | TSDoc         | "Paused while the pointer or keyboard focus…"           | Renomear para `isPausedByInteraction`.                                                                                                                    |
| `src/app/shared/components/carousel/carousel.ts:67`         | TSDoc         | "Stopped by the visitor through the pause button."      | Renomear para `isStoppedByUser`.                                                                                                                          |
| `src/app/shared/components/carousel/carousel.ts:79`         | TSDoc         | "Whether autoplay can run at all…"                      | Remover. `canAutoplay` já é claro.                                                                                                                        |
| `src/app/shared/components/carousel/carousel.ts:128`        | `//`          | "Off-screen slides leave the tab order…"                | Já extraído para `syncInertSlides()`. Renomear para `hideOffscreenSlidesFromAssistiveTech()` e remover.                                                   |
| `src/app/shared/components/carousel/carousel.ts:138`        | `//`          | "New content…: start again from the first slide."       | Extrair `restartFromFirstSlide()`.                                                                                                                        |
| `src/app/shared/components/navbar/navbar.ts:26`             | TSDoc         | "Id of the home page section…"                          | Renomear `id` para `sectionId`.                                                                                                                           |
| `src/app/shared/components/navbar/navbar.ts:31`             | TSDoc         | "Distance (px) from the top at which a section counts…" | Renomear para `ACTIVE_SECTION_THRESHOLD_PX` e ver [M4](#m4).                                                                                              |
| `src/app/shared/components/navbar/navbar.ts:84`             | `//`          | "Scroll fires many times per frame…"                    | Extrair um utilitário `throttleToAnimationFrame` (também usado em `back-to-top.ts`, ver [M6](#m6)).                                                       |
| `src/app/shared/components/navbar/navbar.ts:121`            | `//`          | "Wait for the home sections to render…"                 | Usar `afterNextRender` dentro da navegação, ou extrair `measureAfterRender()`.                                                                            |
| `src/app/shared/directives/scroll-reveal.directive.ts:17`   | `//`          | "Browser-only: prerendered HTML keeps content visible…" | Extrair `revealOnScrollInBrowser()`, ou deixar `afterNextRender` falar por si. A regra de SEO deve virar teste.                                           |
| `src/app/shared/utils/go-home.ts:3`                         | TSDoc         | "Brand/logo click: go back to the top…"                 | Renomear para `navigateToHomeTop` dentro de um service ([B3](#b3)).                                                                                       |
| `src/app/app.spec.ts:43-44`                                 | `//` ×2       | "Cancel at the document level after App has seen…"      | Extrair um helper `clickWithoutNativeNavigation(link)` no próprio spec.                                                                                   |
| `eslint.config.js:1`                                        | `//` diretiva | `// @ts-check`                                          | É uma diretiva do TypeScript para checar o arquivo. Converter para `eslint.config.mjs` com tipos (`tseslint.config`) ou aceitar como exceção documentada. |
| `src/styles.css:3`                                          | CSS `/* */`   | "Theme-aware colors…"                                   | Remover. O bloco `@theme inline` com `--color-muted` já se explica.                                                                                       |
| `src/styles.css:544`                                        | CSS `/* */`   | "Light theme remaps for Tailwind utility classes…"      | Remover, e resolver a causa com o tema por tokens (item E1 de `docs/REVISAO-FRONTEND.md`).                                                                |

**Por arquivo:** `carousel.ts` 8 · `navbar.ts` 4 · `language.service.ts` 2 · `theme.service.ts` 2 · `app.ts` 3 · `site.ts` 3 · `project-case.ts` 3 · `back-to-top.ts` 2 · `styles.css` 2 · `app.spec.ts` 2 · 1 cada em `app.routes.server.ts`, `certifications.ts`, `experience.ts`, `projects.ts`, `carousel.spec.ts`, `scroll-reveal.directive.ts`, `go-home.ts` e `eslint.config.js`.

### 3.2 Arquivos de configuração

| arquivo:linha                        | tipo    | trecho resumido                                           | ação recomendada                                                                                                   |
| ------------------------------------ | ------- | --------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `tsconfig.json:1`                    | `/* */` | "To learn more about Typescript configuration…"           | Remover (boilerplate do CLI).                                                                                      |
| `tsconfig.json:2`                    | `/* */` | "To learn more about Angular compiler options…"           | Remover.                                                                                                           |
| `.vscode/extensions.json:2`          | `//`    | "For more information, visit…"                            | Remover.                                                                                                           |
| `.vscode/launch.json:2`              | `//`    | "For more information, visit…"                            | Remover.                                                                                                           |
| `.vscode/tasks.json:2`               | `//`    | "For more information, visit…"                            | Remover.                                                                                                           |
| `.editorconfig:1`                    | `#`     | "Editor configuration, see https://editorconfig.org"      | Remover.                                                                                                           |
| `.gitignore:1, 3, 9, 14, 23, 31, 41` | `#` ×7  | Cabeçalhos "Compiled output", "Node", "IDEs and editors"… | Remover, ou manter como exceção: `.gitignore` não é código. **Decisão sua**: a regra fala em "arquivos de código". |

**Comandos usados na verificação:**

- **Scanner próprio** (`scan_comments.py`): percorre todo arquivo versionado ou não ignorado, exceto `node_modules/`, `dist/`, `.angular/`, `coverage/`, `public/`, `docs/` e o lockfile.
  - TS/JS/MJS/JSON: detecta `//` e `/* */` fora de strings e template literals.
  - CSS: `/* */`. HTML/XML: `<!-- -->`. YAML e dotfiles: `#`.
- **Grep de conferência:**
  ```bash
  grep -rnE "(^|[^:\"'])//|/\*" --include=*.ts --include=*.js --include=*.mjs --include=*.css src scripts eslint.config.js
  grep -rnE "TODO|FIXME|HACK|XXX|#region|eslint-disable|@ts-ignore|@ts-expect|noqa|pragma" src scripts eslint.config.js
  grep -rn "<!--" src
  ```
- **Falsos positivos descartados:** os globs `"**/*.ts"` e `"**/*.html"` em `eslint.config.js` e as URLs `https://` em strings.

---

## 4. Achados das demais regras

### Alto

#### <a id="a1"></a>[Alto] A1 — Gerenciamento do `<head>` espalhado em três classes (SOLID-S / Clean)

- **Onde:**
  - `src/app/app.ts:47-56`: `updateCanonicalUrl` escreve `link[rel=canonical]` e `og:url`.
  - `src/app/core/services/language.service.ts:50-61`: `apply` escreve `lang`, `description`, `og:description`, `twitter:description` e `og:locale`.
  - `src/app/features/projects/project-case/project-case.ts:45-67`: `effect` e `setTags` escrevem `description`, `og:title`, `og:description`, `twitter:*`, e restauram os valores no `onDestroy`.
- **Problema:**
  - Três classes mudam as mesmas tags. A página de case só funciona porque o `effect` roda **depois** do `apply` do `LanguageService`; trocar a ordem quebra o SEO sem nenhum erro.
  - `LanguageService` tem dois motivos para mudar (idioma e SEO), e `App` também (layout raiz e SEO).
- **Como corrigir:** um `SeoService` em `core/seo/` como dono único das meta tags. Cada página declara o que quer, e o serviço combina com o idioma.
  ```ts
  @Injectable({ providedIn: 'root' })
  export class SeoService {
    private readonly meta = inject(Meta);
    private readonly title = inject(Title);
    private readonly language = inject(LanguageService);
    private readonly page = signal<PageSeo>(DEFAULT_PAGE_SEO);

    constructor() {
      effect(() => this.render(this.page(), this.language.locale()));
    }

    describePage(page: PageSeo): void {
      this.page.set(page);
    }

    private render(page: PageSeo, locale: Locale): void {
      const description = pick(page.description, locale);
      this.title.setTitle(page.title);
      this.meta.updateTag({ name: 'description', content: description });
      this.meta.updateTag({ property: 'og:title', content: page.title });
      this.meta.updateTag({ property: 'og:description', content: description });
      this.meta.updateTag({ property: 'og:locale', content: OPEN_GRAPH_LOCALES[locale] });
    }
  }
  ```
  A URL canônica entra no mesmo serviço, chamado a partir de um `NavigationEnd`.
- **Esforço:** M.

#### <a id="a2"></a>[Alto] A2 — Persistência de preferência duplicada e `catch` vazios (Clean-DRY / SOLID-S / DIP)

- **Onde:**
  - `src/app/core/services/theme.service.ts:23-31` e `:47-65`;
  - `src/app/core/services/language.service.ts:31-39` e `:63-78`.
- **Problema:**
  - Os dois services repetem o mesmo algoritmo: ler do `localStorage`, validar contra uma lista, cair para um padrão do sistema e gravar ignorando erro.
  - Os quatro `catch` só têm um comentário dentro. Sem ele, viram `catch {}` vazio.
  - O `localStorage` é acessado diretamente, o que dificulta testar sem estado global.
- **Como corrigir:**
  ```ts
  @Injectable({ providedIn: 'root' })
  export class PreferenceStorage {
    private readonly storage = inject(BROWSER_STORAGE);

    read<T extends string>(key: string, allowed: readonly T[]): T | null {
      const stored = this.tryRead(key);
      return allowed.find((value) => value === stored) ?? null;
    }

    write(key: string, value: string): void {
      this.tryWrite(key, value);
    }

    private tryRead(key: string): string | null {
      try {
        return this.storage?.getItem(key) ?? null;
      } catch {
        return null;
      }
    }

    private tryWrite(key: string, value: string): boolean {
      try {
        this.storage?.setItem(key, value);
        return true;
      } catch {
        return false;
      }
    }
  }
  ```
  Antes:
  ```ts
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {}
  ```
  Depois:
  ```ts
  return this.preferences.read(STORAGE_KEY, THEME_MODES) ?? this.systemTheme();
  ```
  `BROWSER_STORAGE` é um `InjectionToken<Storage | null>` que devolve `null` no servidor, e `THEME_MODES` é um `as const` com os valores válidos.
- **Esforço:** P.

#### <a id="a3"></a>[Alto] A3 — Inicialização por injeção sem uso (Clean / SOLID-D)

- **Onde:** `src/app/app.ts:35-36`. O `tsc --noUnusedLocals` acusa `TS6133: 'themeService' is declared but its value is never read` (e o mesmo para `languageService`).
- **Problema:** o código depende de um efeito colateral escondido, os construtores dos services, e só um comentário explica isso. Quem apagar os "campos não usados" quebra tema e idioma sem nenhum erro.
- **Como corrigir:** tornar a inicialização explícita em `app.config.ts`:
  ```ts
  provideAppInitializer(() => {
    inject(ThemeService).applyStoredTheme();
    inject(LanguageService).applyStoredLocale();
  });
  ```
  Depois, remover os campos de `App` e a aplicação do construtor dos services.
- **Esforço:** P.

### Médio

#### <a id="m1"></a>[Médio] M1 — `Carousel` com quatro responsabilidades (SOLID-S / Clean)

- **Onde:** `src/app/shared/components/carousel/carousel.ts` (307 linhas):
  - layout, que mede e escreve 7 propriedades `style` em cada slide (`:212-259`, `:242-256`);
  - autoplay com timer e visibilidade (`:281-302`);
  - acessibilidade e `inert` (`:128`);
  - rótulos traduzidos (`:98-122`).
- **Problema:** cada mudança (novo breakpoint, outra política de autoplay, novo idioma) mexe na mesma classe. O `layout()` mistura cálculo e escrita no DOM, e o cálculo puro não pode ser testado isoladamente.
- **Como corrigir:**
  - extrair `calculateSlideSize(viewport, perView, gap): number` como função pura e testável;
  - extrair o autoplay para uma classe `AutoplayTimer` (com `start`, `stop` e `restart`) que recebe a função de passo;
  - aplicar o tamanho por CSS, com uma custom property `--slide-size` no host e `flex-basis: var(--slide-size)` em `.carousel-slide`, eliminando as 14 escritas de `style`.
- **Esforço:** M.

#### <a id="m2"></a>[Médio] M2 — `Icon`: 21 blocos `@if` e `name: string` (SOLID-O / POO-tipagem)

- **Onde:** `src/app/shared/icon/icon.ts:10` (`input.required<string>()`) e `src/app/shared/icon/icon.html` (21 blocos `@if (name() === '…')`).
- **Problema:** cada ícone novo exige editar o template (não é fechado para modificação). Um nome errado (`'githb'`) compila e não renderiza nada. `ContactLink.icon` já usa um tipo união, mas `Icon` aceita qualquer `string`.
- **Como corrigir:**
  ```ts
  export type IconName = 'github' | 'linkedin' | 'email' | 'download' | 'sun' | 'moon';
  readonly name = input.required<IconName>();
  ```
  e trocar os `@if` por um único `@switch (name())`, ou por um mapa `ICON_PATHS: Record<IconName, IconDefinition>` renderizado com um `@for`.
- **Esforço:** P.

#### <a id="m3"></a>[Médio] M3 — Obsessão por primitivos nos modelos (POO)

- **Onde:**
  - `src/app/core/models/certification.model.ts:5`: `category: string`, mais as strings repetidas em `certifications.ts:37-44` e a sentinela `ALL_CATEGORY = 'all'` (`:13`, `:47`, `:52`).
  - `certification.model.ts:3`, `contact.model.ts:3-5`: tipos `LocalizedString | string` obrigam o `LocalizePipe` a decidir por `typeof` em tempo de execução (`translate.pipe.ts:34`).
  - `project.model.ts` e `project-case.model.ts`: `slug: string`.
- **Problema:** uma categoria escrita errado no dado não aparece em nenhum filtro e o compilador não avisa. A sentinela `'all'` divide o mesmo espaço de valores das categorias reais.
- **Como corrigir:**
  ```ts
  export const CERTIFICATION_CATEGORIES = ['Microsoft', 'Cloud & Security', 'DevOps', 'Agile', 'Professional', 'Security & Compliance'] as const;
  export type CertificationCategory = (typeof CERTIFICATION_CATEGORIES)[number];

  export interface Certification {
    title: LocalizedString;
    category: CertificationCategory;
  }

  protected readonly selectedCategory = signal<CertificationCategory | null>(null);
  ```
  Para os textos que não mudam com o idioma, use `L('LinkedIn', 'LinkedIn')` ou um helper `sameInEveryLocale('LinkedIn')`, e tire o `| string`.
- **Esforço:** P.

#### <a id="m4"></a>[Médio] M4 — Números mágicos acoplados entre TS e CSS (Clean)

- **Onde:**
  - `src/app/app.ts:15` (`SECTION_SCROLL_OFFSET = 100`) ↔ `src/styles.css:167` (`scroll-margin-top: 100px`);
  - `src/app/shared/components/navbar/navbar.ts:32` (`NAVBAR_OFFSET = 140`);
  - `src/app/shared/components/carousel/carousel.ts:223-225` (`1024`, `768`, repetindo os breakpoints `lg`/`md` do Tailwind);
  - `theme.service.ts:43` (`'#070707'`/`'#fafaf7'`), repetidos em `src/index.html:37` e `public/manifest.json:8-9`.
- **Problema:** os valores precisam ser mudados juntos e nada garante isso. Hoje só um comentário (`app.ts:14`) lembra do acoplamento.
- **Como corrigir:** um módulo `core/layout.ts` com `HEADER_OFFSET_PX` e `BREAKPOINTS = { md: 768, lg: 1024 } as const`, e no CSS `scroll-margin-top: var(--header-offset)`, com a variável definida a partir da mesma fonte. A cor do tema vira `THEME_COLORS: Record<ThemeMode, string>`.
- **Esforço:** P.

#### <a id="m5"></a>[Médio] M5 — Tuplas e flags posicionais na API do carrossel (Clean / Nomes)

- **Onde:** `carousel.ts:52` (`perView = input<[number, number, number]>`), usado como `[perView]="[1, 2, 3]"` em 5 templates; e `carousel.ts:46-51` (`autoplayDirection: 'forward' | 'reverse'`).
- **Problema:** `[1, 2, 3]` não diz qual número é de qual tela, e por isso foi preciso o comentário.
- **Como corrigir:**
  ```ts
  readonly slidesPerView = input<SlidesPerView>({ mobile: 1, tablet: 2, desktop: 3 });
  ```
  ```html
  [slidesPerView]="{ mobile: 1, tablet: 2, desktop: 3 }"
  ```
- **Esforço:** P.

#### <a id="m6"></a>[Médio] M6 — Duplicações pequenas (Clean-DRY)

- **Onde:**
  - **Throttle por `requestAnimationFrame`** idêntico em `navbar.ts:82-93` e `back-to-top.ts:22-33`.
  - **`onBrandClick`** idêntico em `navbar.ts:77-81` e `footer.ts:21-24`.
  - **`Project` e `ProjectCase`** repetem `title`, `slug`, `category`, `technologies`, `githubUrl` e `demoUrl` (`project.model.ts` × `project-case.model.ts`). Os dados em `projects.data.ts` e `project-cases.data.ts` precisam ser mantidos em sincronia à mão, pelo `slug`.
- **Como corrigir:**
  - **Throttle:** `scrollPosition()`, um signal compartilhado em `core/` que já faz o throttle.
  - **Clique no logo:** uma diretiva `appHomeLink` (`host: { '(click)': 'navigateHome($event)' }`).
  - **Projetos:** `interface ProjectCase extends Project { … }` e `PROJECTS = PROJECT_CASES.map(toProjectCard)`, com uma única fonte de dados.
- **Esforço:** P / M (projetos).

#### <a id="m7"></a>[Médio] M7 — Nomes curtos e genéricos (Nomes)

- **Onde:**
  - `src/app/core/i18n/locale.ts:12`: `L(pt, en)`, usado 131 vezes;
  - `locale.ts:8`: `pick(value, locale)`;
  - `translate.pipe.ts`: pipe `t`, e `language.service.ts`: método `t()`;
  - `src/app/shared/utils/go-home.ts`: pasta `utils` e função `goHomeTop`.
- **Problema:** `L` e `pick` não revelam intenção (`pick` de quê?), e `utils` é um nome-gaveta.
- **Como corrigir:**
  - `L` → `localized`, `pick` → `resolveLocale`, método `t` → `translate`;
  - o pipe `t` pode ficar: é uma convenção conhecida de i18n, então é só Sugestão;
  - `goHomeTop` vira um método de um `HomeNavigation` service ([B3](#b3)).
- **Esforço:** M (troca mecânica em 131 pontos) / P (o resto).

#### <a id="m8"></a>[Médio] M8 — Formatação não aplicada

- **Onde:** `npx prettier --check .` acusa _"Code style issues found in 97 files"_. O Prettier está configurado em `package.json`, mas o código segue outro estilo, com atributos e classes quebrados linha a linha.
- **Como corrigir:** decidir entre adotar o Prettier (um commit só de formatação, depois `format:check` no CI) ou remover a configuração. As duas opções juntas não são consistentes.
- **Esforço:** P.

### Baixo

#### <a id="b1"></a>[Baixo] B1 — Redirecionamento dentro do construtor da página (Front / SOLID-S)

- **Onde:** `src/app/features/projects/project-case/project-case.ts:32-40`.
- **Problema:** o componente decide sobre a rota (slug inválido) e ainda é criado e renderizado vazio antes de navegar.
- **Como corrigir:** `canMatch: [projectExists]` na rota, com um `CanMatchFn` que devolve `router.createUrlTree(['/'], { fragment: 'projects' })`; e `withComponentInputBinding()` para receber o slug como `input`.
- **Esforço:** P.

#### [Baixo] B2 — Código morto: ícones `close` e `menu`

- **Onde:** `src/app/shared/icon/icon.html:187` e `:203`. Nenhum template usa esses ícones, porque a navbar desenha o próprio SVG (`navbar.html`).
- **Como corrigir:** remover os dois blocos, ou usar o `Icon` na navbar.
- **Esforço:** P.

#### <a id="b3"></a>[Baixo] B3 — `goHomeTop` usa `window` diretamente e recebe `Router` por parâmetro (SOLID-D)

- **Onde:** `src/app/shared/utils/go-home.ts:4-5`.
- **Como corrigir:** um `HomeNavigation` service com `inject(Router)` e `inject(ViewportScroller)` (`scrollToPosition([0, 0])`), sem `window`.
- **Esforço:** P.

#### [Baixo] B4 — Relógio do sistema lido no componente

- **Onde:** `src/app/shared/components/footer/footer.ts:17` (`new Date().getFullYear()`).
- **Problema:** não dá para testar o ano sem controlar o relógio, e no SSG o ano fica fixo na data do build até o cliente hidratar.
- **Como corrigir:** um `InjectionToken<() => Date>` chamado `CLOCK`, com `useValue: () => new Date()`.
- **Esforço:** P.

#### [Baixo] B5 — Componentes com o mesmo nome dos modelos (Nomes)

- **Onde:** a classe `Experience` (`features/home/experience/experience.ts:25`) e a interface `Experience` (`core/models/experience.model.ts`); o mesmo vale para `Education`. `Projects` e `Project` são quase iguais.
- **Problema:** importar os dois no mesmo arquivo exige alias, e uma busca por `Experience` mistura componente e modelo.
- **Como corrigir:** sufixo de papel nas seções (`ExperienceSection`, `EducationSection`, `ProjectsSection`), seguindo o padrão já usado em `ProjectCasePage`.
- **Esforço:** P.

#### [Baixo] B6 — Dados de conteúdo dentro de componentes (Front)

- **Onde:** `skills.ts:32+` (`skillGroups`), `journey.ts:24+` (`steps`) e `hero.ts:24-30` (`technologies`), enquanto o resto está em `core/data/`.
- **Como corrigir:** mover para `core/data/skills.data.ts` e `journey.data.ts`, e as interfaces (`SkillGroup`, `JourneyStep`) para `core/models`.
- **Esforço:** P.

### Sugestão

- **Sugestão — `toggleTheme`/`toggleLanguage` na navbar** (`navbar.ts:103-109`) só repassam a chamada para o service, que já está exposto ao template. Dá para chamar `themeService.toggle()` direto ou, ao contrário, esconder o service e expor só os métodos. Hoje há as duas coisas.
- **Sugestão — `translations.ts` com 228 linhas para todas as features.** Separar por feature (`home/hero.i18n.ts` e outros) combinando com `satisfies` mantém a tipagem e reduz conflitos de merge.
- **Sugestão — idioma do código:** está em inglês, mas há comentários em português (`experience.ts:26`, `carousel.ts:46-52`). Ao remover os comentários, isso se resolve.

### 4.6 DDD

**Não se aplica.** Não há backend, regras de negócio, invariantes nem persistência: o "domínio" é conteúdo estático para exibir. Entidades, Value Objects, Aggregates ou Repositories aqui seriam **DDD cerimonial**.

O que vale aproveitar é a **linguagem ubíqua**: "case study" aparece como `ProjectCase`, `PROJECT_CASES`, `ProjectCasePage`, `projects.viewCase` e `/projects/:slug`. É consistente, com a ressalva da duplicação `Project`/`ProjectCase` ([M6](#m6)).

---

## 5. Mapa de dependências

| De → Para                                            | Situação                                                                                                         |
| ---------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `features/*` → `core/*`, `shared/*`                  | ✅ Permitido, usa os aliases `@core`/`@shared`                                                                   |
| `shared/*` → `core/*`                                | ✅ Permitido (pipes e carrossel → `LanguageService`)                                                             |
| `core/*` → `shared/*` ou `features/*`                | ✅ Nenhuma ocorrência                                                                                            |
| `shared/*` → `features/*`                            | ✅ Nenhuma ocorrência                                                                                            |
| `features/home` → `features/projects` (e vice-versa) | ✅ Nenhuma ocorrência; a seção de projetos foi movida para `features/home/projects`                              |
| `app.routes.ts` → `core/data`                        | 🟡 Aceitável: o título da rota lê `PROJECT_CASES`. Com o `SeoService` ([A1](#a1)) isso pode ir para um resolver. |
| `core/services/language.service` → `<head>` (SEO)    | 🟡 Responsabilidade fora do contexto de idioma ([A1](#a1))                                                       |

**Nenhuma violação do sentido das dependências.**

---

## 6. Pontos fortes

- **Sem `any`, sem `@ts-ignore` e sem supressões de lint**, com `strict`, `strictTemplates` e `noUncheckedIndexedAccess` ativos.
- **Encapsulamento consistente:** estado em `signal` privado ou protegido, campos `readonly`, `protected` para o que o template usa e `private` para o resto.
- **Estado derivado sempre em `computed`** (`filteredCertifications`, `maxIndex`, `canAutoplay`), sem signals sincronizados à mão.
- **i18n tipado:** `TranslationKey = keyof typeof TRANSLATIONS` torna impossível usar uma chave inexistente.
- **Componentes de seção só de apresentação**, recebendo dados imutáveis de `core/data`.
- **Arquitetura de pastas e dependências limpa**, com rotas lazy e nenhuma feature acoplada a outra.
- **Testes com nomes de comportamento** (`'filters by category and announces the result'`, `'restores the stored theme and applies it to <html>'`) e foco no que o usuário vê.
- **Ferramentas:** lint sem erros, 16/16 testes passando e build sem warnings.

---

## 7. Plano de refatoração priorizado

| Ordem | O quê                                                                                             | Achados        |         Impacto          | Esforço |
| :---: | ------------------------------------------------------------------------------------------------- | -------------- | :----------------------: | :-----: |
|   1   | Remover os 40 comentários de código, aplicando os renames e extrações da tabela 3.1               | Regra 1        | Alto (regra obrigatória) |   P–M   |
|   2   | Remover código morto (ícones `close`/`menu`) e decidir sobre os comentários de configuração (3.2) | B2, Regra 1    |          Médio           |    P    |
|   3   | Inicialização explícita com `provideAppInitializer`                                               | A3             |           Alto           |    P    |
|   4   | `PreferenceStorage` + `BROWSER_STORAGE`                                                           | A2             |           Alto           |    P    |
|   5   | Nomes: `localized`/`resolveLocale`/`translate`, `*Section`, `HomeNavigation`, `slidesPerView`     | M5, M7, B3, B5 |          Médio           |    M    |
|   6   | Tipos fortes: `IconName`, `CertificationCategory`, fim do `LocalizedString \| string`             | M2, M3         |          Médio           |    P    |
|   7   | Constantes compartilhadas de layout, breakpoints e cores                                          | M4             |          Médio           |    P    |
|   8   | `SeoService` como dono único do `<head>`                                                          | A1             |           Alto           |    M    |
|   9   | Fonte única de dados de projetos (`ProjectCase extends Project`) e dados fora dos componentes     | M6, B6         |          Médio           |    M    |
|  10   | Quebrar o `Carousel` (cálculo puro + `AutoplayTimer` + tamanho por CSS)                           | M1             |          Médio           |    M    |
|  11   | Guard `canMatch` para slug, `CLOCK` injetável e Prettier (formatar ou remover)                    | B1, B4, M8     |          Baixo           |    P    |

---

## 8. Limitações

- **Ignorados:** `node_modules/`, `dist/`, `.angular/`, `coverage/` (código gerado ou dependência), `package-lock.json` (lockfile), `public/` (imagens, PDFs, `manifest.json`, `sitemap.xml` gerado, `robots.txt`) e `docs/` (Markdown não é código).
- **Arquivos de dados** (`src/app/core/data/*.ts`, ~800 linhas): verificados quanto a comentários e tipagem, mas o conteúdo textual não foi revisado.
- **Templates HTML e CSS:** verificados quanto a comentários (nenhum `<!-- -->`) e citados quando ligados a um achado. O estilo e o tema estão cobertos em `docs/REVISAO-FRONTEND.md` e não foram repetidos aqui.
- **Comandos de backend** (`dotnet build/test/format`, `ruff`, `pytest`): não se aplicam, porque não há backend.
- **Comandos executados:**
  - `npm run lint`: passou, sem problemas.
  - `npm run test:ci -- --code-coverage` (com `CHROME_BIN` apontando para o Edge): 16/16, com Statements 81,56%, Branches 59,8% e Lines 81,08%.
  - `npm run build`: sem warnings, 96,9 kB comprimidos no carregamento inicial, 2 rotas pré-renderizadas.
  - `npx prettier --check .`: 97 arquivos fora do padrão.
  - `tsc --noUnusedLocals`: 2 avisos ([A3](#a3)).
- **Revisões anteriores:** parte dos comentários listados foi escrita nas revisões anteriores desta mesma sessão. Eles foram listados como os demais.
