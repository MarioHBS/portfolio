<!-- STAGE SPEC — produced by sdd-specify.
     MUST be self-contained: the executor implements from this file alone.
     Write the content in the project language (Settings > Language). -->

# Spec — Stage 001: fundacao

- **Status:** locked
- **Created:** 2026-11-25
- **Locked-by-audit:** round 4 · 2026-11-25 · fixed 3/8 · dismissed 0
- **Origin:** escopo-original
- **Depends on:** nenhuma (primeira etapa) · **Enables:** todas as etapas da fila provisória (constitution §5)
- **Touches:**
  - paths: `package.json`, `package-lock.json`, `.nvmrc`, `.gitignore`, `README.md`, `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `vitest.config.mts`, `vitest.build.config.mts`, `playwright.config.ts`, `.markdownlint-cli2.jsonc`, `.github/**`, `src/**`, `messages/**`, `public/**`, `tests/**`; gerados e ignorados pelo git: `next-env.d.ts`, `.next/**`, `out/**`, `test-results/**`, `playwright-report/**`, `tsconfig.tsbuildinfo`
  - sequences: nenhuma
  - runtime: `dev-server` (porta 3000), `e2e-server` (porta 3200)
  - stability-sensitive: yes (o e2e roda o site construído)

---

## 1. Embedded context

> Tudo o que o executor precisa sem abrir outro arquivo.

**Relevant locked decisions:**

- **D-001:** Next.js (App Router), exportação estática (`output: "export"`), TypeScript estrito, Node 24 (`.nvmrc`). Aqui define o projeto inteiro.
- **D-002:** `next-intl`, rotas `/pt` e `/en`, rótulos em `messages/pt-BR.json` e `messages/en.json` com as mesmas chaves (teste); pt-BR é o padrão; a raiz `/` redireciona no cliente, sem middleware, e os caminhos são os mesmos nos dois idiomas (`/pt/projetos/`, `/en/projetos/`), conforme o ADR-006 e o Amendment 1 dele, registrado na auditoria desta spec.
- **D-004:** CSS Modules, com variáveis CSS (custom properties) para os tokens de tema. Sem styled-components, sem Tailwind.
- **D-005:** Vercel (deploy por push na branch principal, preview por branch). Os cabeçalhos de segurança em `vercel.json` ficam para a etapa seo-a11y-desempenho.
- **D-006:** tema segue o sistema na primeira visita, com botão para alternar entre claro, escuro e sistema, escolha lembrada, sem flash de tema errado e contraste AA nos dois temas.
- **D-007 / ADR-005:** direção C (Faixa azul): paletas, Space Grotesk nos títulos e Inter no texto, autohospedadas no build (`next/font`), sem requisição ao Google Fonts em tempo de execução; botões em pílula, cantos de 12 px.
- **D-009:** repositório privado até a etapa publicacao. Esta etapa cria o repositório local e, com autorização do dono, o remoto privado.
- **D-010:** Vitest (unidade e validação de conteúdo), Playwright (navegação nos dois idiomas), ESLint, TypeScript estrito, markdownlint. Lighthouse no CI **não** entra aqui: fica na etapa seo-a11y-desempenho.
- **D-011:** MVP sóbrio e estático; sem backend, sem scripts nem fontes de terceiros, sem cookies de rastreio.

**What already exists:**

- O diretório contém apenas `BRIEFING.md`, `discovery.md`, `discovery.json`, `.sdd/`, `.claude/`, `.kilo/`, `.github/prompts/` (shim do Copilot) e `.gitattributes` (LF). Não há código, `package.json` nem repositório git.
- O Hub de Gestão de Projetos (`P:\ProjectsWEB\PESSOAL\hub-gestao-projetos`) serve de referência de configuração (não copiar segredos nem o arquivo `client_secret*.json` que existe lá): `eslint.config.mjs`, `vitest.config.mts`, `tsconfig.json`.

**Logical links:**

- Consumes from other stages: nada.
- Delivers to future stages: estrutura de rotas `/[locale]/...`; catálogos `messages/`; tokens e fontes (`src/styles/tokens.css`, `--font-display`, `--font-body`); componentes `Header`, `LanguageSwitcher`, `ThemeToggle`; helpers `src/i18n/*`; scripts `npm run verify`; CI; deploy de preview. A etapa paginas-base constrói as páginas reais sobre isso; a etapa projetos substitui o placeholder `/[locale]/projetos/`; a etapa seo-a11y-desempenho acrescenta cabeçalhos, Lighthouse CI e SEO.

---

## 2. Stage goal

Criar o esqueleto do site: projeto Next.js estático com TypeScript estrito, i18n pt/en com rotas `/pt/` e `/en/` e redirecionamento da raiz, tema claro/escuro (tokens da direção C, botão, sem flash), fontes autohospedadas, ferramentas de qualidade e CI, e deploy de preview. O conteúdo é só um placeholder; o que importa é a base estar verificável.

---

## 3. Scope

**Included:**

1. Projeto Next.js 16 (App Router) com `output: "export"`, `trailingSlash: true`, TypeScript estrito, Node 24 (`.nvmrc`, `engines`), gerenciador npm.
2. i18n: `routing`, `request`, `navigation` e `detect` em `src/i18n/`; catálogos com as mesmas chaves; `LanguageSwitcher` que preserva a rota e lembra a escolha (`localStorage`); raiz `/` com redirecionamento no cliente; `<html lang>` correto por idioma.
3. Tema: `src/styles/tokens.css` (paletas da direção C nos dois temas), `src/styles/global.css`, `public/theme-init.js` (aplica a escolha explícita antes da pintura), `ThemeToggle` com três estados e escolha lembrada.
4. Fontes: Space Grotesk e Inter via `next/font/google` (autohospedadas no build).
5. Placeholder do site: `Header` (marca, link Projetos, `LanguageSwitcher`, `ThemeToggle`), link "pular para o conteúdo", página Início com faixa azul e texto de "site em construção", página `/[locale]/projetos/` em construção e `not-found` mínima e bilíngue.
6. Qualidade: ESLint (`--max-warnings 0`), `tsc --noEmit`, Vitest (unidade e verificação do build), Playwright (e2e do site construído, servido por `serve`), markdownlint-cli2 (somente `README.md` e `docs/**`).
7. Repositório: `git init -b main`, `.gitignore`, `README.md` curto. **Commits e criação do remoto só quando o dono pedir.**
8. CI (`.github/workflows/ci.yml`) com os mesmos passos de `npm run verify`.
9. Deploy de preview na Vercel (ação do dono, ver §6) e a prova de que `/pt/` e `/en/` abrem nele.

**Frozen-scope gate:** once the spec is `locked`, implementation may not add work
outside this section. Anything new becomes a new stage, or a recorded amendment
with its own `Origin` — never a silent expansion.

**Explicitly out of scope (do not do in this stage):**

- Conteúdo real de Início, Sobre e Contato, Ficha resumida, página 404 definitiva, rodapé e navegação completa (etapa paginas-base).
- Modelo de conteúdo `content/`, MDX, lista e estudo de caso de projetos (etapas modelo-de-conteudo e projetos).
- Cabeçalhos de segurança (`vercel.json`), CSP, Lighthouse CI, Open Graph, `canonical`/`hreflang`, `sitemap.xml`, `robots.txt` (etapa seo-a11y-desempenho).
- PDFs do currículo (etapa curriculo-e-github); domínio próprio (etapa publicacao).
- Métrica de acesso, formulário de contato e qualquer script de terceiros.

---

## 4. Technical detail (already decided)

> Premissas verificadas em 2026-11-25 num protótipo descartável (Next 16.4.6, React 19.3.1, next-intl 4.16.2, TypeScript 5.9, ESLint 9 com `eslint-config-next` 16.4.6, Vitest 5.1.2, Playwright 1.65.1 com Chromium, markdownlint-cli2 0.24.2, `serve` 14.2.8). O protótipo rodou no Node 25.2.0 da máquina do dono, **não** no Node 24, e foi estendido depois da auditoria.
>
> **Verificado no protótipo:**
>
> - O build exporta `out/pt/index.html`, `out/en/index.html`, `out/index.html`, `out/404.html` e `out/theme-init.js`; `next/font/google` (Inter e Space Grotesk com `variable`) gera `.woff2` em `out/_next/static/media`, sem referência a `googleapis` ou `gstatic` no HTML e no CSS; `<script src="/theme-init.js">` sai síncrono no `<head>`; `serve out` responde 200 em `/pt/`, `/pt` e `/en/` e 404 em `/xx/`.
> - Cada página exportada traz 3 `<script>` inline do Next com conteúdo diferente por página: CSP com hash não é viável (vai para a etapa seo-a11y-desempenho, ver §6).
> - No Chromium: `/` com `en-US` termina em `/en/`; com a escolha de tema salva oposta ao sistema e todo o JavaScript abortado, o fundo já sai correto (sem flash); `Tab` foca o primeiro link e, com `tabIndex={-1}` no `main`, `Enter` leva o foco a `main#conteudo` (sem o `tabIndex` o foco fica no `body`); o `404.html` completo (com `<script src="/theme-init.js">` no `<head>` do `<html>` aninhado, `global.css`, os dois JSON importados, `next/link` com `prefetch={false}` e `LANGUAGE_NAMES`) carrega com um único `<html lang="pt-BR">` no DOM, sem `pageerror`, aplica o tema salvo (`data-theme="dark"` e fundo `rgb(10, 18, 32)`, mesmo com sistema claro) e só registra no console o 404 do próprio documento.
> - `eslint . --max-warnings 0` com `core-web-vitals` falhou em três pontos, todos resolvidos na spec: `no-sync-scripts` no `<script src="/theme-init.js">` (usar `eslint-disable-next-line` com justificativa), `no-html-link-for-pages` em `<a href="/pt/">` (usar `next/link`) e aviso `no-unused-vars` em `catch (e)` no `theme-init.js` (usar `catch {}`). O padrão `useSyncExternalStore` no `ThemeToggle` passou sem erro, e a regra `react/jsx-no-literals` (texto literal em JSX) funciona e acusa texto fixo.
> - `tsc --noEmit` passou numa cópia sem `next-env.d.ts` e sem `.next`, mas só porque `next.config.ts` (e o layout) importam tipos de `"next"` e o `include` traz `**/*.ts`; num teste, `ThemeToggle.tsx` com `next/link`, `next-intl/navigation` e `next-intl/routing` e sem nenhum `import ... from "next"` deu TS2307 em `*.module.css`; por segurança o script `typecheck` roda `next typegen` antes (gera `next-env.d.ts` e os tipos de rota).
> - Vitest (alias `@`) e markdownlint-cli2 (globs `README.md` e `docs/**/*.md`) rodam e passam.
> - Um `page.route` com glob `/_next/static/**` aborta também o CSS e deixa o fundo transparente; o glob correto é `**/_next/static/**/*.js`.
> - O `out/` real tem URLs externas em `_next/static/chunks/*.js` (`react.dev`, `nextjs.org`, `github.com`, `w3.org`), mas nenhuma em atributos `src`, `href`, `action` nem em `url()` dos `.html` e `.css`.
> - Num 404, o `next/link` dispara prefetch de `/pt/__next.$d$locale.__PAGE__.txt`, que o `serve` responde 404 (ruído no console; a navegação funciona).
>
> **Não verificado (fica para o executor ou para o dono):** Node 24 (instalação e execução), arquivos de teste Playwright e Vitest de fato escritos, `LanguageSwitcher` com `Link locale` e `usePathname`, CSS Modules compilados com os tokens, o 404 e o layout `(root)` importando `global.css` (no protótipo o 404 importou só `tokens.css`, que já traz a regra do `body`) e a raiz com `theme-init.js` e o `eslint-disable` (só o 404 e o layout `[locale]` foram medidos), comportamento do prefetch e das URLs na Vercel, preview e CI no GitHub.

### 4.1 Versões

| Pacote | Versão | Observação |
|---|---|---|
| `next`, `eslint-config-next` | `^16.4.6` | última 16.4.6 em 2026-11-25 |
| `react`, `react-dom` | `^19.3.1` | |
| `next-intl` | `^4.16.2` | suporta `next ^16` |
| `typescript` | `~5.9.3` | existe a 7.0.2, mas o Hub usa 5.x e a 7 não foi validada com Next 16 |
| `eslint` | `^9.0.0` | como no Hub; a 10 não foi validada com `eslint-config-next` |
| `vitest` | `^5.1.2` | |
| `@playwright/test` | `^1.65.1` | só Chromium |
| `serve` | `^14.2.8` | serve `out/` no e2e |
| `markdownlint-cli2` | `^0.24.2` | |
| `@types/node` | `^24.0.0`, `@types/react`, `@types/react-dom` `^19.0.0` | |

O executor confere as versões com `npm view <pacote> version` antes de instalar e anota no relatório qualquer diferença. O `vitest@5.1.2` aceita Node `^22.12 || ^24 || >=26` (o Node 25 fica fora): use o Node 24. O npm 11.18 avisa de scripts de instalação sem permissão (`allowScripts`, de `@parcel/watcher` e `@swc/core`): **não** aprovar nenhum, pois o build, o lint, o Vitest e o markdownlint funcionaram sem eles no protótipo.

### 4.2 Estrutura de arquivos

```text
.nvmrc                          # 24
.gitignore
README.md
package.json                    # engines.node = "24.x", private, sem license pública
tsconfig.json                   # como o do Hub (strict, bundler, alias @/*)
next.config.ts
eslint.config.mjs
vitest.config.mts               # include tests/unit/**
vitest.build.config.mts         # include tests/build/**
playwright.config.ts
.markdownlint-cli2.jsonc
.github/workflows/ci.yml
messages/pt-BR.json
messages/en.json
public/theme-init.js
src/app/(root)/layout.tsx       # <html lang="pt-BR">, só para a raiz
src/app/(root)/page.tsx         # redirecionamento no cliente
src/app/[locale]/layout.tsx     # <html lang>, fontes, provider, Header, skip link
src/app/[locale]/page.tsx       # Início (placeholder)
src/app/[locale]/projetos/page.tsx
src/app/not-found.tsx           # bilíngue, usa os dois catálogos
src/i18n/routing.ts
src/i18n/request.ts
src/i18n/navigation.ts
src/i18n/detect.ts
src/i18n/languages.ts           # LANGUAGE_NAMES (sem importar next-intl; usado pela raiz e pelo LanguageSwitcher)
src/i18n/keys.ts                # flattenKeys, diffKeys
src/components/Header/{Header.tsx,Header.module.css}
src/components/LanguageSwitcher/{LanguageSwitcher.tsx,LanguageSwitcher.module.css}
src/components/ThemeToggle/{ThemeToggle.tsx,ThemeToggle.module.css}
src/styles/tokens.css
src/styles/global.css
tests/unit/{messages-parity,detect,tokens-contrast,css-tokens-only}.test.ts
tests/unit/helpers/contrast.ts
tests/build/output.test.ts
tests/e2e/{i18n,theme,layout}.spec.ts
```

`.gitignore` cobre: `node_modules/`, `.next/`, `out/`, `test-results/`, `playwright-report/`, `*.tsbuildinfo`, `next-env.d.ts`, `.env*`, `.vercel/`, `/.sdd/kit-evaluation/`, `/.sdd/.pre-fix-backup/`.

`package.json`: `"private": true`, `"license": "UNLICENSED"` (como o Hub), `"engines": { "node": "24.x" }`.

### 4.3 Configuração

`next.config.ts`:

```ts
import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./src/i18n/request.ts");
const nextConfig: NextConfig = { output: "export", trailingSlash: true };
export default withNextIntl(nextConfig);
```

`trailingSlash: true` faz as URLs terminarem em barra (`/pt/`) e cada rota virar `pasta/index.html`, que funciona em qualquer hospedagem estática. A etapa seo-a11y-desempenho deve gerar `canonical` e `hreflang` já com a barra final.

`tsconfig.json` (igual ao do Hub): `strict`, `target ES2022`, `moduleResolution bundler`, `jsx react-jsx`, alias `@/*` para `./src/*`, `include` literal `["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts", ".next/dev/types/**/*.ts"]` (com o `next-env.d.ts` e o `next.config.ts` importando tipos de `next`, os `*.module.css` são reconhecidos; por isso `typecheck` roda `next typegen` antes).

Scripts do `package.json`:

| Script | Comando |
|---|---|
| `dev` | `next dev` |
| `build` | `next build` |
| `start` | `serve out -l 3000` |
| `lint` | `eslint . --max-warnings 0` |
| `lint:md` | `markdownlint-cli2` |
| `typecheck` | `next typegen && tsc --noEmit` |
| `test` | `vitest run` |
| `test:build` | `vitest run --config vitest.build.config.mts` |
| `test:e2e` | `playwright test` |
| `verify` | `npm run lint && npm run lint:md && npm run typecheck && npm test && npm run build && npm run test:build && npm run test:e2e` |

`eslint.config.mjs`: como o do Hub (`eslint-config-next/core-web-vitals` e `/typescript`), mais a regra `{ files: ["src/**/*.tsx"], rules: { "react/jsx-no-literals": ["error", { allowedStrings: ["·", "/"] }] } }` (bloqueia texto visível fixo em JSX; texto vem dos catálogos), ignorando `.next/**`, `out/**`, `node_modules/**`, `next-env.d.ts`, `playwright-report/**`, `test-results/**`. O lint também varre `public/theme-init.js`.

`.markdownlint-cli2.jsonc`: `globs` apenas `README.md` e `docs/**/*.md`; `config: { "MD013": false }` (sem limite de largura de linha); os arquivos de `.sdd/`, `BRIEFING.md` e `discovery.md` ficam fora (têm regras próprias).

`vitest.config.mts`: só `resolve.alias` `@` → `./src` e `test.include: ["tests/unit/**/*.test.ts"]` (sem `globalSetup`, `fileParallelism` nem timeouts do Hub). `vitest.build.config.mts`: mesmo alias, `include: ["tests/build/**/*.test.ts"]`.

`playwright.config.ts`: `testDir: "tests/e2e"`, `testMatch: "**/*.spec.ts"`, só o projeto Chromium, `use.baseURL: "http://localhost:3200"`, `use.locale: "pt-BR"`, `reporter: [["list"]]` (e `html` quando `CI`), `webServer: { command: "npx serve out -l 3200 --no-clipboard", url: "http://localhost:3200/pt/", reuseExistingServer: !process.env.CI, timeout: 60000 }`. O e2e **exige `out/` já construído** (`npm run build`).

### 4.4 i18n

Valores de rota: `pt` e `en`. Idioma do `<html>`: `pt` vira `pt-BR`, `en` vira `en`. Arquivo de mensagens: `pt` usa `pt-BR.json`, `en` usa `en.json`. Os caminhos são os mesmos nos dois idiomas (`/pt/projetos/`, `/en/projetos/`, e depois `sobre` e `contato`); caminhos traduzidos não entram (decisão do dono em 2026-11-25, registrada como Amendment 1 do ADR-006).

**Contracts / interfaces:**

```ts
// src/i18n/routing.ts
import { defineRouting } from "next-intl/routing";
export const routing = defineRouting({ locales: ["pt", "en"], defaultLocale: "pt", localePrefix: "always" });
export type Locale = (typeof routing.locales)[number];
export const HTML_LANG: Record<Locale, string> = { pt: "pt-BR", en: "en" };
export const MESSAGES_FILE: Record<Locale, string> = { pt: "pt-BR", en: "en" };

// src/i18n/languages.ts
export const LANGUAGE_NAMES = { pt: "Português", en: "English" } as const; // nomes próprios, iguais em qualquer idioma; sem imports, para a raiz (client) não puxar o next-intl

// src/i18n/request.ts  (getRequestConfig: hasLocale -> locale ou defaultLocale; messages = import dinâmico de messages/<MESSAGES_FILE>.json)

// src/i18n/navigation.ts
import { createNavigation } from "next-intl/navigation";
export const { Link, usePathname, useRouter, getPathname } = createNavigation(routing);

// src/i18n/detect.ts
export const LOCALE_STORAGE_KEY = "locale";
export function resolveInitialLocale(input: { saved: string | null; languages: readonly string[] }): Locale;
// 1) saved ∈ {"pt","en"} -> saved
// 2) senão, o primeiro item de languages cujo subtag primário (antes do "-", em minúsculas) é "pt" ou "en" -> esse idioma
// 3) senão "pt"

// src/i18n/keys.ts
export function flattenKeys(obj: unknown, prefix?: string): string[];   // chaves aninhadas como "A.b.c", ordenadas
export function diffKeys(a: unknown, b: unknown): { onlyInA: string[]; onlyInB: string[] };
```

`src/app/[locale]/layout.tsx`: `export function generateStaticParams()` retorna os dois idiomas; valida com `hasLocale` (senão `notFound()`); chama `setRequestLocale(locale)`; renderiza `<html lang={HTML_LANG[locale]} className={`${spaceGrotesk.variable} ${inter.variable}`} suppressHydrationWarning>`, com `<head>` contendo `<script src="/theme-init.js" />` precedido de `{/* eslint-disable-next-line @next/next/no-sync-scripts -- precisa bloquear a pintura (sem flash de tema) */}` (o script **não** pode ter `async` nem `defer`), `NextIntlClientProvider`, o link "pular para o conteúdo" (primeiro elemento focável), `Header` e `<main id="conteudo" tabIndex={-1}>` (sem `tabIndex` o foco não vai ao `main`; o `global.css` tira o contorno do `main:focus`). `generateMetadata` devolve `title` de `Metadata.title` (SEO completo é da 007). Cada página também chama `setRequestLocale`.

`src/app/(root)/page.tsx`: componente cliente. No `useEffect`, lê `localStorage.locale` (dentro de `try/catch`), chama `resolveInitialLocale({ saved, languages: navigator.languages })` e faz `window.location.replace(`/${locale}/`)`. Enquanto isso, mostra dois links de `next/link` (`/pt/` e `/en/`, texto de `LANGUAGE_NAMES` de `languages.ts`, ambos com `prefetch={false}`; `<a>` puro é erro de lint `no-html-link-for-pages`), que também servem sem JavaScript, pois o HTML estático já os contém (sem `<noscript>`). O layout `(root)` carrega o mesmo `<script src="/theme-init.js">` (com o mesmo `eslint-disable`) e `global.css`, e o `<html>` dele leva `suppressHydrationWarning`, pois o `theme-init.js` altera `data-theme` nele.

`LanguageSwitcher`: componente cliente com um `<nav aria-label>` (texto de `Common.language.label`) e um `Link` por idioma: `href={pathname}` (do `usePathname` de `navigation.ts`) e `locale={outro}`; mostra o código em maiúsculas (`locale.toUpperCase()`), com `lang` do idioma e `aria-label` de `LANGUAGE_NAMES`; o idioma atual leva `aria-current="true"`; no `onClick` grava `localStorage.locale` (`try/catch`). Alvo de toque ≥ 44 px.

### 4.5 Tema

`src/styles/tokens.css` é a única fonte dos valores. Padrão obrigatório:

```css
:root { /* claro: todos os tokens aqui */ color-scheme: light; }
@media (prefers-color-scheme: dark) {
  :root:not([data-theme="light"]) { /* escuro: só redefine tokens */ color-scheme: dark; }
}
:root[data-theme="dark"] { /* mesmos valores escuros */ color-scheme: dark; }
```

Tokens (de ADR-005 e do protótipo C):

| Token | Claro | Escuro |
|---|---|---|
| `--bg` | `#FFFFFF` | `#0A1220` |
| `--surface` | `#F1F4F8` | `#111C2E` |
| `--ink` | `#0F1B2D` | `#E7ECF4` |
| `--muted` | `#475569` | `#9DB0C8` |
| `--accent` | `#1F3A5F` | `#7FA3DB` |
| `--on-accent` | `#FFFFFF` | `#0A1220` |
| `--line` | `#D5DCE6` | `#223049` |
| `--band` | `#1F3A5F` | `#16294A` |
| `--band-ink` | `#FFFFFF` | `#FFFFFF` |
| `--band-muted` | `#C7D4E6` | `#C7D4E6` |

Uso de cor: `--line` só para divisores decorativos (contraste baixo de propósito); bordas e contornos de controles usam `--accent` (≥ 3:1 sobre `--bg` e `--surface`, WCAG 1.4.11), e dentro da faixa `--band-ink`. Tokens iguais nos dois temas: `--radius: 12px`, `--radius-pill: 999px`, `--space-1..6` (4, 8, 16, 24, 32, 48 px), escala de texto `--text-sm: 0.875rem`, `--text-md: 1rem`, `--text-lg: 1.25rem`, `--text-xl: 1.75rem`, `--text-2xl: clamp(2rem, 1.2rem + 3.4vw, 3.625rem)` (a do protótipo C: texto 16 px, apoio 14 a 15 px, subtítulo 20 px, título 58 px; `--text-2xl` é só para o `h1` do Início), `--font-display: var(--font-space-grotesk, system-ui), system-ui, sans-serif` e `--font-body: var(--font-inter, system-ui), system-ui, sans-serif` (com o valor de reserva dentro do `var()`, pois as variáveis das fontes só existem no `<html>` do layout `[locale]`; na raiz `/` e no 404 vale a fonte do sistema). Razões de contraste já calculadas no levantamento (todas ≥ 4,5): texto/fundo 15,8 a 17,3; texto secundário/fundo 7,6 a 8,5; acento/fundo 7,3 a 11,5; `--on-accent`/acento 7,3 a 11,5; `--band-ink`/faixa 11,5 e 14,5; `--band-muted`/faixa 7,7 e 9,7.

`src/styles/global.css` (importado no layout `[locale]`; o layout `(root)` também o importa): reset mínimo (`box-sizing: border-box`, margem zero), `body { background: var(--bg); color: var(--ink); font-family: var(--font-body); font-size: var(--text-md); line-height: 1.55 }`, `h1, h2, h3 { font-family: var(--font-display) }`, `:focus-visible { outline: 2px solid var(--accent); outline-offset: 3px }` e, dentro da faixa, `.band :focus-visible { outline-color: var(--band-ink) }` (o acento claro é igual à cor da faixa e some nela), `main:focus { outline: none }` (o `main` só recebe foco programático), `@media (prefers-reduced-motion: reduce)` zerando animações e transições, `.visually-hidden` e o estilo do link "pular para o conteúdo" (aparece ao receber foco).

`public/theme-init.js` (síncrono, no `<head>`, arquivo próprio para não depender de CSP): lê `localStorage.theme`; se for `"light"` ou `"dark"`, define `document.documentElement.dataset.theme` com esse valor; se não, **remove** o atributo (assim vale o `prefers-color-scheme` do CSS, inclusive sem JavaScript). Tudo em `try/catch`. Não pode depender de React.

`ThemeToggle`: componente cliente, um único `<button type="button">` que cicla sistema → claro → escuro → sistema. O estado vem de `useSyncExternalStore<"system" | "light" | "dark" | null>` com `subscribe` nos eventos `storage` e `themechange` (evento próprio, disparado em `window` depois de cada mudança), `getSnapshot` lendo `localStorage.theme` (`"light"` e `"dark"` valem; qualquer outra coisa é `"system"`; tudo em `try/catch`) e `getServerSnapshot` devolvendo `null`: com `null` o rótulo é neutro (`Common.theme.label`), o que evita diferença na hidratação. **Não** ler o `localStorage` num `useEffect` com `setState` (a regra `react-hooks/set-state-in-effect` é erro no lint). Ao mudar: grava `localStorage.theme` (`"light"`/`"dark"`) ou remove a chave (`system`), aplica ou remove `data-theme` em `<html>` e dispara `themechange`. Com `system` ativo, o CSS já segue o sistema, sem listener. Texto do botão: `Common.theme.label`, o separador ` · ` (o único literal permitido pela regra `jsx-no-literals`, ou uma template string) e o modo atual (`Common.theme.system|light|dark`), por exemplo "Tema · Escuro"; `aria-label` igual; altura ≥ 44 px.

### 4.6 Catálogos (mesmas chaves em `pt-BR.json` e `en.json`)

```text
Metadata.title
Common.siteName, Common.skipToContent
Common.nav.label, Common.nav.projects
Common.language.label
Common.theme.label, Common.theme.system, Common.theme.light, Common.theme.dark
Home.title, Home.role, Home.status
Projects.title, Projects.status
NotFound.title, NotFound.body, NotFound.home
```

Textos fixos (usados pelos testes), pt-BR / en: `Common.siteName` "Mário Santos" / "Mário Santos"; `Common.skipToContent` "Pular para o conteúdo" / "Skip to content"; `Common.nav.label` "Principal" / "Main"; `Common.nav.projects` "Projetos" / "Projects"; `Common.language.label` "Idioma" / "Language"; `Common.theme.label` "Tema" / "Theme"; `Common.theme.system|light|dark` "Sistema|Claro|Escuro" / "System|Light|Dark"; `Projects.title` "Projetos" / "Projects"; `NotFound.title|body|home` com redação livre do executor, curta, nos dois idiomas (nenhum teste confere o conteúdo; basta existir nas duas línguas). Também: `Metadata.title` = "Mário Henrique Braga Santos · Desenvolvedor Full-Stack / Backend" e "Mário Henrique Braga Santos · Full-Stack / Backend Developer"; `Home.title` = "Mário Henrique Braga Santos" (igual nos dois); `Home.role` = "Desenvolvedor Full-Stack / Backend" / "Full-Stack / Backend Developer"; `Home.status` = "Site em construção." / "Site under construction."; `Projects.status` = "Em construção." / "Under construction.".

A página `not-found` renderiza o próprio `<html lang="pt-BR"><body>` (o `404.html` exportado traz um `<html>` externo e este aninhado no `<body>`; no Chromium o DOM fica com um único `<html lang="pt-BR">` e sem `pageerror`, ver §4), carrega `theme-init.js` como o layout `(root)` (dentro do `<head>` do próprio `<html suppressHydrationWarning>`, medido) e importa `global.css`; usa `next/link` (`prefetch={false}`), importa os dois JSON diretamente e mostra os dois idiomas, cada um num bloco com `lang` próprio: `h1` = `NotFound.title`, `p` = `NotFound.body` e um link para `/{idioma}/` com o texto `NotFound.home` daquele idioma (ela não tem o provider do `next-intl`).

### 4.7 Fontes

`src/app/[locale]/layout.tsx` usa `Space_Grotesk({ subsets: ["latin"], weight: ["500","600","700"], variable: "--font-space-grotesk", display: "swap" })` e `Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" })`, de `next/font/google`. O build baixa as fontes (precisa de rede) e as grava em `out/_next/static/media`; nenhum acesso a `fonts.googleapis.com` ou `fonts.gstatic.com` pode restar no HTML/CSS gerado.

### 4.8 Componentes e placeholders

- `Header`: `<header>` com a marca (link para `/{locale}/`, texto `Common.siteName`), `<nav aria-label={Common.nav.label}>` com o link "Projetos", `LanguageSwitcher` e `ThemeToggle`; quebra em linhas em telas estreitas (≥ 360 px sem rolagem horizontal).
- Início: faixa (`background: var(--band)`, texto `--band-ink`/`--band-muted`) com `h1` = `Home.title`, `Home.role` e `Home.status`. O elemento da faixa leva `className={`band ${styles.hero}`}`: a classe global `band` (usada por `global.css` e pelos testes) mais a do CSS Module.
- Projetos: `h1` = `Projects.title` e `Projects.status`.
- Tamanhos: corpo `--text-md`; `Header`, apoio e rótulos `--text-sm`; `Home.role` `--text-lg`; `h1` de Projetos `--text-xl`; `h1` do Início `--text-2xl`. Títulos (`h1` a `h3`) usam `--font-display`.
- Todo texto visível vem dos catálogos. Nada de cor, raio ou fonte fixos em CSS Modules: só tokens.

### 4.9 Testes

- `tests/unit/messages-parity.test.ts`: `diffKeys(pt, en)` real devolve listas vazias; `diffKeys`/`flattenKeys` testadas com objetos de exemplo (chave só de um lado, aninhamento, ordem).
- `tests/unit/detect.test.ts`: `saved` válido vence; `saved` inválido é ignorado; `["en-US"]` → `en`; `["fr-FR","en-US"]` → `en`; `["pt-PT"]` → `pt`; `["fr"]` e `[]` → `pt`.
- `tests/unit/tokens-contrast.test.ts`: lê `src/styles/tokens.css`, extrai os três blocos; afirma que o bloco `@media` e o bloco `[data-theme="dark"]` têm declarações idênticas; calcula a razão de contraste WCAG (`helpers/contrast.ts`, com uma verificação do próprio cálculo: preto sobre branco = 21) e exige ≥ 4,5 para: `ink/bg`, `ink/surface`, `muted/bg`, `muted/surface`, `accent/bg`, `accent/surface`, `on-accent/accent`, `band-ink/band`, `band-muted/band`, nos dois temas.
- `tests/build/output.test.ts` (exige `out/`): existem `out/index.html`, `out/pt/index.html`, `out/en/index.html`, `out/pt/projetos/index.html`, `out/en/projetos/index.html`, `out/404.html`, `out/theme-init.js` e ao menos um `.woff2` em `out/_next/static/media`; `lang="pt-BR"` em `pt`, `lang="en"` em `en`; nenhum arquivo `.html`, `.css`, `.js` ou `.txt` de `out/` contém `fonts.googleapis.com` ou `fonts.gstatic.com`; e nenhum `.html` ou `.css` tem URL externa (`http://` ou `https://`) em atributo `src`, `href` ou `action`, nem em `url(...)`. **Não** varrer hosts genéricos dentro de `.js`: os chunks do React e do Next trazem strings com `react.dev`, `nextjs.org`, `github.com` e `w3.org` (medido no protótipo).
- `tests/unit/css-tokens-only.test.ts`: percorre `src/**/*.module.css` e `src/styles/global.css` e falha se houver cor literal (`#rgb`, `#rrggbb`, `rgb(`, `hsl(`, `oklch(`), `font-family` sem `var(`, `border-radius` em `px` ou `font-size` que não seja `var(--text-...)` ou `inherit`, ou `color`/`background`/`border-color` que não seja `var(--...)`, `inherit`, `currentColor` ou `transparent`; `src/styles/tokens.css` é a única exceção. Casos de exemplo testam o próprio detector.
- `tests/e2e/i18n.spec.ts` (Chromium, site em `out/` via `serve`): `/` com `locale: "pt-BR"` termina em `/pt/`; com `locale: "en-US"` termina em `/en/`; com `localStorage.locale = "en"` e navegador pt-BR termina em `/en/`; no `/pt/projetos/` o switcher leva a `/en/projetos/` e grava `localStorage.locale = "en"`; `<html lang>` é `pt-BR` e `en`; `/xx/` responde 404, mostra links para `/pt/` e `/en/`, tem `document.documentElement.lang === "pt-BR"`, exatamente um elemento `html` no DOM, nenhum `pageerror` e nenhum `console.error`, exceto "Failed to load resource" (o 404 do próprio documento e, se houver, de arquivos `__next.*.txt` do prefetch do `next/link`, que o `serve` devolve sem efeito na navegação); no build de produção o React emite "Minified React error" sem a palavra "hydration", por isso o filtro é pelo tipo da mensagem e não por palavra. Também confere o conteúdo mínimo: `Header` com a marca, o link "Projetos", os dois links de idioma (o atual com `aria-current="true"`, ambos com `lang`) e o botão de tema; Início com `h1` "Mário Henrique Braga Santos" dentro da faixa (`.band`).
- `tests/e2e/theme.spec.ts`: com `colorScheme: "dark"` e sem escolha salva, o fundo do `body` é `rgb(10, 18, 32)`; com `colorScheme: "light"`, `rgb(255, 255, 255)`; **sem flash**: com `localStorage.theme = "dark"` (via `addInitScript`), sistema claro e todo o JavaScript abortado com `page.route("**/_next/static/**/*.js", route => route.abort())` (o glob `/_next/static/**` sem `.js` aborta também o CSS e deixa o fundo transparente), o fundo ainda é `rgb(10, 18, 32)` e `data-theme="dark"`; inverso com `"light"` e sistema escuro; o botão cicla sistema → claro → escuro → sistema, grava e remove `localStorage.theme` e a escolha sobrevive a `reload`; as fontes estão aplicadas: depois de `document.fonts.ready`, `[...document.fonts].some(f => f.family.includes("Inter") && f.status === "loaded")` e o mesmo para `"Space Grotesk"` são verdadeiros em `/pt/` (`document.fonts.check` sozinho não serve: devolve verdadeiro também sem face carregada), e o `font-family` calculado do `h1` começa pela família do Space Grotesk.
- `tests/e2e/layout.spec.ts`: com viewport 360 × 740, em `/pt/`, `/en/` e `/pt/projetos/`, `document.documentElement.scrollWidth <= window.innerWidth` (sem rolagem horizontal); um `Tab` a partir do topo foca o link "pular para o conteúdo" e `Enter` leva o foco ao `main#conteudo` (`document.activeElement.id === "conteudo"`, verificado no protótipo com `tabIndex={-1}`); o botão de tema e cada link do `LanguageSwitcher` têm altura renderizada ≥ 44 px.
- Cada teste é determinístico, sem depender de rede além do que o build já baixou.

### 4.10 CI e deploy

`.github/workflows/ci.yml`: `permissions: contents: read`; gatilho `push` e `pull_request`; um job em `ubuntu-latest`; `actions/checkout`, `actions/setup-node` com `node-version-file: .nvmrc` e `cache: npm`; `npm ci`; `npm run lint`; `npm run lint:md`; `npm run typecheck`; `npm test`; `npm run build`; `npm run test:build`; `npx playwright install --with-deps chromium`; `npm run test:e2e`; em falha, `actions/upload-artifact` do `playwright-report/`. Versões atuais conferidas em 2026-11-25: `actions/checkout` v7.0.1, `actions/setup-node` v7.1.0, `actions/upload-artifact` v7.0.2 (usar a tag maior, por exemplo `@v7`).

Deploy de preview: projeto na Vercel ligado ao repositório GitHub, preset Next.js (exportação estática), Node 24.x (vem de `engines`), sem variáveis de ambiente, sem `vercel.json`. É ação do dono (ou do executor com a CLI, se o dono pedir).

---

## 5. Acceptance criteria

See evals.md.

---

## 6. Risks / watch points

- **Node:** a máquina tem Node 25.2.0 e o `fnm` só lista `system`. O executor instala e usa o Node 24 (`fnm install 24` e `fnm use`) antes de `npm ci`. **Não há plano B no Node 25:** o Vitest 5.1.2 não o aceita (`engines`), e a D-001 manda Node 24. Se o Node 24 não puder ser instalado, parar e avisar o dono.
- **Cópia limpa:** `npm run verify` (E-002, E-018) é provado numa cópia sem artefatos gerados: copiar para um diretório temporário a saída de `git ls-files -co --exclude-standard` (sem `node_modules`, `.next`, `out`, `next-env.d.ts`), rodar `npm ci` e `npm run verify` lá. Só rodar na pasta de trabalho pode esconder dependência de arquivo gerado.
- **Prefetch no 404:** o `next/link` pede `__next.*.txt` que o `serve` não encontra (404 no console, sem efeito na navegação). Não testar "console sem erros" de forma genérica; os testes filtram esse caso (spec §4.9). Os links da raiz e do `not-found` já usam `prefetch={false}`; o filtro do teste cobre o caso residual. Na Vercel o comportamento não foi medido: registrar se aparecer.
- **CSP:** o export estático gera scripts inline diferentes por página; hash não serve. A etapa seo-a11y-desempenho decide entre `script-src 'self' 'unsafe-inline'` (com as demais diretivas rígidas) e um passo de build que gere hashes por rota. Por isso `theme-init.js` é um arquivo próprio.
- **Hidratação:** `data-theme` é alterado antes do React hidratar; por isso `<html suppressHydrationWarning>`. O rótulo do `ThemeToggle` só reflete o estado depois de montar.
- **`next/font/google` precisa de rede no build.** Sem rede o build falha ou usa fonte de fallback; registrar se ocorrer. O Vercel e o GitHub Actions têm rede.
- **npm `allowScripts`:** não aprovar scripts de instalação; se o build exigir algum, registrar qual e por quê.
- **Placeholders:** `/[locale]/projetos/` e o texto de Início são provisórios e serão substituídos nas etapas paginas-base e projetos; não investir em acabamento.
- **Segredos:** nenhum arquivo `.env` ou chave é criado; não copiar nada do Hub além de configuração pública.
- **Ações externas:** criar o repositório remoto (privado, conta `MarioHBS`), fazer push e ligar a Vercel dependem do dono. O executor só faz com autorização explícita na hora, e não faz commit sem pedido.

### To measure before implementing

| Measurement | Owner | When | Outcome |
|---|---|---|---|
| `fnm install 24` funciona e `node -v` mostra v24.x | executor | antes da tarefa 1 | |
| `npm view` das versões da tabela 4.1 não mudou de forma incompatível | executor | antes da tarefa 1 | |
| Dono autoriza criar o repositório privado `MarioHBS/portfolio` e ligar a Vercel | dono | antes das tarefas 14 e 15 | |
