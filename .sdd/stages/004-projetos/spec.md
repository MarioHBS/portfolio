<!-- STAGE SPEC — produced by sdd-specify.
     MUST be self-contained: the executor implements from this file alone.
     Write the content in the project language (Settings > Language). -->

# Spec — Stage 004: projetos

- **Status:** locked
- **Locked-by-audit:** round 4 · 2026-11-26 · fixed 1/6 · dismissed 0
- **Created:** 2026-11-26
- **Origin:** escopo-original
- **Depends on:** 001-fundacao, 002-modelo-de-conteudo, 003-paginas-base · **Enables:** conteudo-destaques, curriculo-e-github, seo-a11y-desempenho
- **Supersedes (partially):** 003-paginas-base — o placeholder `src/app/[locale]/projetos/page.tsx` e a chave `Projects.status` são substituídos; o caso de URL externa de `tests/build/output.test.ts` passa a aceitar `href` para **qualquer** host `https:` (antes só GitHub e LinkedIn), mantendo a exigência de `rel="noopener noreferrer"` e a proibição de `src`, `action` e `url()` externos; a fixture ganha uma segunda captura e um diagrama em `exemplo-destaque` e um link de código em `exemplo-secundario`. O que permanece: `ProjectCard`, `ExternalLink`, `NavLinks`, `Footer`, o modo conservador e os builds de variante.
- **Supersedes (partially):** 002-modelo-de-conteudo — `checkContent` (`src/content/check.ts`) ganha regras sobre o **corpo** do estudo de caso (sem imagem no corpo, só os nós e elementos JSX permitidos, `import`/`export` recusados em qualquer profundidade, títulos só na raiz, atributos só com texto, **sem expressões `{…}`** — o que revoga a limitação aceita no §6 da 002 —, `Diagram` com `title`, só links de formato permitido e que apontem para um estudo de caso que existe); `schema.ts` ganha as constantes `MDX_COMPONENTS` e `SVG_ELEMENTS`, e `AREAS` e `PROJECT_TYPES` passam a morar em `src/content/taxonomy.ts` (sem `zod`), reexportadas por `schema.ts` sem mudar quem já as importa. O que permanece: o esquema do front matter, os 7 títulos `##`, os contratos de `loadProject`, `loadProjects`, `listProjectSlugs` e `loadSite`, e a D-003.
- **Touches:**
  - paths: `src/app/[locale]/projetos/**`, `src/components/{ProjectsExplorer,ProjectRow,ProjectLinks,ProjectGallery,Diagram,Mdx}/**`, `src/content/{check,schema,taxonomy,sections,links,period,href}.ts`, `messages/**`, `tests/**`, `docs/modelo-de-conteudo.md`, `README.md`, `.sdd/backlog.md`, `.sdd/decisions/ADR-002-*.md` (Amendment 4)
  - sequences: nenhuma
  - runtime: `e2e-server` (portas 3200, 3201 e 3202; os servidores e os três builds da 003 já existem)
  - stability-sensitive: yes (o e2e roda sobre os sites construídos)

---

## 1. Embedded context

> Tudo o que o executor precisa sem abrir outro arquivo.

**Relevant locked decisions:**

- **D-003 / ADR-002:** o conteúdo vive em `content/projects/<slug>/{pt-BR,en}.mdx` (um arquivo por projeto e por idioma) e adicionar um projeto **não** altera código. Esta etapa só **renderiza** o que o modelo já define; não muda o esquema do front matter.
- **D-001 / D-002 / ADR-006:** site estático (`output: "export"`, `trailingSlash: true`); rotas `/pt/...` e `/en/...` com os **mesmos caminhos**: `/[locale]/projetos/` (lista) e `/[locale]/projetos/<slug>/` (estudo de caso). `Link` e `usePathname` vêm de `@/i18n/navigation`; os locais são `pt` e `en` (o arquivo de pt é `pt-BR.mdx`, via `MESSAGES_FILE`).
- **D-004 / D-007 / ADR-005:** CSS Modules com os tokens de `src/styles/tokens.css`; nada de cor literal, `font-family` solto, `font-size` fora de `var(--text-*)` nem raio em `px` (o teste `css-tokens-only` falha). Direção C: sóbria, cantos de 12 px, botões em pílula.
- **D-011:** sem animação decorativa, sem script nem fonte de terceiros, sem cookie de rastreio.
- **D-012 / ADR-007 (modo conservador):** `loadProjects(locale)` já devolve a lista **sem** os projetos com `hideWhenConservative: true` quando `SITE_CONSERVATIVE_MODE=true`. **Páginas e listas descobrem os slugs só por `loadProjects`** (nunca por `listProjectSlugs` nem `loadProject`), senão uma página de projeto oculto sai no modo conservador.
- **constitution §2 e §8:** todo texto visível vem de `messages/` ou `content/` (`react/jsx-no-literals` em `src/**/*.tsx`); as duas línguas têm as mesmas chaves; WCAG 2.2 AA; layout a partir de 360 px; **ação externa só com autorização do dono** (esta etapa não faz nenhuma).
- **BRIEFING.md §4.2, §6 e §9:** RF-03 (lista com filtros por área e tipo **sem recarregar a página**), RF-04 (página de estudo de caso gerada de um arquivo de dados), RF-06 (capturas com texto alternativo e carregamento preguiçoso), estudo de caso com 7 seções fixas (contexto e problema; meu papel; decisões técnicas e o porquê; como foi testado; resultado e status; stack, links e capturas; o que faria diferente hoje), projetos secundários **só como linha de tabela, sem página própria**, diagramas em SVG inline, e links externos com `rel="noopener noreferrer"`.

**What already exists (verificado em disco em 2026-11-26):**

- 002: `src/content/{schema,frontmatter,load,shape,check,mode,highlights,email}.ts`. Tipo `Project = ProjectFrontmatter & { slug; locale; body }` com `title`, `summary`, `areas` (`backend-dados`, `web`, `mobile`, `dados-ia`), `type` (`produto`, `cliente`, `estudo`), `featured`, `order`, `period { start; end? }`, `stack: string[]`, `links { code?; demo?; store? }` (https), `screenshots[] { src; width; height; alt }` e `hideWhenConservative?`. `AREAS`, `PROJECT_TYPES` e `SECTION_COUNT = 7` exportados. `featured: true` = estudo de caso com **exatamente 7 `##`** na raiz do corpo, sem `#`, sem `import`/`export`, que compila com `@mdx-js/mdx`; `featured: false` = corpo **vazio** (linha de tabela). `checkContent({ contentDir, publicDir })` devolve a lista de problemas.
- 003: `src/components/{ProjectCard,ExternalLink,NavLinks,Footer,Header,EmailLink}/*`; `ProjectCard` (servidor, recebe um `Project`: capa em `next/image`, título `h3` que é o link para `/projetos/<slug>`, resumo, áreas e stack); `ExternalLink` (`target="_blank"`, `rel="noopener noreferrer"` e aviso "(abre em nova aba)", é o único modo de linkar para fora); `NavLinks` já marca "Projetos" como ativo em `/projetos/<slug>/`; `next.config.ts` com `images.unoptimized` e `distDir` opcional; `src/app/[locale]/projetos/page.tsx` (**placeholder**, com `Projects.title` e `Projects.status`); `messages/{pt-BR,en}.json` com `Areas.*`, `Common.external`, `Home.highlights.*` e `Projects.{title,status}`; a seção de destaques do Início e as evidências de Sobre já apontam para `/projetos/<slug>/`, rota que **só nasce nesta etapa**.
- 003, infraestrutura de teste: `scripts/build-variant.mjs` (`npm run build:variants` gera `out-fixture/` e `out-fixture-conservative/` com a fixture `tests/fixtures/content-valid/`, que tem `exemplo-destaque` (`order: 1`, `produto`, `[web, backend-dados]`, 1 captura, 7 seções), `exemplo-ia` (`order: 2`, `estudo`, `[dados-ia]`, `hideWhenConservative: true`, 1 captura) e `exemplo-secundario` (`order: 3`, `estudo`, `[mobile]`, `featured: false`, `links: {}`)); `playwright.config.ts` com 3 servidores (3200 `out/`, 3201 `out-fixture/`, 3202 `out-fixture-conservative/`); `tests/build/pages.test.ts`; `tests/e2e/{pages,layout,i18n,theme}.spec.ts` e `tests/e2e/variants/*.spec.ts`; `tests/unit/{content-*,messages-parity,css-tokens-only,tokens-contrast}.test.ts`.
- **O conteúdo real não tem projeto nenhum** (`content/projects/.gitkeep`): a lista real nasce vazia e a conteudo-destaques traz os projetos depois desta etapa.
- Dependências: `@mdx-js/mdx` 3.1.1 já está em `dependencies`. **Nenhuma dependência nova nesta etapa.** `npm run verify` é a única barreira real (o CI do GitHub está bloqueado na conta); Node 24 via `fnm`.

**Logical links:**

- Consumes from other stages: `loadProjects`, tipos e constantes da 002; `ProjectCard`, `ExternalLink`, `Link`, `NavLinks`, tokens e `.band` da 001 e 003; os builds de variante e a fixture.
- Delivers to future stages: as rotas `/[locale]/projetos/` e `/[locale]/projetos/<slug>/` (a 003 já aponta para elas); o renderizador do corpo MDX com o componente `Diagram` e as regras de conteúdo (§4.4) que a **conteudo-destaques** segue ao escrever os 5 estudos de caso; a tabela de projetos secundários e `ProjectLinks`, que a **curriculo-e-github** preenche com projetos reais; as páginas para a **seo-a11y-desempenho** (`<title>` já definido; metadados, `sitemap` e cabeçalhos são dela).

---

## 2. Stage goal

Construir a área **Projetos**: a lista `/[locale]/projetos/` com filtros por área e por tipo sem recarregar a página (estudos de caso em cartões e projetos secundários em tabela) e a página de estudo de caso `/[locale]/projetos/<slug>/`, gerada do arquivo de conteúdo com as 7 seções fixas, capturas com texto alternativo e carregamento preguiçoso e diagramas em SVG inline, tudo nos dois idiomas, nos dois modos (normal e conservador) e a partir de 360 px.

---

## 3. Scope

**Included:**

1. **Lista** `/[locale]/projetos/` (§4.5): estado vazio, filtros por área e tipo (cliente, sem recarregar), cartões dos estudos de caso (`ProjectCard`) e tabela dos secundários, contador de resultados, "limpar filtros".
2. **Estudo de caso** `/[locale]/projetos/[slug]/` (§4.6): cabeçalho (título, resumo, período, tipo, áreas, links), as 7 seções do corpo MDX, e na 6ª seção a stack e as capturas; `generateStaticParams` só com `loadProjects`.
3. **Renderização do MDX** (§4.4): divisão do corpo em introdução + 7 seções (`src/content/sections.ts`), `evaluate` de `@mdx-js/mdx`, componentes permitidos (`Diagram`, `a`, `pre`), regras de link.
4. **Regras de conteúdo no `checkContent`** (§4.4): sem imagem no corpo, só os elementos e atributos permitidos, sem expressões, `Diagram` com `title`, links só nos formatos permitidos.
5. **Componentes** `ProjectsExplorer` (cliente), `ProjectRow`, `ProjectLinks`, `ProjectGallery`, `Diagram`, `Mdx` (§4.3).
6. **Mensagens** novas em `messages/{pt-BR,en}.json` (§4.7) e remoção de `Projects.status`.
7. **Fixture** enriquecida e **testes** de unidade, de build e e2e (§4.9).
8. **Documentação** (`docs/modelo-de-conteudo.md`, `README.md`) e, no fechamento, o Amendment 4 do ADR-002 (§4.10).

**Frozen-scope gate:** once the spec is `locked`, implementation may not add work
outside this section. Anything new becomes a new stage, or a recorded amendment
with its own `Origin` — never a silent expansion.

**Explicitly out of scope (do not do in this stage):**

- Conteúdo real de projetos, capturas e diagramas reais (etapas conteudo-destaques e curriculo-e-github): esta etapa prova tudo sobre a **fixture**; a lista real fica no estado vazio.
- Filtro persistido na URL (`?area=`), busca por texto, ordenação pela interface, paginação, "anterior/próximo" entre estudos de caso, índice (sumário) da página, ampliação (lightbox) de captura.
- Metadados Open Graph, `canonical`, `hreflang`, `sitemap`, `robots` e cabeçalhos de segurança (etapa seo-a11y-desempenho); cada página só ganha `<title>`.
- Medição de Lighthouse: **nenhuma nesta etapa**. O piso do §2 (≥ 90) é medido na seo-a11y-desempenho, que já tem a tarefa no backlog (mesmo adiamento da 003).
- Auditoria WCAG 2.2 AA completa (seo-a11y-desempenho). Esta etapa cobre só os critérios de acessibilidade de E-011, E-012, E-015 e E-019 e não cria animação nem transição (nada a tratar em `prefers-reduced-motion`).
- Botão "Baixar currículo" (curriculo-e-github); tabelas GFM, imagens, `import` ou `export` no corpo MDX (proibidos, §4.4); script, fonte ou imagem de terceiros; ação externa de qualquer tipo.
- Mudar o esquema do front matter, a D-003, `src/app/not-found.tsx` ou `src/app/(root)/*`.

---

## 4. Technical detail (already decided)

> Premissas verificadas em 2026-11-26 num protótipo descartável (rota temporária dentro do repositório, apagada depois; `git status` voltou a mostrar só `AGENTS.md`), Node 24.22.1, Next 16.4.6, `@mdx-js/mdx` 3.1.1, `next-intl` 4.16.2:
>
> - **Divisão do corpo:** `createProcessor({ format: "mdx" }).parse(corpo)` dá nós com `position.start.offset`; cortar o corpo nesses deslocamentos dos `heading` de `depth: 2` da raiz dá a introdução e as 7 seções; o `##` dentro de bloco de código **não** divide. Cada pedaço passou por `evaluate(pedaco, { ...runtime, baseUrl: import.meta.url })` com `runtime` de `react/jsx-runtime`, num Server Component, e saiu como `<h2>` + parágrafos + `<pre><code>` dentro de um `<section>` do `next build` (`output: "export"`).
> - **Componentes do MDX:** `<C components={{ Diagram, a }} />` aplicou o componente `Diagram` (JSX no corpo) e o mapeamento de `a` (link do Markdown); `{1 + 1}` virou `2` (o `evaluate` aceita expressões; o `checkContent` passa a recusá-las, §4.4, regra 8).
> - **SVG inline:** um `<svg viewBox width height fill="none" stroke="currentColor" strokeWidth="2">` com `<rect fill="var(--accent)" />` dentro do `Diagram` saiu no HTML (com `stroke-width`) e, no Chromium, o `fill` calculado do `rect` foi `rgb(31, 58, 95)` = o `--accent` do tema (atributo de apresentação com `var()` funciona).
> - **Rota dinâmica:** `src/app/[locale]/<segmento>/[slug]/page.tsx` com `export const dynamicParams = false` e `generateStaticParams` devolvendo `{ locale, slug }` para cada idioma gerou `out/pt/.../<slug>/index.html` e `out/en/...` só para os slugs devolvidos (o projeto não-destaque não gerou página).
> - **Cliente recebendo nós do servidor:** um componente `"use client"` com `items: { slug; type; node: ReactNode }[]` (o `node` montado no servidor) foi para o HTML estático com todos os itens e, com `useSyncExternalStore(() => () => {}, () => true, () => false)`, o `<input type="radio">` saiu `disabled` no HTML (antes da hidratação).
> - **A pegadinha:** com `output: "export"`, `generateStaticParams` que devolve `[]` **quebra o build** ("returned an empty array … at least one route must be generated"). O conteúdo real **não tem projeto**, então o `npm run build` real quebraria. Contorno verificado: quando não há estudo de caso, devolver um parâmetro sentinela por idioma (`slug: "_vazio"`); a página chama `notFound()` e o export gera `out/<locale>/projetos/_vazio/index.html` com `<meta name="robots" content="noindex">` e conteúdo de 404, sem erro. `_vazio` não casa com `SLUG_PATTERN`, então nunca colide com um projeto real.
>
> **Não verificado (fica para o executor):** a interação dos filtros no navegador, a hidratação do `ProjectsExplorer` sem `pageerror`, a regra `react/jsx-no-literals` nos componentes novos, as regras novas do `checkContent` e o layout da tabela a 360 px. O e2e cobre as quatro primeiras e a revisão visual a última.

### 4.1 Rotas e arquivos

```text
src/app/[locale]/projetos/page.tsx            # lista (substitui o placeholder)
src/app/[locale]/projetos/page.module.css
src/app/[locale]/projetos/[slug]/page.tsx     # estudo de caso
src/app/[locale]/projetos/[slug]/page.module.css
src/components/ProjectsExplorer/ProjectsExplorer.tsx (+ .module.css)   # "use client"
src/components/ProjectsExplorer/filter.ts                              # funções puras
src/components/ProjectRow/ProjectRow.tsx (+ .module.css)               # <tr>, servidor
src/components/ProjectLinks/ProjectLinks.tsx (+ .module.css)           # servidor
src/components/ProjectGallery/ProjectGallery.tsx (+ .module.css)       # servidor
src/components/Diagram/Diagram.tsx (+ .module.css)                     # servidor
src/components/Mdx/MdxContent.tsx                                      # servidor: evaluate + componentes
src/components/Mdx/components.tsx (+ .module.css)                      # mapa de componentes (a, pre, Diagram)
src/content/sections.ts      # splitBody
src/content/links.ts         # projectLinks
src/content/period.ts        # describePeriod
src/content/href.ts          # classifyHref
src/content/taxonomy.ts      # AREAS, Area, PROJECT_TYPES, ProjectType (sem zod; o cliente importa daqui)
src/content/schema.ts, check.ts   # reexporta a taxonomia; MDX_COMPONENTS, SVG_ELEMENTS e as regras do corpo (§4.4)
tests/fixtures/content-valid/...  # §4.9
tests/unit/content-{sections,links,period,href}.test.ts, tests/unit/projects-filter.test.ts   # novos
tests/unit/content-{check,load,schema}.test.ts                                                   # ajustados
tests/build/projects.test.ts     # novo
tests/e2e/projects.spec.ts       # real (porta 3200)
tests/e2e/variants/{fixture,fixture-conservative}.spec.ts   # estendidos
```

Todos os componentes são Server Components, **exceto** `ProjectsExplorer` (`"use client"`; os outros "use client" são os já existentes). Texto visível sai de `messages/` ou do conteúdo; só tokens no CSS.

### 4.2 Versões e dependências

Nenhuma dependência nova. Usar `@mdx-js/mdx` (`evaluate`, `createProcessor`) e `react/jsx-runtime`. Se o TypeScript reclamar do tipo de `runtime` em `evaluate`, passar `{ Fragment, jsx, jsxs }` importados de `react/jsx-runtime` em vez de `* as runtime`. Não instalar `remark-gfm`, `next-mdx-remote`, `@next/mdx` nem plugin de `rehype`.

### 4.3 Componentes

- **`ProjectsExplorer`** (cliente). Props `{ cards: ExplorerItem[]; rows: ExplorerItem[] }`, com `type ExplorerItem = { id: string; areas: Area[]; type: ProjectType; node: ReactNode }`. Os `node` são montados no servidor (`<ProjectCard project />` para `cards`; `<ProjectRow project />` para `rows`). **Importa `AREAS`, `PROJECT_TYPES`, `Area` e `ProjectType` só de `@/content/taxonomy`** (nunca de `schema.ts`, que importa `zod` e o levaria ao JavaScript do cliente; hoje nenhum chunk de `out/_next/static` traz `zod`, verificado por `grep invalid_type`) e os demais tipos com `import type`. Usa `useTranslations("Projects")` e `useTranslations("Areas")`/`("Types")`. Mostra, nesta ordem:
  1. `fieldset` "Área" (legenda `Projects.filters.area`) com um `input type="radio" name="area"` por opção: `all` (`Projects.filters.allAreas`) e uma por **área que ocorre** nos itens, na ordem de `AREAS`; e `fieldset` "Tipo" (`Projects.filters.type`) igual, com `all` (`Projects.filters.allTypes`) e os tipos que ocorrem, na ordem de `PROJECT_TYPES`. Cada `label` tem altura mínima de 44 px. Estado inicial `{ area: "all", type: "all" }`. Os grupos só aparecem se houver pelo menos 1 item no total.
  2. `<p role="status">` com `Projects.count` (número de itens visíveis, cartões + linhas).
  3. Se nada passa no filtro, `Projects.noResults`. O botão `Projects.clear` (volta a `all`/`all`) aparece sempre que há filtro ativo; ao ativá-lo, o foco vai para o `<p role="status">` (com `tabIndex={-1}` e `ref`), para o teclado não perder a posição quando o botão some.
  4. Grupo de cartões: se houver cartão visível, `section` com `h2` `Projects.featured.title` e `<ul>` de `<li>` (cada `li` com o `node`); grupo de linhas: se houver linha visível, `section` com `h2` `Projects.others.title` (com `id`) e `<table aria-labelledby>` com `thead` (`Projects.table.project`, `Projects.table.period`, `Projects.table.links`, em `th scope="col"`) e `tbody` das linhas. Grupo sem item visível **não** aparece (nem o título).
  - **Antes da hidratação** os controles saem `disabled` (`useSyncExternalStore(() => () => {}, () => true, () => false)`, como no `EmailLink`), mas **todos os itens aparecem**; sem JavaScript a lista inteira fica legível e os controles ficam inertes.
  - Combinação de filtros é **E**: um item passa quando (`area === "all"` ou `areas` contém `area`) e (`type === "all"` ou `type === item.type`).
- **`filter.ts`** (puro, testado): `type Filter = { area: Area | "all"; type: ProjectType | "all" }`, `NO_FILTER`, `matchesFilter(item: { areas: readonly Area[]; type: ProjectType }, filter: Filter): boolean`, `isFiltering(filter): boolean` e `availableOptions(items): { areas: Area[]; types: ProjectType[] }` (só os que ocorrem, na ordem de `AREAS` e `PROJECT_TYPES`).
- **`ProjectRow`** (servidor): `<tr>` com `th scope="row"` (título em texto simples, sem link: o secundário não tem página; abaixo, `summary` e a stack separada por `", "`), `td` com o período (`describePeriod`, §4.4) e `td` com `ProjectLinks variant="inline"` ou, se não houver link, `Projects.table.noLinks`.
- **`ProjectLinks`** (servidor): `{ links: Project["links"]; variant: "buttons" | "inline" }`; renderiza `projectLinks(links)` como `ExternalLink` com os rótulos `Projects.links.code|demo|store`; `buttons` = pílulas (`--accent` / `--on-accent`), `inline` = links simples em lista; sem link, não renderiza nada.
- **`ProjectGallery`** (servidor): `{ screenshots: Project["screenshots"] }`; para cada captura, `<figure>` com `next/image` (`src`, `width`, `height`, `alt` da captura, `sizes="(min-width: 48rem) 44rem, 100vw"`, carregamento preguiçoso do `next/image`), `max-width: 100%` e `height: auto`, borda `--line` e `--radius`. Sem `figcaption` (o `alt` descreve). Não renderiza nada se a lista for vazia.
- **`Diagram`** (servidor): `{ title: string; caption?: string; children: ReactNode }`; `<figure>` com `<div role="img" aria-label={title}>` envolvendo o SVG filho (o `role` e o `aria-label` ficam no `div`, não no `svg`) e, se houver `caption`, `<figcaption>`. O SVG **encolhe** para caber (`max-width: 100%; height: auto`, com `viewBox`); o `Diagram` **não** rola (sem `overflow`), por isso não precisa de foco por teclado; quem desenha precisa fazer o texto do diagrama continuar legível a 360 px.
- **`Mdx`:** `MdxContent` (servidor) recebe `source: string` e faz `const { default: Content } = await evaluate(source, { ...runtime, baseUrl: import.meta.url })` e `<Content components={mdxComponents} />`. `components.tsx` exporta `mdxComponents = { Diagram, a, pre }`: `pre` com classe própria em `components.module.css` (`overflow-x: auto`, fundo `--surface`, borda `--line`, `--radius`) e **`tabIndex={0}`**, para o teclado conseguir rolar um bloco de código largo (WCAG 2.1.1; o axe acusa `scrollable-region-focusable` sem isso); `a` decide pelo `classifyHref(href)` (§4.4): `external` → `ExternalLink`; `internal` → `Link` de `@/i18n/navigation`; `invalid` → **lança erro** (o build falha, em vez de publicar um link estranho; é rede de segurança, o `checkContent` já recusa antes).

### 4.4 Corpo do estudo de caso: divisão, regras e período

**`src/content/sections.ts`:**

```ts
export function splitBody(body: string): { intro: string; sections: string[] };
// intro: o que vem antes do 1º `##` (trim); sections: um pedaço por `##` da raiz, cada um começando no
// seu `##` e indo até o próximo (trim). Lança Error se `sections.length !== SECTION_COUNT`.
```

Usa `createProcessor({ format: "mdx" }).parse(body)` e os `position.start.offset` dos `heading` de `depth: 2` filhos diretos da raiz (como em `check.ts`). `checkContent` já garante os 7 `##` antes do build; o erro de `splitBody` é a rede de segurança.

**`src/content/href.ts`:** `classifyHref(href: string): "external" | "internal" | "invalid"`: `external` = começa com `https://` e é uma URL válida; `internal` = exatamente `/projetos`, `/sobre`, `/contato` ou `/projetos/<slug>` (com `<slug>` casando `SLUG_PATTERN` e barra final opcional), sempre **sem** o prefixo de idioma (o `Link` de `@/i18n/navigation` o acrescenta); todo o resto é `invalid` (`http://`, `mailto:`, `javascript:`, `//host`, `/projects/x/captura.svg`, `/theme-init.js`, `#âncora`, caminho relativo, vazio). Não há link de âncora (`#x`): o corpo não tem como criar o alvo. Usado por `components.tsx` e por `check.ts`.

**`src/content/links.ts`:** `projectLinks(links: Project["links"]): { kind: "code" | "demo" | "store"; url: string }[]`, na ordem `code`, `demo`, `store`, só os que existem. **`src/content/period.ts`:** `describePeriod(period): { kind: "single" | "range" | "ongoing"; start: number; end?: number }` (`end` ausente → `ongoing`; `end === start` → `single`; senão `range`); a tela usa `Projects.period.<kind>` com `start` e `end`.

**`schema.ts`:** `export const MDX_COMPONENTS = ["Diagram"] as const;` (componentes permitidos no corpo) e `export const SVG_ELEMENTS = ["svg", "g", "path", "rect", "circle", "ellipse", "line", "polyline", "polygon", "text", "tspan", "defs", "marker", "linearGradient", "stop", "title", "desc"] as const;` (elementos de desenho, só dentro de um `Diagram`). JSX escrito à mão **não** passa por `mdxComponents` (um `<a>` literal sairia cru no HTML), por isso a lista é positiva.

**Regras novas em `checkBody` (`check.ts`), só para `featured: true`**, andando por toda a árvore mdast (`tree.children` recursivamente), cada uma com mensagem começando pelo arquivo (`label`):

1. nó `image` ou `imageReference`, ou elemento JSX `img` (`mdxJsxFlowElement`/`mdxJsxTextElement` de `name === "img"`): "imagem no corpo não é permitida; use `screenshots` no front matter" (a captura sem `alt`, tamanho e carregamento preguiçoso violaria o RF-06);
2. **lista positiva** de elementos JSX: só passam os de `MDX_COMPONENTS` e, **como descendentes de um `<Diagram>`**, os de `SVG_ELEMENTS` (comparação exata, com maiúsculas e minúsculas); o filho de elemento de um `<Diagram>` é um `svg`, e os demais de `SVG_ELEMENTS` só valem dentro de um `svg` (um `<title>` solto trocaria o título da página). Todo o resto é recusado, inclusive `a`, `h1`, `h2`, `image`, `video`, `use`, `script`, `iframe`, `style`, fragmento `<>`, nome com ponto ou dois-pontos e elemento SVG fora de um `Diagram`: "elemento `<nome>` não permitido no corpo" (`img` usa a mensagem da regra 1);
3. `<Diagram>` sem o atributo `title` com texto não vazio, ou `<Diagram>` cujo parágrafo tem **outro conteúdo** (texto ou marcação além de elementos JSX e espaço): "`<Diagram>` precisa de `title`" / "`<Diagram>` precisa ficar sozinho num bloco, com linha em branco antes e depois" (em linha, o React gera `<p><figure>` e acusa erro de hidratação). Um parágrafo formado **só** por JSX e espaço é aceito: é como o parser lê `<Diagram …><svg><text>A</text></svg></Diagram>` numa linha, e o `compile` o desembrulha, sem `<p>`. `<Diagram>` dentro de um `heading` também é recusado, com a mesma mensagem de bloco (publicaria `<h2><figure>`);
4. nó `definition`, `linkReference` ou `footnoteReference`/`footnoteDefinition`: "use link em linha `[texto](url)`" (cada seção é avaliada separadamente, então uma definição em outra seção viraria texto solto, sem erro);
5. nó `link` cujo `url` tenha `classifyHref(url) === "invalid"`: "link `<url>` fora dos formatos permitidos (`https://…`, `/projetos`, `/sobre`, `/contato` ou `/projetos/<slug>`)";
6. nó `link` interno `/projetos/<slug>` (depois de tirar a barra final) cujo slug **não existe** em `content/projects/`, **não é `featured`** (não tem página) ou tem `hideWhenConservative: true` enquanto o projeto de origem **não** tem (no modo conservador o link quebraria): "link para `/projetos/<slug>`: …" com o motivo. Exige uma segunda passada, depois de ler todos os projetos (pastas e arquivos válidos); `checkSite` já faz o mesmo para `evidence`.
7. atributos de elemento JSX: só valor de texto (`nome="valor"`) ou sem valor. São recusados o spread `{...x}`, o valor entre chaves, os nomes `href`, `xlinkHref`, `xlink:href`, `src`, `style` e `dangerouslySetInnerHTML`, todo nome começado por `on`, valor com `url(` que não seja `url(#…)` e valor com barra invertida (o escape de CSS esconderia um `url(`). Nomes e `url(` são comparados **sem diferenciar maiúsculas**: "atributo `<nome>` não permitido no corpo";
8. nó `mdxFlowExpression` ou `mdxTextExpression` (qualquer `{…}` no texto, inclusive comentário), porque uma expressão pode conter JSX que as regras 1, 2 e 7 não veem: "expressões `{…}` não são permitidas no corpo". Chaves dentro de código em linha ou em bloco continuam livres;
9. nó `mdxjsEsm` em **qualquer profundidade**, inclusive dentro de um `<Diagram>` (a checagem da 002 só olha a raiz, e um `export default` aninhado substituiria o corpo inteiro): a mensagem de `import`/`export` que já existe;
10. `heading` que não é filho direto da raiz (em citação, lista ou `<Diagram>`; sairia como `<h2>` a mais): "título só na raiz do corpo";
11. dentro de um `<Diagram>` só existem: elementos JSX; parágrafo formado só por elementos JSX em linha e texto em branco; e nó `text` filho de elemento JSX em linha (o rótulo) ou em branco. Qualquer outro nó é recusado (um rótulo em linha própria viraria `<text><p>…</p></text>`, que quebra o SVG): "no diagrama, escreva o texto numa linha: `<text>Rótulo</text>`";
12. fora de um `<Diagram>`, **lista positiva de nós** Markdown: `heading`, `paragraph`, `text`, `emphasis`, `strong`, `inlineCode`, `code`, `blockquote`, `list`, `listItem`, `link`, `break` e `thematicBreak`, além do próprio `<Diagram>`. Todo outro tipo é recusado: "`<tipo>` não é permitido no corpo" (quando uma regra acima já recusa o nó, vale a mensagem dela).

Os formatos aceitos para links no corpo: `https://…` (abre em nova aba) e os caminhos internos do `classifyHref`. `mailto:` não é permitido (o e-mail só aparece ofuscado em Contato).

### 4.5 Lista `/[locale]/projetos/`

`page.tsx` (servidor): `setRequestLocale(locale)`, `generateMetadata` com `title: Projects.title`, `const projects = await loadProjects(locale)`.

- `h1` = `Projects.title`.
- **Sem projeto nenhum:** `p` = `Projects.empty` e **nada mais** (nem `Projects.intro`, que fala de filtros, nem os controles). É o estado do conteúdo real hoje.
- **Com projeto:** `p` = `Projects.intro` abaixo do `h1`; `cards` = projetos com `featured` (cada um com `node = <ProjectCard project />`); `rows` = os demais (`node = <ProjectRow project />`); `<ProjectsExplorer cards rows />`. A ordem é a de `loadProjects` (`order`, depois slug).

`ProjectCard` e a seção "Ver todos" do Início não mudam.

### 4.6 Estudo de caso `/[locale]/projetos/[slug]/`

```ts
export const dynamicParams = false;
const EMPTY_SLUG = "_vazio";
export async function generateStaticParams() {
  // para cada idioma, loadProjects(locale) filtrado por featured => { locale, slug }
  // se a lista inteira ficar vazia, devolver um parâmetro sentinela por idioma: { locale, slug: EMPTY_SLUG }
}
```

A sentinela existe só porque o `output: "export"` **exige ao menos uma rota** (§4, premissas; confirmado no código do Next, `static-paths/app.js`); some sozinha quando houver um estudo de caso real. A página gerada em `_vazio` é um arquivo comum para o servidor (**status 200**, ao contrário de um slug inexistente, que dá 404), com `<meta name="robots" content="noindex">` e **sem** a lista nem os filtros. A página: `setRequestLocale(locale)`; `const project = (await loadProjects(locale)).find((p) => p.slug === slug && p.featured)`; sem `project` → `notFound()` (cobre a sentinela, o projeto não destaque e, no modo conservador, o oculto). `generateMetadata` devolve `{ title: project.title }` (e `{}` sem projeto).

Estrutura (`<article>`):

1. `Link` "voltar" para `/projetos` (`Project.back`).
2. `header`: `h1` = `title`; `p` = `summary`; `dl` com `Project.meta.period` (`describePeriod` → `Projects.period.<kind>`), `Project.meta.type` (`Types.<type>`) e `Project.meta.areas` (`Areas.<id>`, em lista); `ProjectLinks variant="buttons"` (os links de código, demonstração e loja ficam **aqui**, no alto, e não repetidos na seção 6).
3. `splitBody(project.body)`: se `intro` não for vazio, um bloco `MdxContent` antes das seções; depois, para `i` de 0 a 6, `<section>` com `MdxContent source={sections[i]}` (o `h2` vem do próprio Markdown).
4. **Depois do texto da 6ª seção (`i === 5`), dentro do mesmo `<section>`:** `h3` `Project.stack` com a stack como lista (mesma aparência das etiquetas do `ProjectCard`) e, se houver capturas, `h3` `Project.screenshots` seguido de `ProjectGallery`.

Estilo (`page.module.css`): o cabeçalho usa até `70rem` como o resto do site; a introdução e as 7 seções, **inclusive a galeria da 6ª**, ficam numa coluna de leitura de `max-width: 44rem` (o `sizes` da galeria supõe essa largura); `.section h2` com `--text-xl`, `.section h3` com `--text-lg`, espaçamento por `--space-*`, `.section p`, `.section ul`, `.section ol` e `.section pre` por seletores descendentes (os seletores têm sempre uma classe local; `css-tokens-only` vale).

### 4.7 Mensagens (`messages/pt-BR.json` e `en.json`, mesmas chaves)

Remover `Projects.status`. Acrescentar (pt-BR / en):

| Chave | pt-BR | en |
| --- | --- | --- |
| `Projects.intro` | Estudos de caso completos e projetos menores. Filtre por área e por tipo. | Full case studies and smaller projects. Filter by area and by type. |
| `Projects.empty` | Os estudos de caso estão sendo preparados. | The case studies are being prepared. |
| `Projects.filters.area` | Área | Area |
| `Projects.filters.type` | Tipo | Type |
| `Projects.filters.allAreas` | Todas as áreas | All areas |
| `Projects.filters.allTypes` | Todos os tipos | All types |
| `Projects.count` | `{count, plural, =0 {Nenhum projeto} one {# projeto} other {# projetos}}` | `{count, plural, =0 {No projects} one {# project} other {# projects}}` |
| `Projects.noResults` | Nenhum projeto com esses filtros. | No projects match these filters. |
| `Projects.clear` | Limpar filtros | Clear filters |
| `Projects.featured.title` | Estudos de caso | Case studies |
| `Projects.others.title` | Outros projetos | Other projects |
| `Projects.table.project` | Projeto | Project |
| `Projects.table.period` | Período | Period |
| `Projects.table.links` | Links | Links |
| `Projects.table.noLinks` | Sem link público | No public link |
| `Projects.period.single` | `{start}` | `{start}` |
| `Projects.period.range` | `{start}–{end}` | `{start}–{end}` |
| `Projects.period.ongoing` | `{start} – atual` | `{start} – present` |
| `Projects.links.code` | Código | Code |
| `Projects.links.demo` | Demonstração | Demo |
| `Projects.links.store` | Loja | Store |
| `Project.back` | ← Todos os projetos | ← All projects |
| `Project.meta.period` | Período | Period |
| `Project.meta.type` | Tipo | Type |
| `Project.meta.areas` | Áreas | Areas |
| `Project.stack` | Stack | Stack |
| `Project.screenshots` | Capturas de tela | Screenshots |
| `Types.produto` | Produto | Product |
| `Types.cliente` | Cliente | Client |
| `Types.estudo` | Estudo | Study |

`Projects.title` não muda. A pluralização de `Projects.count` é explícita (`=0`) porque em pt `one` cobre 0 e 1. Os `start` e `end` são passados como **número**; `{start}` simples não é formatado pelo ICU (verificar no e2e: "2024–2025", sem ponto de milhar).

### 4.8 Estilo

CSS Modules, só tokens (`--bg`, `--surface`, `--ink`, `--muted`, `--accent`, `--on-accent`, `--line`, `--space-*`, `--text-*`, `--radius`, `--radius-pill`, `--font-*`). Controles do filtro: `label` com `min-height: 2.75rem`, `accent-color: var(--accent)` nos `input`, foco visível herdado de `global.css`. Tabela: `width: 100%`, `border-collapse: collapse`, `th`/`td` com `padding: var(--space-3)`, borda inferior `--line`, `overflow-wrap: anywhere`, **sem `white-space: nowrap`** (a 360 px a página não rola na horizontal). Cartões em grade: 1 coluna no celular, 2 a partir de `48rem`, `gap: var(--space-4)`. Sem animação. **Só crie token novo se for indispensável** (entra nos três blocos de `tokens.css` e ganha o par em `tokens-contrast.test.ts`).

### 4.9 Fixture e testes

**Fixture (`tests/fixtures/content-valid/`):**

- `exemplo-destaque` (pt e en): acrescentar à seção "Meu papel" (ou "Meu papel" equivalente em en) um link do Markdown `[referência](https://example.org/referencia)` e um bloco `<Diagram title="Diagrama de exemplo" caption="Legenda de exemplo."><svg viewBox="0 0 120 40" width="120" height="40" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="50" height="30" fill="var(--accent)" /><text x="60" y="20" fill="currentColor" stroke="none">Exemplo</text></svg></Diagram>` (o `svg` **sem** `role`; o `Diagram` escrito sozinho num bloco, com linha em branco antes e depois; traduzir `title`, `caption` e o rótulo no `en.mdx`); na seção "Como foi testado", um bloco de código ` ```text ` com **uma linha de ~200 caracteres sem espaço** (para o `pre` estourar a 360 px); acrescentar uma **segunda captura** `{ src: /projects/exemplo-destaque/captura-2.svg, width: 1280, height: 720, alt: … }` nos dois idiomas, com o arquivo **`tests/fixtures/content-valid/public/projects/exemplo-destaque/captura-2.svg`** (as capturas da fixture ficam fora de `public/` do projeto; o `build-variant.mjs` as copia para a saída); uma introdução (`Texto antes da primeira seção.`) **antes** do primeiro `##`.
- `exemplo-ia` (pt e en): acrescentar ao corpo (por exemplo na seção "Meu papel") um link interno em linha `[o outro exemplo](/projetos/exemplo-destaque)` (origem oculta no modo conservador → destino visível, permitido pela regra 6); traduzir o texto do link no `en.mdx`.
- `exemplo-secundario` (pt e en): `links: { code: https://example.com/codigo-secundario }` (antes `{}`). O caso "linha sem link" (`Projects.table.noLinks`) fica coberto pela unidade (`projectLinks({}) → []`) e pela leitura do `ProjectRow`; não há segunda fixture secundária.
- Ajustar os testes da 002 que fixavam esses valores (ajustar, não apagar): `content-schema` ("aceita um projeto que não é destaque… e com links vazios" passa a montar o front matter com `links: {}` em vez de ler a fixture); **`content-load.test.ts` (o `body.startsWith("## Contexto e problema")` quebra com a introdução nova: passar a conferir o corpo sem a introdução ou o `splitBody`)**; e `content-load` e `content-check` onde mais tocarem em capturas, links ou no corpo dessas fixtures.

**Unidade (`npm test`):**

- `content-sections`: `splitBody` dá `intro` e 7 pedaços, cada um começando no seu `##`; um `##` dentro de bloco de código não divide; corpo com 6 ou 8 `##` lança; corpo sem introdução dá `intro === ""`.
- `content-href`: `classifyHref` para `https://a.b/c`, `/projetos`, `/sobre`, `/contato`, `/projetos/x` e `/projetos/x/` (permitidos: external ou internal conforme o caso) e, como `invalid`: `http://a.b`, `//a.b`, `/projects/x/captura.svg`, `/theme-init.js`, `/projetos/Nome_Ruim`, `#x`, `mailto:a@b.c`, `javascript:alert(1)`, `x/y` e `""`.
- `content-links` e `content-period`: `projectLinks` na ordem `code, demo, store` e só os presentes (`{}` → `[]`); `describePeriod` para `{start: 2024}` (ongoing), `{start: 2024, end: 2024}` (single) e `{start: 2024, end: 2025}` (range).
- `projects-filter`: `matchesFilter` com `all`/`all`, só área, só tipo, E das duas, projeto com 2 áreas; `isFiltering`; `availableOptions` na ordem de `AREAS` e `PROJECT_TYPES`, sem os que não ocorrem.
- `content-check` (casos novos, cada um sobre cópia temporária e acusando o arquivo certo): imagem Markdown no corpo, imagem por referência, `<img>` em JSX, `<Foo />`, `<script>`/`<iframe>` em JSX, `<a href="mailto:a@b.c">`, `<a href="/pt/projetos/exemplo-ia/">`, `<h2>`, `<image href="https://…">`, `<video src="https://…">`, fragmento `<>`, `<rect>` fora de um `Diagram`, atributo `style`, spread, valor entre chaves, `onClick`, `fill="url(https://…)"`, expressão `{<a />}` em bloco e `{1 + 1}` em linha, `## Título <Diagram title="D"><svg /></Diagram>`, `export default` e `import` dentro de um `<Diagram>`, `> ## x` e `- ## y`, `<rect>` e `<title>` filhos diretos do `Diagram`, rótulo de `<text>` em linha própria, `**x**` e lista dentro do `Diagram`, `xlink:href`, `fill="URL(https://…)"`, valor com barra invertida (e, como casos **aceitos**, um `Diagram` de várias linhas com `defs`, `marker`, `markerEnd="url(#seta)"` e `<text>A</text>`, e outro de uma linha só com `<text>`), `<Diagram>` sem `title` (e com `title=""`), `<Diagram>` com texto no mesmo parágrafo, definição de link e `linkReference`, link `http://`, `mailto:`, `#âncora`, relativo e `/projects/x/captura.svg`, link interno para slug inexistente, para projeto não destaque e (a partir de um projeto visível) para um projeto com `hideWhenConservative: true`; e a fixture (com o `Diagram`, o link `https://` e o link interno de `exemplo-ia`) e o `content/` real continuam dando `[]`.
- Taxonomia (casos novos em `content-schema.test.ts`): `schema.ts` reexporta `AREAS` e `PROJECT_TYPES` iguais aos de `taxonomy.ts`, e `taxonomy.ts` não importa `zod` (leitura do arquivo).
- Seguem verdes: `messages-parity` (chaves novas iguais), `css-tokens-only`, `tokens-contrast`, `content-mode`, `content-email`, `content-highlights`.

**Teste de build da 001/003 (`tests/build/output.test.ts`, caso "não carrega recurso de terceiros…"):** `src`, `action` e `url()` externos continuam **proibidos**; `href` externo vale em `<a>` com `rel="noopener noreferrer"` e `target="_blank"` e protocolo `https:` para **qualquer** host (a lista de hosts sai). O caso passa a varrer as **três** saídas (`out/`, `out-fixture/` e `out-fixture-conservative/`), porque só a fixture tem links do corpo para outros hosts (`https://example.org/...`); sem isso, afrouxar a regra não seria exercitado. Ajustar o título do caso.

**Build (`npm run test:build`, `tests/build/projects.test.ts`):**

Toda asserção de **texto visível** (presente ou ausente por não renderizar, como `Projects.empty`) é feita sobre o HTML **sem os blocos `<script>`**, porque as mensagens são serializadas neles e o texto apareceria mesmo sem renderizar. As asserções de que algo **não vaza** (modo conservador, e-mail) continuam sobre o arquivo inteiro.

- `out/` (conteúdo real, sem projeto): `pt/projetos/index.html` e `en/projetos/index.html` existem, trazem `Projects.empty` do idioma e **não** têm `type="radio"`; `out/pt/projetos/` e `out/en/projetos/` só têm, além de `index.html`/`index.txt` e das entradas `__next*` (arquivos **e** pastas, como `__next.$d$locale`), a pasta `_vazio` quando não houver projeto real (se existir, o `index.html` dela traz `<meta name="robots" content="noindex"` e **não** traz `type="radio"` nem a tabela); **os chunks `.js` de `out/_next/static/` (e os das duas variantes) não contêm `invalid_type`** (marca do `zod`; prova que o cliente não o importa, F-02 da auditoria). Estas asserções sobre o conteúdo vazio valem **enquanto o conteúdo real não tiver projeto**; a conteudo-destaques as reescreve (backlog).
- `out-fixture/`: existem `pt|en/projetos/exemplo-destaque/index.html` e `pt|en/projetos/exemplo-ia/index.html` e **não** existe `…/exemplo-secundario/` nem `…/_vazio/`; a página de `exemplo-destaque` (pt) tem o `<title>` "Projeto de Exemplo · Mário Santos", exatamente 1 `<h1`, exatamente 7 `<h2` dentro de `<article`, o `<div role="img" aria-label="Diagrama de exemplo">` que envolve o `<svg` do `Diagram` (e o `<figcaption>`), com `<text` contendo "Exemplo" e nenhum `<p` dentro do `<svg>`, o `<pre` com `tabindex="0"`, 2 `<img` de galeria com `alt` não vazio, `loading="lazy"`, `width="1280"` e `height="720"`, o link `https://example.org/referencia` com `rel="noopener noreferrer"` e `target="_blank"`, os links `https://example.com/codigo` e `https://example.com/demo`, e o texto da introdução antes do primeiro `<h2`; a de en tem o título em inglês; `pt/projetos/index.html` traz os títulos dos 2 cartões e da linha, com a tabela (`<table`), e o link de código da linha (`https://example.com/codigo-secundario`).
- `out-fixture-conservative/`: **não** existe `pt|en/projetos/exemplo-ia/`; `pt|en/projetos/exemplo-destaque/index.html` existe; nenhum `.html`, `.txt` ou `.js` da saída contém `exemplo-ia` nem "Projeto de Exemplo de IA" (a regra da 003 continua valendo, agora também sobre as páginas novas).

**e2e real (`tests/e2e/projects.spec.ts`, porta 3200):** `/pt/projetos/` e `/en/projetos/` mostram o `h1`, o texto de `Projects.empty` do idioma, **sem** `Projects.intro` e sem filtros, e o link "Projetos" do `Header` com `aria-current="page"`; `/pt/projetos/_vazio/` responde **200** (é um arquivo), tem `meta[name=robots][content=noindex]` e **não** tem `h1` "Projetos" nem controles de filtro (aceita-se que o conteúdo exato da página de erro é o que o Next gera; só essas três coisas são afirmadas); em 360 × 740, sem rolagem horizontal em `/pt/projetos/` e `/en/projetos/` (o `layout.spec.ts` da 001 já cobre `/pt/projetos/`).

**e2e da fixture (`variants/fixture.spec.ts`, porta 3201), novo bloco "Projetos":**

- Lista `/pt/projetos/`: `h1`, `Projects.intro`, 2 `article` (`exemplo-destaque` antes de `exemplo-ia`) sob o `h2` "Estudos de caso", 1 linha de tabela (`exemplo-secundario`) sob o `h2` "Outros projetos", `p[role=status]` com "3 projetos", controles **habilitados** depois de hidratar. Filtro de área "Mobile" → só a linha (status "1 projeto", o `h2` "Estudos de caso" some); área "Web" → só `exemplo-destaque` (status "1 projeto", o `h2` "Outros projetos" some); tipo "Produto" → só `exemplo-destaque`; tipo "Estudo" → `exemplo-ia` e a linha (status "2 projetos"); "Web" + "Estudo" → nenhum (`Projects.noResults` visível) e "Limpar filtros" restaura os 3; a URL e o `h1` não mudam e **não há recarga** (um marcador criado com `page.evaluate` em `window` continua lá depois de filtrar). A linha de `exemplo-secundario` (`period: { start: 2023 }`) mostra "2023 – atual"; o link "Código" da linha tem `href="https://example.com/codigo-secundario"`, `rel` e `target`. As opções de área são só as que ocorrem (Backend/dados, Web, Mobile, Dados/IA) e as de tipo `Produto` e `Estudo` (sem `Cliente`). Cada `label` de filtro tem altura ≥ 44 px (`boundingBox`). Depois de "Limpar filtros", o foco está no `p[role=status]`. Sem JavaScript (`javaScriptEnabled: false`) a página mostra os 3 itens e os controles estão `disabled`. A 360 × 740, sem rolagem horizontal da página na lista (a tabela é o ponto de risco). Acessibilidade na lista: os grupos respondem a `getByRole("group", { name: "Área" })` e `{ name: "Tipo" }`, a tabela a `getByRole("table", { name: "Outros projetos" })`; só pelo teclado, Tab chega ao rádio "Todas as áreas" e `ArrowDown` seleciona "Backend/dados", deixando só `exemplo-destaque` (status "1 projeto"). A lista e o estudo de caso rodam também em `/en/`, sem `pageerror` nem `console.error`: na lista, "3 projects", "Case studies", "Other projects", "2023 – present" e o link "Code"; no estudo de caso, "Product", "Screenshots", "← All projects" e o link "Code".
- Estudo de caso `/pt/projetos/exemplo-destaque/`: 1 `h1` "Projeto de Exemplo"; período "2024–2025", tipo "Produto", áreas "Web" e "Backend/dados"; botões "Código" e "Demonstração" com `href`, `rel="noopener noreferrer"` e `target="_blank"`; o `Header` com "Projetos" `aria-current="page"`; o link "← Todos os projetos" leva a `/pt/projetos/`; 7 `h2` dentro do `article` na ordem dos títulos recomendados; a introdução aparece antes do 1º `h2`; o link do corpo tem `rel`/`target`; o `Diagram` (`div[role=img][aria-label="Diagrama de exemplo"]`) contém o `svg`, e o `figcaption` aparece; o `fill` calculado do `rect` é igual ao valor de `--accent` do tema (claro e, com `colorScheme: "dark"`, escuro); o bloco de código largo: o `pre` tem `tabindex="0"`, a 360 × 740 seu `scrollWidth` > `clientWidth` (ele rola sozinho) e, depois de `focus()` e `ArrowRight`, o `scrollLeft` aumenta; na 6ª seção, depois do texto, aparecem o `h3` "Stack" com `TypeScript` e `PostgreSQL`, o `h3` "Capturas de tela" e, com `locator("img")` dentro da seção (e não `getByRole("img")`, que também contaria o `div role=img`), 2 `img` com `alt`, `loading="lazy"`, `width` e `height`; a rolagem da **página** a 360 × 740 não é horizontal; sem `pageerror` nem `console.error`.
- Navegação: no Início, clicar no título do cartão `exemplo-ia` chega a `/pt/projetos/exemplo-ia/`; em Sobre, o link de evidência de `exemplo-ia` também; em `/pt/projetos/exemplo-ia/`, o link interno do corpo tem `href="/pt/projetos/exemplo-destaque/"` e leva a ele (sem `target="_blank"`); a troca de idioma em `/pt/projetos/exemplo-destaque/` leva a `/en/projetos/exemplo-destaque/` (título em inglês); `/pt/projetos/exemplo-secundario/` devolve 404 (`response.status() === 404`), assim como `/pt/projetos/nao-existe/`.

**e2e da variante conservadora (`variants/fixture-conservative.spec.ts`, porta 3202):** `/pt/projetos/` tem 1 cartão e 1 linha e nenhuma menção a "Projeto de Exemplo de IA"; o filtro de área "Dados/IA" **não existe** (nenhum item visível tem a área); `/pt/projetos/exemplo-ia/` e `/en/projetos/exemplo-ia/` devolvem 404; `/pt/projetos/exemplo-destaque/` abre normal.

### 4.10 Documentação e ADR

- **`docs/modelo-de-conteudo.md`:** acrescentar (a) "Como o estudo de caso aparece": cabeçalho com período, tipo, áreas e links; as 7 seções do corpo; a stack e as capturas entram sozinhas no fim da 6ª seção (o texto dela **não** repete a stack nem os links); o projeto que não é destaque só aparece na tabela de "Outros projetos" (corrigir também a linha `false` da tabela de campos, hoje "só linha ou cartão na lista", `docs/modelo-de-conteudo.md:35`: `featured: false` = só linha de tabela, sem página; no bloco de pastas do início, linha 9, tirar "(ou só o cartão)", e na linha 13 trocar "capturas e diagramas" por "capturas", porque o diagrama vai inline no corpo); (b) "Diagramas (SVG inline)": usar `<Diagram title="…" caption="…">` em volta do `<svg>`; o `Diagram` vai **sozinho num bloco, com linha em branco antes e depois** (em linha, o React gera `<p><figure>` e dá erro de hidratação); atributos em camelCase (`viewBox`, `strokeWidth`, `className`), como em JSX, **sempre com texto entre aspas** (`strokeWidth="2"`, nunca entre chaves); use atributos de apresentação com `currentColor` ou `var(--accent)` e os demais tokens (`fill="var(--accent)"` funciona e acompanha o tema claro e o escuro); `style` não é permitido (a CSP da etapa seo-a11y-desempenho poderia barrá-lo); só os elementos de `SVG_ELEMENTS`, sempre dentro de um `<svg>` no `Diagram`; o texto do SVG fica numa linha (`<text x="1" y="2">Rótulo</text>`) e não há Markdown dentro do `Diagram`; o diagrama **encolhe** para caber na largura (use `viewBox`) e precisa continuar legível a 360 px; o `title` é o nome acessível, e o detalhe do diagrama deve estar também no texto; (c) "O que o corpo não pode ter": `import`/`export`, imagens (`![]()` e `<img>`; as imagens vão em `screenshots` no front matter), elementos JSX além de `Diagram` e do desenho SVG dentro dele (nem `<a>`, `<h2>`, `<video>` ou `<script>`), atributos `href`, `src`, `style` e `on*`, expressões `{…}`, títulos dentro de citação ou lista, tabelas GFM, definições de link (`[x]: url`) e links de referência (use `[texto](url)`); blocos de código largos rolam sozinhos e recebem foco por teclado; (d) "Links no corpo": `https://…` (abre em nova aba) ou os caminhos internos `/projetos`, `/sobre`, `/contato` e `/projetos/<slug>` (o slug precisa existir e ser destaque; não há âncora `#x`); (e) as chaves `Types.*` e `Projects.*` que a interface usa. Passa em `npm run lint:md`; exemplos de e-mail seguem `usuario@dominio`.
- **`README.md`:** uma linha apontando para a nova seção da documentação.
- **ADR-002:** no fechamento, **Amendment 4** (a D-003 não muda): a renderização do corpo (divisão em 7 pedaços, `evaluate`, componentes permitidos), as regras novas do `checkContent` (§4.4), a sentinela `_vazio` do export estático e a revisão do Amendment 2: `featured: false` passa de "só linha ou cartão" para **só linha de tabela**.
- **`.sdd/backlog.md`:** a seção `## projetos` já foi **removida** (consumida por esta spec) e a seção `## seo-a11y-desempenho` já ganhou a tarefa da página sentinela `/[locale]/projetos/_vazio/` (excluir do `sitemap.xml`). No fechamento, a seção `## conteudo-destaques` ganha: "reescrever as asserções de `tests/build/projects.test.ts` e `tests/e2e/projects.spec.ts` que supõem o conteúdo real sem projeto (estado vazio e pasta `_vazio`) e seguir `docs/modelo-de-conteudo.md` ao escrever `Diagram` e links".

### 4.11 Ação externa

Nenhuma. O executor não faz deploy, push nem muda Vercel (constitution §8).

---

## 5. Acceptance criteria

See evals.md.

---

## 6. Risks / watch points

- **`generateStaticParams` vazio quebra o export** (verificado). A sentinela `_vazio` resolve, mas deixa uma página de erro `noindex` em `out/<locale>/projetos/_vazio/` **enquanto não houver estudo de caso real**; a conteudo-destaques a faz sumir sozinha. A seo-a11y-desempenho exclui a página do `sitemap` (backlog). Se o dono não quiser nem essa página, a alternativa é só entregar a conteudo-destaques antes; não contornar com projeto falso em `content/`.
- **Os destaques reais só têm prova sobre a fixture.** O conteúdo real está vazio; a prova da lista, dos filtros e do estudo de caso vem dos builds de variante, como na 003. A conteudo-destaques precisa rodar `checkContent` sobre `content/` real (já roda em `npm test`).
- **Controles inertes sem JavaScript.** Antes da hidratação (e sem JavaScript) os filtros ficam `disabled` e a lista inteira aparece. Aceito: o RF-03 exige filtrar **sem recarregar**, o que é cliente por natureza; o conteúdo continua acessível.
- **MDX é código.** `evaluate` roda no build sobre conteúdo do próprio dono; `import`/`export` já eram proibidos na raiz e esta etapa os proíbe em qualquer profundidade, junto com imagem, nó, elemento ou atributo fora das listas, expressões `{…}` e link fora dos formatos (§4.4; as regras foram ensaiadas em memória sobre casos aceitos e recusados em 2026-11-26). As expressões e o HTML em JSX, aceitos na 002, deixam de passar no corpo dos estudos de caso. A garantia vale para o que o `checkContent` confere (`npm test`, parte do `verify`); o `next build` sozinho não a aplica.
- **SVG inline e acessibilidade.** O `role="img"` com `aria-label` torna o diagrama um bloco único para leitores de tela; o conteúdo detalhado do diagrama deve estar no texto da seção. Contraste das cores do diagrama é responsabilidade de quem desenha (usar tokens).
- **Seletores descendentes no CSS** (`.section p`): precisam conter uma classe local do módulo, ou o Next acusa "Selector is not pure". O teste `css-tokens-only` continua valendo.
- **A 6ª seção é "Stack, links e capturas".** Os links ficam no cabeçalho (primeira dobra) e a stack e as capturas no fim da seção; é uma decisão local desta spec para o visitante chegar ao código sem rolar. O título da seção continua livre.
- **`Projects.count` em pt.** `one` cobre 0 e 1 em pt; por isso o `=0` explícito. Conferir "Nenhum projeto", "1 projeto" e "3 projetos" no e2e.
- **Tabela a 360 px.** Três colunas com quebra de palavra devem caber; se o e2e acusar rolagem horizontal, reduzir o `padding` ou empilhar o link sob o período, sem `nowrap`.
- **Fixture da 002 muda** (segunda captura, `Diagram`, link em `exemplo-secundario`): qualquer teste da 002 esquecido falha no `npm test`; ajustar, não apagar.
- **Ideias deixadas de fora (não planejadas, sem etapa):** filtro persistido na URL, busca por texto, ordenação pela interface, "anterior/próximo" entre estudos de caso, sumário da página e ampliação de captura. Se o dono quiser alguma, vira etapa nova (provável pós-MVP, junto da vitrine-dinamica); não há linha de backlog para elas.
- **A hidratação com `ProjectCard` assíncrono é o ponto não medido.** O protótipo passou um nó simples (`<b>`) do servidor ao cliente; o `ProjectCard` real é um Server Component assíncrono com `next/image` e `getTranslations`. Deve funcionar (é o padrão de RSC), mas a tarefa 6 mede no `npm run dev` antes de seguir; se falhar, parar e relatar.
- **Três builds já levam ~86 s no `verify`.** Esta etapa acrescenta páginas, não builds; se ficar lento, reduzir o e2e, não os builds.

### To measure before implementing

| Measurement | Owner | When | Outcome |
| ------------- | ------- | ------ | --------- |
| Divisão do corpo por `position.start.offset` e `evaluate` por pedaço com `components` | executor da spec (protótipo) | feito em 2026-11-26 | OK: 7 `section` com `h2`, `Diagram`, `a` mapeado e `{1 + 1}` → `2`; o `##` em bloco de código não divide |
| `fill="var(--accent)"` num `<rect>` de SVG inline | executor da spec (Chromium via Playwright) | feito em 2026-11-26 | OK: `fill` calculado `rgb(31, 58, 95)` = `--accent` |
| Rota `[slug]` com `dynamicParams = false` no export; cliente com `node` vindo do servidor; `disabled` antes da hidratação | executor da spec (protótipo) | feito em 2026-11-26 | OK: só os slugs devolvidos geram página; HTML com todos os itens e `radio` `disabled` |
| `generateStaticParams` devolvendo `[]` no export | executor da spec (protótipo) | feito em 2026-11-26 | **Quebra o build**; sentinela `_vazio` com `notFound()` exporta `out/<locale>/.../_vazio/index.html` `noindex` sem erro |
| Hidratação do `ProjectsExplorer` com `ProjectCard` assíncrono como `node`, interação dos filtros, tabela a 360 px e `{start}` numérico sem separador de milhar | executor | tarefa 6 (dev) e tarefa 8 (e2e) | dev, 2026-11-27, Node 24.22.3, fixture: OK. Hidrata sem `pageerror` (só 404 das capturas da fixture, que o `dev` não serve); "Mobile" → "1 projeto", "Limpar filtros" → "3 projetos" com foco no `p[role=status]`; período "2024–2025"; lista a 360 px sem rolagem. O estudo de caso rolava 944 px pela galeria (trilha do grid na largura da imagem): corrigido com `minmax(0, 1fr)`, 0 px depois |
