<!-- STAGE SPEC — produced by sdd-specify.
     MUST be self-contained: the executor implements from this file alone.
     Write the content in the project language (Settings > Language). -->

# Spec — Stage 003: paginas-base

- **Status:** locked
- **Created:** 2026-11-26
- **Locked-by-audit:** round 4 · 2026-11-26 · fixed 2/4 · dismissed 0
- **Amendment 1:** 2026-11-26 · Origin: mudanca-do-cliente · o dono informou o LinkedIn e o e-mail públicos (Q-009 resolvida); ver "Emenda 1" no fim. Critérios afetados: E-006, E-008, E-011, E-012, E-021
- **Origin:** escopo-original
- **Depends on:** 001-fundacao, 002-modelo-de-conteudo · **Enables:** projetos, conteudo-destaques, curriculo-e-github, seo-a11y-desempenho
- **Supersedes (partially):** 002-modelo-de-conteudo — `src/content/` ganha, sem quebrar nada: a opção `conservative` dos carregadores, o campo opcional `hideWhenConservative` do projeto, a validação mais estrita de `contact.email`, a variável `SITE_CONTENT_DIR`, e a fixture ganha um projeto. O que permanece: o contrato de `loadProject`, `loadProjects`, `listProjectSlugs` e `loadSite`, o formato dos arquivos e a D-003. Os testes da 002 que contam projetos são ajustados.
- **Supersedes (partially):** 001-fundacao — o caso de URL externa de `tests/build/output.test.ts` passa a permitir `href` externo só com `rel="noopener noreferrer"` e host `github.com`, `linkedin.com` ou `www.linkedin.com`; `playwright.config.ts` (de 1 para 3 servidores), o script `verify`, o `ci.yml` e o `next.config.ts` ganham os builds de variante, `images.unoptimized` e `distDir` opcional; os placeholders `Home.title`, `Home.role` e `Home.status`, o `Header` e a página Início são substituídos. O que permanece: `src`, `action` e `url()` externos proibidos, o 404, a raiz `/`, o tema, o i18n e os demais testes da 001.
- **Touches:**
  - paths: `src/app/[locale]/**` (exceto `projetos/`), `src/components/**`, `src/content/**`, `src/styles/**` (só se precisar de token novo), `messages/**`, `content/site/**`, `tests/**`, `scripts/**`, `next.config.ts`, `playwright.config.ts`, `package.json`, `.github/workflows/ci.yml`, `.gitignore`, `eslint.config.mjs`, `tsconfig.json`, `docs/modelo-de-conteudo.md`, `README.md`, `.env.example`, `.sdd/decisions/ADR-002-*.md` (Amendment 3) e `.sdd/decisions/ADR-007-*.md` (status e `implemented_in`); gerados e ignorados pelo git: `out-fixture/**`, `out-fixture-conservative/**`
  - sequences: nenhuma
  - runtime: `e2e-server` (portas 3200, 3201 e 3202); os dois builds de variante escrevem em `out-fixture/` e `out-fixture-conservative/`
  - stability-sensitive: yes (o e2e roda sobre os sites construídos)

---

## 1. Embedded context

> Tudo o que o executor precisa sem abrir outro arquivo.

**Relevant locked decisions:**

- **D-012 / ADR-007 (nova):** o site **não** é conservador por padrão (a página Sobre traz a frase sobre IA e o `sddkit` aparece em destaque). A variável de ambiente `SITE_CONSERVATIVE_MODE`, definida na Vercel e lida **no build**, liga o modo conservador quando vale `true`: o site omite a frase sobre IA e o destaque do `sddkit`. Mudar o valor exige novo build (redeploy). Sem `NEXT_PUBLIC_`. O ADR deixa o **mecanismo** para esta etapa (§4.3). O dono tem `.env.local` com `SITE_CONSERVATIVE_MODE=false` (ignorado pelo git) e o repositório tem `.env.example`.
- **D-001 / D-002 / ADR-006:** site estático (`output: "export"`, `trailingSlash: true`), rotas `/pt/...` e `/en/...` com os **mesmos caminhos** nos dois idiomas, raiz `/` só redireciona. Os caminhos desta etapa são `/[locale]/` (Início), `/[locale]/sobre/` e `/[locale]/contato/`; `/[locale]/projetos/` continua o placeholder da 001.
- **D-003 / ADR-002:** o conteúdo vive em `content/`; os textos do Início, de Sobre e de Contato vêm de `content/site/{pt-BR,en}.json` (esquema da 002, §4.7 da spec da 002).
- **D-004:** CSS Modules com os tokens de `src/styles/tokens.css`; nada de cor literal, `font-family` solto, `font-size` fora de `var(--text-*)` nem raio em `px` (o teste `css-tokens-only` falha).
- **D-006 / D-007 / ADR-005:** direção C (faixa azul cheia no topo do Início com o posicionamento e a **Ficha resumida** ao lado: Foco, Stack, Mobile, Método, Local, Vaga; resto neutro; botões em pílula; cantos de 12 px; Space Grotesk nos títulos e Inter no texto); contraste AA nos dois temas.
- **D-008:** contato só por `mailto:` com e-mail ofuscado contra coleta automática, mais GitHub e LinkedIn; sem formulário.
- **D-011:** MVP sóbrio: sem carrossel, sem animação decorativa, sem script nem fonte de terceiros, sem cookie de rastreio.
- **constitution §2 e §8:** todo texto visível vem de `messages/` ou `content/` (a regra `react/jsx-no-literals` vale em `src/**/*.tsx`); as duas línguas têm as mesmas chaves; WCAG 2.2 AA; layout a partir de 360 px; **ação externa só com autorização do dono** (esta etapa não faz nenhuma: definir a variável na Vercel é do dono).
- **BRIEFING.md §4.1, §4.3, §4.4 e §9:** Início (nome, título, posicionamento de 1 a 2 linhas, 3 projetos de destaque, botões, disponibilidade), Sobre (resumo, linha do tempo, método com a frase sobre IA, stack por evidência), Contato (e-mail ofuscado, GitHub, LinkedIn, disponibilidade); links externos com `rel="noopener noreferrer"`.

**What already exists (verificado em disco em 2026-11-26):**

- 001: `src/app/[locale]/layout.tsx` (fontes, provider, link "pular para o conteúdo", `Header`, `main#conteudo`; **sem rodapé**), `src/app/[locale]/page.tsx` (Início placeholder, `h1` com o nome na `.band`), `src/app/[locale]/projetos/page.tsx` (placeholder), `src/app/not-found.tsx` (404 bilíngue, já com e2e), `src/app/(root)/*`, `src/components/{Header,LanguageSwitcher,ThemeToggle}/*`, `src/i18n/{routing,request,navigation,detect,keys,languages}.ts` (`Link` e `usePathname` de `@/i18n/navigation`), `src/styles/{tokens,global}.css` (classes globais `.band`, `.visually-hidden`, `.skip-link`), `messages/{pt-BR,en}.json` com `Metadata`, `Common` (`siteName`, `skipToContent`, `nav.{label,projects}`, `language`, `theme`), `Home` (`title`, `role`, `status`, **placeholders**), `Projects`, `NotFound`.
- 001, testes que esta etapa não pode quebrar: `tests/unit/{messages-parity,tokens-contrast,css-tokens-only,detect}.test.ts`, `tests/build/output.test.ts` (**um caso dele precisa ser ajustado**: o "não tem URL externa em src, href, action nem url()" varre `href` de todo `.html` de `out/`, e esta etapa põe links externos para o GitHub; ver §4.11), `tests/e2e/{i18n,theme,layout}.spec.ts` (inclui: o `Header` tem marca, link "Projetos", os dois idiomas e o botão de tema; `h1` "Mário Henrique Braga Santos" dentro de `.band`; 360 px sem rolagem em `/pt/`, `/en/` e `/pt/projetos/`; alvos de toque ≥ 44 px).
- 002: `src/content/{schema,frontmatter,load,shape,check}.ts`, `content/site/{pt-BR,en}.json` (com `home.facts: []`, `about.timeline: []`, `about.stack: []`, **sem** `aiStatement`, `linkedin` nem `email`), `content/projects/.gitkeep` (**nenhum projeto real**), `tests/fixtures/content-valid/` (2 projetos fictícios), `tests/unit/content-*.test.ts`, `docs/modelo-de-conteudo.md`.
- `npm run verify` (lint, lint:md, typecheck, test, build, test:build, test:e2e) é a única barreira real (o CI do GitHub está bloqueado na conta). Node 24 via `fnm use 24`.
- Verificado em protótipo descartável (cópia do site, Node 24, Next 16.4.6, 2026-11-26): ver o bloco de premissas do §4.

**Logical links:**

- Consumes from other stages: `loadSite`, `loadProjects`, tipos `SiteContent` e `Project` (002); `Header`, `Link`, tokens, `.band` (001).
- Delivers to future stages: `Footer`, `NavLinks`, `ExternalLink`, `ProjectCard` (a etapa **projetos** reusa o cartão na lista); o modo conservador (`isConservativeMode`, `conservative`, `hideWhenConservative`) que **projetos** e **conteudo-destaques** precisam respeitar; `scripts/build-variant.mjs` e os dois builds de variante; as rotas `/[locale]/sobre/` e `/[locale]/contato/`; o botão de currículo e os dados do GitHub são da etapa **curriculo-e-github**; metadados, `sitemap` e cabeçalhos são da **seo-a11y-desempenho**.

---

## 2. Stage goal

Construir as páginas base do site sobre o modelo de conteúdo: navegação com Início, Projetos, Sobre e Contato, rodapé, a página Início (faixa azul com posicionamento, Ficha resumida, botões e até 3 projetos em destaque), Sobre, Contato com e-mail ofuscado, e o **modo conservador** da D-012 (variável de ambiente lida no build), tudo testado nos dois idiomas, nos dois modos e a partir de 360 px.

---

## 3. Scope

**Included:**

1. **Modo conservador (D-012):** `src/content/mode.ts` (`isConservativeMode`), a opção `conservative` em `loadProjects` e `loadSite`, o campo `hideWhenConservative` do projeto, `SITE_CONTENT_DIR` e o carregamento de `.env.local` (§4.3).
2. **Navegação e rodapé:** `Header` com Projetos, Sobre e Contato (link ativo com `aria-current="page"`), `Footer` com direitos e links externos, em todas as páginas do `[locale]`.
3. **Início:** faixa azul com nome (`h1`), título, posicionamento, botões GitHub e LinkedIn, Ficha resumida (`dl`) e disponibilidade; seção "Projetos em destaque" com até 3 `ProjectCard`, **oculta quando não há destaque** (§4.5).
4. **Sobre:** resumo, linha do tempo, método (com a frase sobre IA quando houver), stack por evidência; cada bloco só aparece se tiver conteúdo (§4.6).
5. **Contato:** disponibilidade, e-mail ofuscado (só quando `contact.email` existir), GitHub e LinkedIn (§4.7).
6. **Conteúdo real:** a Ficha (6 pares) e a frase sobre IA, nos dois idiomas, em `content/site/` (§4.9).
7. **Mensagens:** chaves novas em `messages/{pt-BR,en}.json` (§4.8); remover os placeholders `Home.title`, `Home.role` e `Home.status`.
8. **Builds de variante** (`fixture` e `fixture-conservative`) e os testes de build e e2e que provam os dois modos e os cartões, o e-mail e as evidências, que o conteúdo real ainda não tem (§4.10 e §4.11).
9. **Documentação e ambiente:** `docs/modelo-de-conteudo.md`, `README.md`, `.env.example` (§4.12); CI espelhando o novo `verify`.
10. Ajustes de apoio: o caso de URL externa de `tests/build/output.test.ts` (§4.11), `images.unoptimized` em `next.config.ts`, ignores de `out-fixture/` e `out-fixture-conservative/`, atualização dos testes e da fixture da 002.

**Frozen-scope gate:** once the spec is `locked`, implementation may not add work
outside this section. Anything new becomes a new stage, or a recorded amendment
with its own `Origin` — never a silent expansion.

**Explicitly out of scope (do not do in this stage):**

- Lista de projetos, filtros e página de estudo de caso `/[locale]/projetos/<slug>/` (etapa projetos): o título do cartão aponta para essa rota, que **ainda não existe**; por isso a seção de destaques só aparece quando houver projeto em destaque, e o e2e não clica nesses links.
- Botão "Baixar currículo" e os PDFs (etapa curriculo-e-github, RF-05).
- Metadados Open Graph, `canonical`, `hreflang`, `sitemap`, `robots`, cabeçalhos de segurança, Lighthouse (etapa seo-a11y-desempenho). Cada página só ganha um `<title>` próprio (§4.8).
- Conteúdo real de projetos, linha do tempo com datas (Q-005) e stack por evidência (precisa de projetos). (O e-mail e o LinkedIn reais entraram pela Emenda 1.)
- Alterar `src/app/not-found.tsx` (o 404 já atende o RF-08 e tem e2e) e `src/app/(root)/*`.
- Animação decorativa, carrossel, script ou fonte de terceiros, formulário de contato, ação externa de qualquer tipo (inclui definir a variável na Vercel).

---

## 4. Technical detail (already decided)

> Premissas verificadas em 2026-11-26 numa cópia descartável do site, em Node 24.22.3 (Next 16.4.6, `next-intl` 4.16.2):
>
> - Com `distDir` definido, `output: "export"` grava o site exportado **dentro de `distDir`** (com `pt/`, `en/`, `404.html`, `theme-init.js`, `_next/`), **não** cria `out/`, e `tsconfig.json` e `next-env.d.ts` não mudam. Um build com `NEXT_DIST_DIR=dist-cons` deixou o `out/` do build normal intacto.
> - `next build` mostra `Environments: .env.local`. Uma variável já presente em `process.env` **vence** a do `.env.local`: com `.env.local` = `SITE_X=false`, o build normal exportou `false` e o build com `SITE_X=true` no ambiente exportou `true`, os dois lidos num Server Component em `process.env` no build, sem prefixo `NEXT_PUBLIC_`.
> - `next/image` com `images: { unoptimized: true }` exporta `<img alt loading="lazy" width height decoding="async" src="/projects/x/a.svg">` para um SVG de `public/`, sem erro.
> - Herdado da 002 (verificado): `evaluate` de `@mdx-js/mdx` e o carregador rodam dentro do `next build`.
>
> **Não verificado (fica para o executor):** o `Header` com `NavLinks` cliente e `aria-current`, o rodapé, as três páginas, `useSyncExternalStore` no e-mail, três `webServer` do Playwright ao mesmo tempo, `spawnSync` do Next num script `.mjs` no Windows e a regra de lint `react/jsx-no-literals` nos componentes novos. `usePathname` de `@/i18n/navigation` com `trailingSlash: true`: a comparação do link ativo normaliza a barra final, e o e2e confirma.

### 4.1 Rotas e arquivos

```text
src/app/[locale]/layout.tsx          # + Footer; template de título
src/app/[locale]/page.tsx            # Início (substitui o placeholder)
src/app/[locale]/page.module.css
src/app/[locale]/sobre/page.tsx
src/app/[locale]/sobre/page.module.css
src/app/[locale]/contato/page.tsx
src/app/[locale]/contato/page.module.css
src/components/Header/Header.tsx     # + NavLinks
src/components/NavLinks/NavLinks.tsx (+ .module.css)         # cliente
src/components/Footer/Footer.tsx (+ .module.css)
src/components/ExternalLink/ExternalLink.tsx
src/components/EmailLink/EmailLink.tsx (+ .module.css)       # cliente
src/components/ProjectCard/ProjectCard.tsx (+ .module.css)
src/content/mode.ts                  # isConservativeMode
src/content/highlights.ts            # pickHighlights, HIGHLIGHT_COUNT
src/content/email.ts                 # encodeEmail, decodeEmail
src/content/schema.ts, load.ts       # ajustes (§4.3, §4.4)
scripts/build-variant.mjs            # builds de variante (§4.10)
tests/fixtures/content-valid/...     # projeto exemplo-ia, evidências (§4.11)
tests/unit/content-{mode,email,highlights}.test.ts  # novos
tests/unit/content-{load,schema,check}.test.ts      # ajustados
tests/build/pages.test.ts            # novo
tests/e2e/pages.spec.ts              # real
tests/e2e/variants/fixture.spec.ts, fixture-conservative.spec.ts
```

Nenhuma outra página ou rota é criada. Os componentes são Server Components, **exceto** `NavLinks` e `EmailLink` (`"use client"`). Todo texto visível sai de `messages/` ou do conteúdo; só tokens no CSS.

### 4.2 Versões e dependências

Nenhuma dependência nova. Next, React, `next-intl`, Vitest e Playwright seguem como na 001. `next.config.ts` ganha `images: { unoptimized: true }` (necessário para `next/image` na exportação estática) e `distDir: process.env.NEXT_DIST_DIR || undefined` (só os builds de variante definem a variável; no build normal o valor é indefinido e nada muda).

### 4.3 O modo conservador (mecanismo da D-012)

**Variável.** `SITE_CONSERVATIVE_MODE`. `isConservativeMode(env = process.env)` devolve `true` só quando o valor, depois de `trim` e minúsculas, é exatamente `true`; ausente, vazio ou qualquer outro valor (`1`, `yes`, `false`) devolve `false`. Não há prefixo `NEXT_PUBLIC_`: a leitura só acontece em código de servidor, no build.

**O que o modo omite (e só isso):**

1. **A frase sobre IA:** `about.method.aiStatement` (campo opcional de `content/site`). Com o modo ligado, `loadSite` devolve o conteúdo **sem** essa chave.
2. **Projetos marcados** com `hideWhenConservative: true` no front matter (campo opcional, booleano, **igual nos dois idiomas**, entra em `PROJECT_INVARIANT_KEYS`; é o modo de marcar o `sddkit` e qualquer outro projeto que fale de IA). Com o modo ligado, `loadProjects` **não os devolve**, então não aparecem nos destaques, na lista nem em páginas geradas a partir dela; `loadSite` também retira esses slugs das listas `evidence` de `about.stack`.

Todo o resto fica igual: a Ficha (inclusive "Método: SDD, ADRs e testes"), a linha do tempo, o texto de `method.text` e os demais projetos.

**Contratos (`src/content/load.ts`):**

```ts
export type ContentOptions = {
  contentDir?: string;     // padrão: SITE_CONTENT_DIR (relativo ao cwd) ou <cwd>/content
  conservative?: boolean;  // padrão: isConservativeMode()
};
export function loadProjects(locale: Locale, opts?: ContentOptions): Promise<Project[]>; // sem os projetos ocultos
export function loadSite(locale: Locale, opts?: ContentOptions): Promise<SiteContent>;   // sem aiStatement, evidence filtrada
// loadProject(slug, locale, opts) e listProjectSlugs(opts) NÃO filtram: quem gera páginas ou listas
// descobre os slugs por loadProjects (regra que a etapa projetos precisa seguir).
```

`resolveContentDir` passa a ser `opts.contentDir ?? (process.env.SITE_CONTENT_DIR ? path.resolve(process.env.SITE_CONTENT_DIR) : <cwd>/content)`. **`SITE_CONTENT_DIR` existe só para os builds de variante e para testes**; não entra no `.env.example` nem na Vercel.

**Esquema (`schema.ts`):** `hideWhenConservative: z.boolean().optional()` no projeto; `contact.email` passa a exigir `user` com `^[A-Za-z0-9._%+-]+$` e `domain` com `^[A-Za-z0-9.-]+\.[A-Za-z]{2,}$` (só ASCII, para o `btoa` funcionar; `nome` e `example.com` da fixture passam). `checkContent` não muda de regra, mas o novo campo participa da comparação de invariantes.

**Leitura do `.env.local`.** O Next carrega `.env.local` sozinho no `dev` e no `build`; o Vitest **não** (os testes passam `conservative` explicitamente ou usam `vi.stubEnv`).

### 4.4 Destaques e e-mail (funções puras)

```ts
// src/content/highlights.ts
export const HIGHLIGHT_COUNT = 3;
export function pickHighlights(projects: Project[], count = HIGHLIGHT_COUNT): Project[];
// só `featured: true`, na ordem recebida (loadProjects já ordena por order e slug), no máximo `count`

// src/content/email.ts
export function encodeEmail(email: { user: string; domain: string }): string; // base64 de `${user}@${domain}` invertido
export function decodeEmail(encoded: string): string | null;                  // null se não for base64 ou não der `x@y`
```

`encodeEmail` roda no servidor (o texto do e-mail nunca vai ao HTML em claro); `decodeEmail` roda no navegador (`atob`) e nos testes. Proteção contra coleta **ingênua**, não contra quem decodifica (limitação aceita e registrada na documentação).

### 4.5 Componentes

- **`NavLinks`** (cliente): recebe `items: { href: string; label: string }[]` (rótulos já traduzidos pelo servidor) e usa `usePathname` e `Link` de `@/i18n/navigation`. Um link está ativo quando o caminho, sem a barra final, é igual ao `href` ou começa com `href + "/"`; o ativo leva `aria-current="page"`. `<nav aria-label>` com o rótulo `Common.nav.label` (o `Header` continua passando por aqui os itens **Projetos, Sobre, Contato**, nessa ordem; a marca é o link para o Início). Cada link tem altura mínima de 44 px.
- **`Footer`** (servidor): `<footer>` com `© {year} {name}` (`Common.footer.copyright`, com `year` = `new Date().getFullYear()` no build e `name` = `Common.siteName`, passados a `t("footer.copyright", { year, name })`) e uma lista de links externos GitHub e LinkedIn (este só se `contact.linkedin` existir), lidos de `loadSite(locale)`. Entra no `layout` do `[locale]` depois do `main`.
- **`ExternalLink`** (servidor): `<a href target="_blank" rel="noopener noreferrer">` com o texto dos filhos seguido de `<span className="visually-hidden">{" "}{t("external")}</span>`; a mensagem `Common.external` já traz os parênteses (sem texto literal no JSX, por causa de `react/jsx-no-literals`). Todo link para fora do site usa este componente.
- **`EmailLink`** (cliente): props `{ encoded: string; fallback: string }`. Usa `useSyncExternalStore(() => () => {}, () => decodeEmail(encoded), () => null)`: no servidor e antes da hidratação mostra o `fallback` (`Contact.email.hidden`) num `<span>`; depois mostra `<a href="mailto:…">endereço</a>`. Sem JavaScript, o `fallback` permanece e nenhum `mailto:` existe no DOM.
- **`ProjectCard`** (servidor): recebe um `Project`; mostra a capa (`screenshots[0]`, `next/image` com `width`, `height`, `alt` e carregamento preguiçoso), o título como `h3` **que é o link** para `/projetos/<slug>` (`Link` de `@/i18n/navigation`), o `summary`, as áreas (rótulos de `Areas.*`) e a stack como lista. Sem outro link repetido no cartão (evita vários "ver mais" iguais).

### 4.6 Páginas

Todas chamam `setRequestLocale(locale)`, leem `loadSite(locale)` (e `loadProjects(locale)` quando precisam) e, **Sobre e Contato**, exportam `generateMetadata` com `title` (§4.8); o Início usa o título padrão do layout. O `layout` do `[locale]` passa a definir `title: { default: Metadata.title, template: "%s · <Common.siteName>" }`.

**Início** (`/[locale]/`): `section.band` com, em telas largas (≥ 48 rem), duas colunas (texto e Ficha) e, no celular, uma coluna (texto, botões, Ficha):

1. `h1` = `home.name`; `p` = `home.title`; `p` = `home.positioning`.
2. Botões em pílula (`a`, links externos): GitHub (`contact.github`) e LinkedIn (se existir), rótulos `Common.links.github` e `Common.links.linkedin`. **Sem** botão de currículo.
3. Ficha: se `home.facts.length > 0`, `<dl>` com `dt` = `label` e `dd` = `value`, precedida de `<h2 className="visually-hidden">` com `Home.facts.title` ("Ficha resumida").
4. `p` = `home.availability`.

Depois da faixa, num `div` com a largura da página: se `pickHighlights(await loadProjects(locale)).length > 0`, `section` com `h2` `Home.highlights.title` e a lista de `ProjectCard`; senão **nada** (nem título). Um link "Ver todos os projetos" (`Home.highlights.all`) para `/projetos` acompanha a seção.

**Sobre** (`/[locale]/sobre/`): `h1` = `About.title`; `p` = `about.summary`; e, **cada um só se tiver conteúdo**: `section` Trajetória (`h2` `About.timeline.title`, `<ol>` com `period`, `title`, `description`); `section` Método (`h2` `About.method.title`, `method.text` e, se existir, `method.aiStatement` em outro parágrafo); `section` Stack por evidência (`h2` `About.stack.title`; por área, `h3` com o rótulo de `Areas.<id>` e `<ul>` de itens `name` com a lista de projetos de evidência: cada slug que está em `loadProjects` vira o título do projeto, **link para `/projetos/<slug>` se for `featured`** e texto simples se não for; slugs ocultos ou inexistentes são omitidos; item sem nenhuma evidência visível aparece só com o nome).

**Contato** (`/[locale]/contato/`): `h1` = `Contact.title`; `p` = `contact.availability`; `<ul>` com: e-mail (só se `contact.email` existir: rótulo `Contact.email.label` e `<EmailLink encoded={encodeEmail(email)} fallback={Contact.email.hidden}>`), GitHub e LinkedIn (se existir), com `ExternalLink`. Sem formulário.

### 4.7 Estilo

CSS Modules, só tokens (`--bg`, `--surface`, `--ink`, `--muted`, `--accent`, `--line`, `--band*`, `--space-*`, `--text-*`, `--radius`, `--radius-pill`, `--font-*`). Botão em pílula na faixa: fundo `var(--band-ink)` e texto `var(--band)` (contraste dos dois já coberto por `--band-ink` × `--band`); botão fora da faixa: fundo `var(--accent)` e texto `var(--on-accent)` (par já testado). Ficha: borda `1px solid var(--band-muted)` e `--radius`, rótulos em `--band-muted`. Cartões: `--surface`, borda `--line`, `--radius`. Foco visível herdado de `global.css`. Largura de leitura de Sobre e Contato limitada com `max-width` em `rem` (a faixa e a lista de destaques usam os 70 rem do `Header`). Sem animação. **Só crie token novo se for indispensável:** nesse caso ele entra nos três blocos de `tokens.css` e ganha o par no `tokens-contrast.test.ts`.

### 4.8 Mensagens (`messages/pt-BR.json` e `en.json`, mesmas chaves)

Remover `Home.title`, `Home.role` e `Home.status`. Acrescentar (pt-BR / en):

| Chave | pt-BR | en |
|---|---|---|
| `Common.nav.about` | Sobre | About |
| `Common.nav.contact` | Contato | Contact |
| `Common.footer.copyright` | © {year} {name} | © {year} {name} |
| `Common.external` | (abre em nova aba) | (opens in a new tab) |
| `Common.links.github` | GitHub | GitHub |
| `Common.links.linkedin` | LinkedIn | LinkedIn |
| `Home.facts.title` | Ficha resumida | Quick facts |
| `Home.highlights.title` | Projetos em destaque | Featured projects |
| `Home.highlights.all` | Ver todos os projetos | See all projects |
| `About.title` | Sobre | About |
| `About.timeline.title` | Trajetória | Timeline |
| `About.method.title` | Como trabalho | How I work |
| `About.stack.title` | Stack por evidência | Stack by evidence |
| `About.stack.evidence` | Projetos que comprovam | Projects that prove it |
| `Contact.title` | Contato | Contact |
| `Contact.email.label` | E-mail | Email |
| `Contact.email.hidden` | Ative o JavaScript para ver o endereço. | Turn on JavaScript to see the address. |
| `Contact.links.title` | Perfis | Profiles |
| `Areas.backend-dados` | Backend/dados | Backend/data |
| `Areas.web` | Web | Web |
| `Areas.mobile` | Mobile | Mobile |
| `Areas.dados-ia` | Dados/IA | Data/AI |

Títulos de página (`<title>` via `generateMetadata`, com o template do layout): Início usa o `default` (`Metadata.title`); Sobre usa `About.title`; Contato usa `Contact.title`. A chave `Metadata.title` não muda. O Início **não** exporta `generateMetadata` (o `layout` já define o título padrão). A marca do `Header` (link para o Início) **não** recebe `aria-current`; só os três itens de `NavLinks` recebem.

### 4.9 Conteúdo real de `content/site/` (rascunho a partir do briefing; o dono revisa)

`home.facts` passa de `[]` para 6 pares (`label`: `value`), e `about.method.aiStatement` é acrescentado, nos dois idiomas. `contact.linkedin` e `contact.email` entram com os valores da Emenda 1 (Q-009 resolvida).

| Campo | pt-BR | en |
|---|---|---|
| `facts[0]` | Foco: Full-Stack e Backend | Focus: Full-Stack and Backend |
| `facts[1]` | Stack: TypeScript e PostgreSQL | Stack: TypeScript and PostgreSQL |
| `facts[2]` | Mobile: Flutter e Android | Mobile: Flutter and Android |
| `facts[3]` | Método: SDD, ADRs e testes | Method: SDD, ADRs and tests |
| `facts[4]` | Local: São Luís (MA), remoto | Location: São Luís (MA), remote |
| `facts[5]` | Vaga: Desenvolvedor júnior | Role: Junior developer |
| `method.aiStatement` | Uso assistentes de IA no desenvolvimento: a especificação e os registros de decisão são meus, a IA implementa em etapas pequenas, e a revisão e os testes também são meus. | I use AI assistants in development: the specification and decision records are mine, the AI implements in small steps, and the review and tests are mine too. |

(`label` e `value` são campos separados no JSON; a tabela mostra o par.) Nada de telefone nem endereço residencial; o e-mail só aparece dividido em `user` e `domain`.

### 4.10 Builds de variante (`scripts/build-variant.mjs`)

Existem para provar, sobre conteúdo com projetos, e-mail e `aiStatement`, o que o conteúdo real ainda não tem. `node scripts/build-variant.mjs <variante>` (Node, sem dependência nova, funciona no Windows):

| Variante | Ambiente do build | Saída |
|---|---|---|
| `fixture` | `SITE_CONTENT_DIR=tests/fixtures/content-valid/content`, `SITE_CONSERVATIVE_MODE=false`, `NEXT_DIST_DIR=out-fixture` | `out-fixture/` |
| `fixture-conservative` | idem, com `SITE_CONSERVATIVE_MODE=true` e `NEXT_DIST_DIR=out-fixture-conservative` | `out-fixture-conservative/` |

O script apaga a pasta de saída antes, roda `node node_modules/next/dist/bin/next build` com `{ ...process.env, ...ambiente da variante }` e `stdio: "inherit"`, **depois** copia `tests/fixtures/content-valid/public/` para dentro da saída (as capturas da fixture) e sai com o código do build. Uma variante desconhecida sai com erro. `package.json`: `"build:variants": "node scripts/build-variant.mjs fixture && node scripts/build-variant.mjs fixture-conservative"` e `verify` fica `… && npm run build && npm run build:variants && npm run test:build && npm run test:e2e`. O `.github/workflows/ci.yml` ganha o passo `npm run build:variants` entre `build` e `test:build`. `.gitignore`, `eslint.config.mjs` (`ignores`) e `tsconfig.json` (`exclude`) passam a ignorar `out-fixture/` e `out-fixture-conservative/`.

**Playwright (`playwright.config.ts`):** `webServer` vira lista de três: `serve out` na 3200, `serve out-fixture` na 3201 e `serve out-fixture-conservative` na 3202, cada um com `url` próprio. Os specs de `tests/e2e/variants/` fixam o `baseURL` com `test.use({ baseURL: "http://localhost:3201" })` (ou 3202). O `playwright.config.ts` confere no começo (com `existsSync`) se `out/`, `out-fixture/` e `out-fixture-conservative/` existem e, se faltar alguma, **lança um erro claro** ("rode `npm run build && npm run build:variants` antes do e2e"), em vez de esperar o timeout dos servidores; o README diz o mesmo.

### 4.11 Fixture e testes

**Fixture (`tests/fixtures/content-valid/`):** acrescentar o projeto `exemplo-ia` (`featured: true`, `hideWhenConservative: true`, `order: 2`, `areas: [dados-ia]`, `type: estudo`, uma captura própria `public/projects/exemplo-ia/captura.svg`, corpo com 7 seções, títulos "Projeto de Exemplo de IA" e "AI Example Project"); `exemplo-secundario` passa a `order: 3`. Em `content/site` da fixture, `about.stack` (lista de **grupos** `{ area, items }`, como no esquema da 002) ganha um **segundo grupo**, depois do grupo `web` que já existe com o item `TypeScript` (evidência `exemplo-destaque`), literalmente nos dois idiomas: `{ "area": "dados-ia", "items": [{ "name": "Python", "evidence": ["exemplo-ia", "exemplo-secundario"] }] }`. Atualizar os testes da 002 que contam projetos ou fixam a ordem (`content-load`: lista de slugs; ordenação; o caso de desempate passa a trocar `order: 3` por `order: 1` em `exemplo-secundario` (nos dois arquivos) e a esperar `[exemplo-destaque, exemplo-secundario, exemplo-ia]`; `content-check`: o caso da "terceira pasta" agora tem 4 projetos e espera `[exemplo-destaque, exemplo-ia, exemplo-secundario, terceiro-projeto]` (`order` 1, 2, 3, 3, desempatando pelo slug); `content-schema`: percorrer os 3 projetos) e acrescentar casos para `hideWhenConservative` diferente entre idiomas (invariante) e `email` com formato inválido.

**Unidade (`npm test`):**

- `content-mode`: `isConservativeMode` com `"true"`, `" TRUE "`, `"false"`, `""`, `"1"`, `"yes"`, `undefined`, e lendo `process.env` por padrão (com `vi.stubEnv`).
- `content-load` (novos): com `conservative: true`, `loadProjects` não devolve `exemplo-ia` e `loadSite` não tem `aiStatement` e filtra `exemplo-ia` de `evidence` (mantendo `exemplo-secundario`); com `conservative: false`, tudo aparece; sem a opção, valem o `process.env` (`vi.stubEnv`) e `SITE_CONTENT_DIR` (relativo ao cwd); `loadProject("exemplo-ia", ...)` e `listProjectSlugs` **não** filtram; sobre `content/` real, `home.facts` tem 6 itens nos dois idiomas, com os `label` do §4.9 na ordem, o `aiStatement` existe com `conservative: false` (ou sem a opção, depois de `vi.stubEnv("SITE_CONSERVATIVE_MODE", "false")`) e some com `conservative: true`.
- `content-email`: ida e volta de `encodeEmail`/`decodeEmail`; o texto codificado não contém `@`, o usuário nem o domínio; `decodeEmail` devolve `null` para texto que não é base64 e para base64 que não dá `x@y`.
- `content-highlights`: só `featured`, respeita a ordem, no máximo 3, lista vazia dá `[]`.
- Já existentes e que seguem verdes: `messages-parity` (chaves novas iguais), `css-tokens-only` (CSS novo só com tokens), `tokens-contrast`.

**Teste de build da 001 (`tests/build/output.test.ts`, caso "não tem URL externa…"):** a intenção continua sendo "nenhum recurso de terceiros é carregado". Passa a valer: `src`, `action` e `url()` externos continuam **proibidos** em todo `.html` e `.css`; `href` externo é **permitido** só quando a própria tag `<a>` tem `rel="noopener noreferrer"` e o host é `github.com`, `linkedin.com` ou `www.linkedin.com`. Ajustar o título do caso para dizer isso. Os demais casos do arquivo não mudam.

**Build (`npm run test:build`, `tests/build/pages.test.ts`):**

- `out/`: existem `pt/sobre/index.html`, `en/sobre/index.html`, `pt/contato/index.html`, `en/contato/index.html`; `pt/sobre/` contém o `aiStatement` real em pt e `en/sobre/` o de en; nenhum `mailto:` em `pt/contato/` e `en/contato/`, e o endereço completo do dono (`user@domain` da Emenda 1) **não** aparece em nenhum `.html`, `.txt` nem `.js` de `out/`; o rodapé (`<footer`) aparece nas páginas novas e no Início; links externos do GitHub têm `rel="noopener noreferrer"`.
- `out-fixture/`: `pt/index.html` traz os slugs `exemplo-destaque` e `exemplo-ia` (e **não** `exemplo-secundario`, que não é destaque); `pt/sobre/` traz o `aiStatement` da fixture e a evidência `exemplo-ia`; nenhum `.html`, `.txt` ou `.js` da saída contém o texto `nome@example.com` (o `user` `nome`, `@` e o `domain` `example.com` da fixture, juntos), e os `.html` e `.txt` de `pt/contato/` e `en/contato/` **não contêm `mailto:`** (os `.js` de cliente podem conter o literal `mailto:`, esperado no `EmailLink`; quem prova o DOM sem JavaScript é o e2e).
- `out-fixture-conservative/`: nenhum arquivo `.html`, `.txt` ou `.js` contém `exemplo-ia`, "Projeto de Exemplo de IA" nem o `aiStatement` da fixture; `pt/index.html` ainda traz `exemplo-destaque`; `pt/sobre/` ainda traz o item `TypeScript` e o item `Python` com a evidência `exemplo-secundario`.

**e2e real (`tests/e2e/pages.spec.ts`, porta 3200):** navegação (Header com Projetos, Sobre e Contato; o link da página atual com `aria-current="page"`; clicar em cada um chega à rota); troca de idioma em `/pt/sobre/` e `/pt/contato/` preserva a rota e leva a `/en/sobre/` e `/en/contato/`; Início (o `h1` do nome na `.band`, título, posicionamento, `dl` da Ficha com 6 `dt` e 6 `dd` na ordem, botões GitHub e LinkedIn com `href` do conteúdo, `rel` e `target`, **sem** botão de currículo e **sem** seção de destaques); Sobre (`h1`, resumo, método com a frase sobre IA visível, sem seção de linha do tempo nem de stack); Contato (`h1`, disponibilidade, links do GitHub e do LinkedIn e, com JavaScript, o link `mailto:` com o endereço do dono; com JavaScript desligado, só o texto de `Contact.email.hidden` e nenhum `mailto:`); rodapé nas três páginas com o link do GitHub; em 360 × 740, sem rolagem horizontal em `/pt/sobre/`, `/en/sobre/`, `/pt/contato/` e `/en/contato/`, e os links do `NavLinks` com ≥ 44 px de altura; o link "pular para o conteúdo" segue funcionando em `/pt/sobre/`.

**e2e de variantes:** `fixture.spec.ts` (3201): o Início mostra 2 cartões (`exemplo-destaque` antes de `exemplo-ia`), cada um com `img` de `alt` não vazio, `loading="lazy"` e `width`/`height`, título como link para `/pt/projetos/<slug>/`, e não mostra `exemplo-secundario`; Contato: sem `pageerror` nem `console.error` na hidratação, e com JavaScript aparece o link `mailto:nome@example.com` (e o texto do endereço), e **com JavaScript desligado** (`javaScriptEnabled: false`) aparece o texto de `Contact.email.hidden` e nenhum `mailto:`; Sobre: mostra o `aiStatement` e as evidências (o item `Python` com os títulos dos dois projetos; o de `exemplo-ia` (destaque) é link para `/pt/projetos/exemplo-ia/`, o de `exemplo-secundario` (não destaque) é texto). `fixture-conservative.spec.ts` (3202): o Início mostra 1 cartão (`exemplo-destaque`); nenhuma página (`/pt/`, `/en/`, `/pt/sobre/`, `/pt/contato/`) contém o título do projeto oculto nem o `aiStatement`; o item `Python` mostra só a evidência `exemplo-secundario`.

### 4.12 Documentação e ambiente

- **`docs/modelo-de-conteudo.md`:** acrescentar as seções "Modo conservador" (a variável, os dois efeitos do §4.3, que mudar exige novo build, como testar localmente com `.env.local` e `npm run dev`, e que `SITE_CONTENT_DIR` é só de teste), o campo `hideWhenConservative` na tabela de campos e o formato de `contact.email` (ASCII). Passa em `npm run lint:md`. Exemplos de e-mail na documentação usam `usuario@dominio` (sem TLD), para o `grep` de endereços do E-021 não confundir exemplo com endereço real.
- **`README.md`:** uma linha sobre `SITE_CONSERVATIVE_MODE` e `.env.example`, e o aviso de `npm run build:variants` antes do e2e.
- **`.env.example`:** já existe com `SITE_CONSERVATIVE_MODE`; conferir que o texto bate com este §4.3 (sem `SITE_CONTENT_DIR`).
- **ADRs:** no fechamento, o ADR-007 vira `implementada` com `implemented_in: 003-paginas-base`, e o ADR-002 ganha o Amendment 3 (campo `hideWhenConservative`, `SITE_CONTENT_DIR`, `conservative`).

### 4.13 Ação externa

Nenhuma. O executor **não** define variável na Vercel, não faz deploy nem push. O dono define `SITE_CONSERVATIVE_MODE` no painel quando quiser (constitution §8) e precisa refazer o deploy depois de mudar o valor.

---

## 5. Acceptance criteria

See evals.md.

---

## 6. Risks / watch points

- **A seção de destaques e os links dos cartões ficam sem prova real** até haver projeto em `content/`: a fixture e as variantes provam o comportamento, e o link aponta para uma rota (`/projetos/<slug>/`) que só nasce na etapa projetos. A seção some quando não há destaque, então nada quebrado aparece no site real; **a etapa projetos precisa criar a rota antes de qualquer projeto real entrar em `content/`** (e a conteudo-destaques vem depois dela, na fila).
- **Três builds e três servidores no `verify`** deixam o `npm run verify` mais longo (cada build exporta o site inteiro). Se ficar lento demais, reduzir os projetos de e2e, não os builds.
- **`distDir` e o `next-env.d.ts`.** O protótipo mostrou que `tsconfig.json` e `next-env.d.ts` não mudam, mas se o `typecheck` acusar tipos de `out-fixture/`, o `exclude` do `tsconfig.json` e o `eslint ignores` já a tratam; parar e relatar se algo diferente aparecer.
- **`spawnSync` do Next no Windows.** O script usa o `node` atual (`process.execPath`) e o `next` em `node_modules/next/dist/bin/next`, sem `npx` nem shell, justamente para evitar o problema de `.cmd` que o `fnm exec` teve.
- **Rodapé com o ano do build.** `new Date().getFullYear()` muda o HTML na virada do ano; os testes só conferem o padrão `© \d{4}`.
- **Proteção do e-mail é só contra coleta ingênua** (base64 invertido no HTML; qualquer um decodifica). Quem precisar de mais, é outra decisão.
- **Texto real é rascunho.** A Ficha e a frase sobre IA saem do briefing e o dono revisa; o modo conservador existe justamente para o caso de ele não querer a frase.
- **Q-009 foi resolvida pela Emenda 1:** o e-mail e o LinkedIn do dono entram no conteúdo real. O código continua tratando a ausência de ambos (campos opcionais).
- **As capturas de um projeto oculto continuam em `public/projects/<slug>/` e são copiadas para a saída do modo conservador**: a URL do arquivo continua acessível, só não há link para ela. Limitação aceita; os testes de build procuram o conteúdo, não os nomes de arquivo. Se isso importar, a conteudo-destaques deve manter as capturas do `sddkit` fora de `public/` ou o dono aceitar o risco.
- **O `verify` assume o modo desligado.** O Vitest e o e2e do Sobre real esperam o `aiStatement`; se `SITE_CONSERVATIVE_MODE` estiver `true` em `.env.local` ou no shell, `npm run build` gera `out/` conservador e o `verify` falha. O E-019 manda devolver `.env.local` a `false`, e os testes de unidade usam `vi.stubEnv("SITE_CONSERVATIVE_MODE", "false")` onde dependem disso.
- **Quem marca o `sddkit`:** o efeito que a D-012 pede (omitir o destaque do `sddkit`) só acontece se o projeto real tiver `hideWhenConservative: true`. Registrado no `backlog.md` das etapas curriculo-e-github e conteudo-destaques, que cadastram esse projeto.
- **A medir antes de implementar** (não verificado no protótipo), numa cópia descartável do site fora do repositório: `next/image` com `unoptimized` para SVG (o protótipo já provou isso; repetir com `ProjectCard` só no e2e da variante), três `webServer` do Playwright no Windows e `spawnSync` do Next num `.mjs`. O `distDir` já foi verificado e é conferido no build real (tarefa 7). Se algo falhar, parar e relatar com o erro, não contornar.
- **Fixture da 002 muda** (mais um projeto, outra ordem): qualquer teste da 002 esquecido vai falhar no `npm test`; ajustar, não apagar.
- **Aviso para a etapa projetos:** descobrir slugs por `loadProjects` (nunca por `listProjectSlugs`) e gerar `generateStaticParams` só com o que ele devolve, senão uma página de projeto oculto sai no modo conservador.

---

## Emenda 1 — 2026-11-26

- **Origin:** mudanca-do-cliente. **Motivo:** o dono informou, ao liberar a implementação, o LinkedIn e o e-mail públicos que a Q-009 pedia. O mecanismo da spec não muda; só o conteúdo real e cinco critérios que supunham a ausência desses dados.
- **Conteúdo real (`content/site/{pt-BR,en}.json`):** `contact.linkedin` = `https://www.linkedin.com/in/m%C3%A1rio-henrique-braga-79993927/` e `contact.email` = `{ "user": "developer.mario.santos", "domain": "gmail.com" }`, iguais nos dois idiomas. O endereço **nunca** aparece em claro no repositório de conteúdo (só dividido) nem no site construído (só codificado por `encodeEmail`).
- **Efeito nas páginas reais:** o Início mostra os botões GitHub **e** LinkedIn; o rodapé e o Contato mostram GitHub **e** LinkedIn; o Contato mostra o item de e-mail ofuscado (`EmailLink`).
- **Critérios ajustados (valem os textos abaixo no lugar dos de `evals.md`):** E-006 (o conteúdo real tem `linkedin` e `email` com esses valores, e o endereço completo não aparece em claro em `content`, `src`, `messages`, `docs` nem `tests`); E-008 (o endereço completo não aparece em nenhum arquivo de `out/`, e `contato/` segue sem `mailto:` no HTML); E-011 (o Início real tem os botões GitHub **e** LinkedIn); E-012 (o Contato real tem LinkedIn e, com JavaScript, o link `mailto:` do dono, e sem JavaScript só o texto de `Contact.email.hidden`); E-021 (o endereço do dono aparece só dividido em `content/site/*.json`: o `grep` do endereço completo em `content`, `docs`, `tests`, `messages`, `src` e `out` dá 0, e os exemplos da documentação seguem `usuario@dominio`).
- **Backlog:** a tarefa de preencher e-mail e LinkedIn da etapa publicacao sai (feita aqui); a etapa só confere os valores.
- **Sem nova rodada de auditoria:** a emenda não cria mecanismo novo; ela troca ausência de dado por dado e ajusta cinco critérios na mesma direção (provar o que antes só era tratado como ausente). Fica registrado no relatório de fechamento.

