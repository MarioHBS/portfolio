# Spec — Stage 008: seo-a11y-desempenho

- **Status:** locked
- **Locked-by-audit:** round 3 · 2026-12-09 · fixed 2/7 · dismissed 0
- **Created:** 2026-12-08
- **Origin:** escopo-original
- **Depends on:** 001 a 007 · **Enables:** publicacao
- **Touches:**
  - paths: `src/app/**`, `src/components/**`, `src/content/**`, `src/i18n/**`, `messages/**`, `public/**`, `scripts/**`, `tests/**`, `.github/workflows/**`, `vercel.json`, `lighthouserc.cjs`, `package.json`, `package-lock.json`, `playwright.config.ts`, `.gitignore`, `eslint.config.mjs`, `.env.example`, `README.md`, `docs/**`
  - sequences: none
  - runtime: `dev-server` (portas 3200 a 3202 e 3210), projeto `portfolio` na Vercel, repositório `MarioHBS/portfolio`
  - stability-sensitive: yes
- **Supersedes (partially):**
  - 006 (E-003), D-002 (ADR-008, Amendment 1) e Q-010: o nome acessível dos botões de idioma passa a "PT – Português", "EN – English" e "EO – Esperanto" (WCAG 2.5.3). Escolha do dono em 2026-12-08. O texto visível não muda.
  - `tests/build/output.test.ts` (teste de terceiros): `href` absoluto passa também em canonical e hreflang do próprio site (§4.2).

---

## 1. Embedded context

### Relevant locked decisions

- D-001: Next.js 16.4.6 (App Router), `output: "export"`, `trailingSlash: true`, TypeScript estrito, Node 24. Exportação estática não tem `headers()`, redirects nem proxy.
- D-002: rotas `/pt`, `/en`, `/eo`; `<html lang>` `pt-BR`, `en`, `eo`; a raiz `/` redireciona no cliente. Mesmas chaves nos três `messages/*.json`.
- D-005: Vercel, deploy por push, preview por branch, cabeçalhos de segurança em `vercel.json`.
- D-007: cores e fontes só de `src/styles/tokens.css` (`--band` `#1f3a5f`, `--band-ink` `#ffffff`, `--font-display`).
- D-009: repositório privado até a publicacao.
- D-010: Vitest, Playwright, Lighthouse no CI, ESLint, markdownlint.
- D-011: sem cookies de rastreio, analytics invasivo nem scripts de terceiros por padrão.
- D-012: `SITE_CONSERVATIVE_MODE=true` omite os projetos com `hideWhenConservative`, lido no build por `isConservativeMode` (`src/content/mode.ts`).
- D-013 (nova, Q-008, dono em 2026-12-08): medir visitas com Vercel Web Analytics, sem cookies, servido pelo próprio domínio, só em build na Vercel e declarado no rodapé.
- Constitution §8: ação externa só com autorização do dono, na hora, seguindo a skill `acao-externa`. Deployment Protection em "All Deployments" até a publicacao.

### What already exists

- `src/app/[locale]/layout.tsx`: `generateMetadata` só define `title` (`default` = `Metadata.title`, `template` = `%s · Common.siteName`). Renderiza `ThemeScript`, `Header`, `main#conteudo`, `Footer`.
- `src/app/(root)/layout.tsx` e `page.tsx` (cliente): raiz, **sem `<title>`**.
- `src/app/not-found.tsx`: 404 com `<html>` próprio, três idiomas lidos de `messages/`, **sem `<title>`**.
- `src/app/[locale]/projetos/[slug]/page.tsx`: slugs de `loadProjects(locale)` com `featured`; sem projeto, exporta a sentinela `_vazio` (conteúdo de 404, `noindex`).
- `src/app/cv/[file]/route.ts`: route handler estático dos PDFs.
- `src/components/LanguageSwitcher/LanguageSwitcher.tsx`: texto `PT|EN|EO`, `aria-label={LANGUAGE_NAMES[locale]}`.
- `src/components/Footer/Footer.tsx`: servidor; copyright, GitHub, LinkedIn.
- `src/components/ThemeScript/ThemeScript.tsx` carrega `public/theme-init.js`.
- `scripts/build-variant.mjs`: variantes `fixture` (`out-fixture`), `fixture-conservative`, `real-conservative` (`out-conservative`).
- `playwright.config.ts`: serve `out` (3200), `out-fixture` (3201), `out-fixture-conservative` (3202).
- `tests/e2e/layout.spec.ts`: rolagem a 360 px em 5 rotas, skip link, alvos de 44 px.
- `.github/workflows/ci.yml`: espelha o `npm run verify`.
- Não existem: `vercel.json`, favicon, `sitemap`, `robots`, `description`, canonical, hreflang, Open Graph.
- Vercel: projeto `mariohbs-projects/portfolio`, preset Next.js, **Node 26.x**, não ligado ao GitHub (constatado na 001), um deploy de produção da 001 (placeholder). Proteção "All Deployments" ativa: `curl` deu 302 no domínio de produção e no endereço do deploy em 2026-12-08.

### Measured baseline (2026-12-08, build local de `develop`, Node 24.22.3)

- Lighthouse celular (CLI 13.7.0) em `/pt/`, `/pt/projetos/`, `/pt/projetos/fiado/`, `/eo/sobre/`, `/pt/contato/`: desempenho 95 a 100, acessibilidade 100, boas práticas 96, SEO 90 a 91. Com `lhci` o desempenho oscilou de 79 a 98 na mesma máquina (TBT instável), por isso vale a mediana de 3.
- Boas práticas perde pontos por erro no console: `/favicon.ico` 404 e arquivos `__next.$d$locale.*.__PAGE__.txt` 404. O segundo é defeito do Next no build em **Windows** (`export/index.js` troca só `/` por `.`, e `path.relative` devolve `\`); em Linux (Vercel, CI) não ocorre por construção, a confirmar no preview.
- SEO perde por falta de `meta description`.
- axe (WCAG 2.x A/AA), claro e escuro, 360 e 1280 px: duas violações, `label-content-name-mismatch` (3 botões de idioma, em toda página) e `document-title` (404). Sem rolagem horizontal.
- HTML exportado (31 arquivos): 3 a 8 scripts inline por página, 119 conteúdos distintos; nenhum `<style>`; 93 atributos `style="color:transparent"` em `<img>` (`next/image`); nenhum recurso carregado de outro host.
- CI: `gh run list` não devolve nenhuma execução; a conta estava com as Actions bloqueadas.

### Logical links

- Consome: rotas e `loadProjects` (004), três idiomas (006), PDFs e modo conservador (003, 007), E-020 e E-021 pendentes da 001.
- Entrega à publicacao: `SITE_URL` para o domínio próprio, cabeçalhos, sitemap, medição de visitas e preview por branch.

---

## 2. Stage goal

Deixar o site encontrável (metadados, sitemap, robots), sem violações automáticas de WCAG 2.2 AA, com Lighthouse ≥ 90 vigiado por script, com cabeçalhos de segurança e contagem de visitas sem cookies, e com preview por branch na Vercel.

---

## 3. Scope

**Included:** §4.1 a §4.10.

**Frozen-scope gate:** depois de `locked`, nada fora desta seção entra sem emenda registrada.

**Explicitly out of scope:**

- domínio próprio (Q-002), voltar para "Standard Protection", push em `main` e deploy de produção;
- abrir o repositório e varrer o histórico;
- corrigir o defeito do Next no Windows (é do Next; o `report.md` o registra);
- JSON-LD, imagem Open Graph por página ou por idioma, eventos personalizados de analytics: descartados, sem linha no backlog;
- mudança visual além do que a acessibilidade exigir.

---

## 4. Technical detail

### 4.1 Endereço do site — `src/content/site-url.ts`

`resolveSiteUrl(env = process.env): string`, sem barra final. Variável vazia depois de `trim` conta como ausente. Nesta ordem:

1. `SITE_URL` (após `trim`): precisa ser `https://host` (ou `http://localhost[:porta]`), sem caminho, consulta ou fragmento; uma barra final é removida; outro valor lança erro.
2. `VERCEL_PROJECT_PRODUCTION_URL`: devolve `https://<valor>`.
3. `VERCEL === "1"` sem nenhum dos dois: lança erro (preview nunca publica endereço local).
4. Senão, `http://localhost:3000`.

Documentar `SITE_URL` em `.env.example`. A publicacao definirá `SITE_URL` com o domínio escolhido.

### 4.2 Metadados — `src/i18n/metadata.ts`

`pageMetadata({ locale, path, title, description }): Promise<Metadata>` (carrega por dentro `getTranslations` e `loadSite`), em que `path` é `/`, `/projetos/`, `/sobre/`, `/contato/` ou `/projetos/<slug>/`. A fusão de metadados do Next é rasa, então a função devolve os objetos completos:

- `title` (omitido no Início, que usa o `default`) e `description`;
- `alternates.canonical` = `/<locale><path>`;
- `alternates.languages`: `pt-BR`, `en`, `eo` e `x-default` (`/` quando `path` é `/`; senão `/pt<path>`);
- `openGraph`: `type: "website"`, `title` (o da página ou `Metadata.title`), `description`, `url` (= canonical), `siteName` (`Common.siteName`), `locale` (`pt_BR`, `en_US`, `eo`), `images` (`/og.png`, 1200 × 630, `alt` = `home.name`);
- `twitter.card: "summary_large_image"`.

`metadataBase: new URL(resolveSiteUrl())` nos dois layouts. O Next resolve os caminhos relativos e respeita a barra final (`trailingSlash`); o teste confere a string exata.

Cada `page.tsx` de `[locale]` exporta `generateMetadata` com:

| Página | `description` |
|--------|---------------|
| Início | `home.positioning` (`content/site`) |
| Estudo de caso | `project.summary` |
| Projetos, Sobre, Contato | `Metadata.description.{projects,about,contact}` |

Sentinela `_vazio`: continua sem metadados próprios.

Teste de terceiros (`tests/build/output.test.ts`): hoje reprova todo `href="http..."` fora de um `<a>` seguro. Passa a aceitar também `<link rel="canonical">` e `<link rel="alternate">` cuja origem seja a do site daquela saída: `resolveSiteUrl()` em `out`, `https://exemplo.test` nas três variantes. Qualquer outro caso continua reprovando.

Raiz (`(root)/layout.tsx`): é o endereço que vai no currículo e no LinkedIn, e o robô de prévia não segue o redirecionamento, então leva os mesmos metadados do Início em pt-BR (`title` = `Metadata.title`, `description`, `languages`, `openGraph`, `twitter`), com `canonical` e `og:url` `/`. 404 (`not-found.tsx`): `<title>` = `NotFound.title` de pt-BR + ` · ` + `Common.siteName`.

Textos novos (rascunho; o dono aprova antes do commit):

| Chave | pt-BR | en | eo |
|-------|-------|----|----|
| `Metadata.description.projects` | Projetos de Mário Santos, com estudos de caso e decisões técnicas explicadas. | Mário Santos' projects, with case studies and explained technical decisions. | Projektoj de Mário Santos, kun kazesploradoj kaj klarigitaj teknikaj decidoj. |
| `Metadata.description.about` | Trajetória, forma de trabalhar e tecnologias de Mário Santos, com os projetos que as comprovam. | Mário Santos' timeline, way of working and technologies, with the projects that prove them. | Kronologio, labormaniero kaj teknologioj de Mário Santos, kun la projektoj, kiuj ilin pruvas. |
| `Metadata.description.contact` | Como falar com Mário Santos: e-mail e perfis profissionais. | How to reach Mário Santos: email and professional profiles. | Kiel kontakti Mário Santos: retpoŝto kaj profesiaj profiloj. |
| `Common.footer.analytics` | As visitas são contadas sem cookies, pelo Vercel Web Analytics. | Visits are counted without cookies, by Vercel Web Analytics. | Vizitoj estas kalkulataj sen kuketoj, per Vercel Web Analytics. |
| `Common.footer.analyticsDetails` | O que é coletado | What is collected | Kio estas kolektata |

### 4.3 Sitemap, robots, ícone e imagem

- `src/content/routes.ts`: `listPaths(locale)` devolve `/`, `/projetos/`, `/sobre/`, `/contato/` e `/projetos/<slug>/` de cada projeto `featured` de `loadProjects` (logo, respeita o modo conservador).
- `src/app/sitemap.ts` (`export const dynamic = "force-static"`): uma entrada por idioma e caminho, URL absoluta com `resolveSiteUrl()`, com `alternates.languages` iguais aos de §4.2. Fora: `/`, `/cv/*`, 404, `_vazio`.
- `src/app/robots.ts` (`force-static`): `User-agent: *`, `Allow: /`, `Sitemap: <site>/sitemap.xml`.
- `src/app/icon.svg`: quadrado `#1f3a5f` com "MS" em branco.
- `public/og.png`: gerado uma vez por `scripts/gerar-og.mjs` (Playwright abre `/pt/` do build servido, troca o corpo por um cartão com `--band`, `--band-ink` e `--font-display`, e captura 1200 × 630). O próprio script sobe `serve out -l 3210`, usa `colorScheme: "light"` e encerra o servidor ao fim. Texto: `home.name` e `home.title` de `content/site/en.json`. Até 150 KB, versionado.

### 4.4 Acessibilidade

- `LanguageSwitcher`: `aria-label={`${locale.toUpperCase()} – ${LANGUAGE_NAMES[locale]}`}`.
- Título do 404 e da raiz (§4.2).
- `tests/e2e/a11y.spec.ts`, com `@axe-core/playwright` (dev), tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`, `wcag22aa`:
  - rotas: o `pathname` de cada `<loc>` de `out/sitemap.xml` (a origem do arquivo é outra), mais `/404.html` e `/` (esta com os pedidos `**/_next/**/*.js` bloqueados, para não redirecionar);
  - claro e escuro (`colorScheme`), a 360 × 740 e 1280 × 800;
  - zero violações; nenhuma regra desligada sem emenda.
- Rolagem horizontal a 360 px em todas as rotas do sitemap.
- Teclado em `/pt/`, `/pt/projetos/`, `/pt/projetos/fiado/`, `/pt/contato/`: `Tab` alcança todo link, botão e campo visível, e cada um focado tem `outline` visível. Um grupo de rádios (filtros de Projetos) é uma só parada de `Tab`; as outras opções são alcançadas por setas, com foco visível.
- `reducedMotion: "reduce"`: nenhum elemento com `transition-duration` ou `animation-duration` maior que zero.

### 4.5 Contagem de visitas

- Dependência `@vercel/analytics` ^2.0.1. `<Analytics />` de `@vercel/analytics/next` no fim do `<body>` de `[locale]/layout.tsx`. Raiz e 404 não contam.
- `src/content/analytics.ts`: `isAnalyticsEnabled(env = process.env)` é `true` quando `VERCEL === "1"` ou `SITE_ANALYTICS === "true"`. Sem isso, nem o componente nem a nota são renderizados (em `npm run dev` o pacote carregaria um script de `va.vercel-scripts.com`). `SITE_ANALYTICS` existe só para teste e vai documentada como tal em `.env.example`; não é definida na Vercel. Os textos do catálogo continuam serializados nos `<script>` do HTML mesmo com a contagem desligada.
- Rodapé: quando ligado, `Common.footer.analytics` e o `ExternalLink` `Common.footer.analyticsDetails` para `https://vercel.com/docs/analytics/privacy-policy`.
- Verificado no pacote 2.0.1: em produção o script vem do mesmo domínio (`/_vercel/insights/script.js` ou o caminho que a Vercel injeta no build em `NEXT_PUBLIC_VERCEL_OBSERVABILITY_*`), então `script-src 'self'` e `connect-src 'self'` bastam.
- Limites do plano Hobby (documentação da Vercel): 50 mil eventos por mês e janela de consulta de 1 mês.
- `build-variant.mjs` passa a fixar, em toda variante, `VERCEL=""`, `VERCEL_PROJECT_PRODUCTION_URL=""`, `SITE_URL="https://exemplo.test"` e `SITE_ANALYTICS` (`"true"` só em `fixture`). Os e2e da fixture respondem `**/_vercel/**` com um stub.

### 4.6 Cabeçalhos — `vercel.json`

`installCommand: "npm ci"` e, em `source: "/(.*)"`:

| Cabeçalho | Valor |
|-----------|-------|
| `Content-Security-Policy` | `default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self'; style-src-attr 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=()` |

`script-src` usa `'unsafe-inline'` porque os scripts inline do export mudam por página e por build (119 distintos), o que inviabiliza hashes fixos em `vercel.json`.

`tests/e2e/csp.spec.ts` lê `vercel.json`, acrescenta os cabeçalhos às respostas com `page.route` (sem `upgrade-insecure-requests`, que não faz sentido em `http://localhost`) e exige zero eventos `securitypolicyviolation` em todas as rotas do sitemap, na troca de tema, no filtro de projetos, na troca de idioma e na navegação interna. Roda também contra `out-fixture` (com analytics e stub), lendo as rotas de `out-fixture/sitemap.xml`. O script real só é conferido no preview (§4.10).

Efeito esperado: a barra de ferramentas que a Vercel injeta em previews (`vercel.live`) fica bloqueada.

### 4.7 Lighthouse

- `@lhci/cli` (dev). `lighthouserc.cjs`: `collect.staticDistDir: "out"`, `chromePath` = `chromium.executablePath()` do Playwright, `numberOfRuns: 3`, URLs `/pt/`, `/en/`, `/eo/sobre/`, `/pt/projetos/`, `/pt/projetos/fiado/`, `/pt/contato/`; `assert`: `minScore: 0.9`, `aggregationMethod: "median"`, nas categorias `performance`, `accessibility`, `best-practices`, `seo`; perfil padrão (celular).
- `upload.target: "filesystem"` com `outputDir: ".lighthouseci/reports"` (sem isso os relatórios cairiam na raiz do repositório). **Nunca** `temporary-public-storage`, que publica o relatório.
- Script `test:lighthouse` (`lhci autorun`), no fim do `verify` e no `ci.yml`. `.lighthouseci/` entra no `.gitignore` e nos ignorados do ESLint.
- Mede o build local, sem analytics nem compressão da Vercel. O preview protegido não é medido por Lighthouse; a medição na produção é da publicacao.

### 4.8 Documentação

`README.md`: variáveis (`SITE_URL`, `SITE_ANALYTICS`), `test:lighthouse` e onde ver as visitas.

### 4.9 Ações externas

Todas seguem a skill `acao-externa`. Estar aqui não autoriza. Ordem: X0 (se preciso), X1, X2, X3, X4. Nenhuma usa `vercel link`, que alteraria o `.env.local` do dono.

| Id | Passo exato | Efeito real | O que fica público | Reversão |
|----|-------------|-------------|--------------------|----------|
| X0 | Só se estiver desligada. Dono: painel → Settings → Environment Variables → marcar **Automatically expose System Environment Variables** → Save | O build passa a receber `VERCEL`, `VERCEL_PROJECT_PRODUCTION_URL` e as demais variáveis de sistema; vale no próximo build | Nada | Desmarcar |
| X1 | Dono: painel do projeto → Analytics → **Enable** | Cria as rotas de coleta a partir do próximo deploy; grátis no Hobby; ao passar do limite a coleta pausa, sem cobrança | Nada | Desligar no mesmo painel |
| X2 | Dono: painel → Settings → General → Node.js Version → **24.x** → Save | Vale no próximo build | Nada | Voltar a 26.x |
| X3 | Dono: painel → Settings → Git → Connect Git Repository → `MarioHBS/portfolio` | O app da Vercel no GitHub ganha acesso ao repositório; a partir daí todo push gera deploy (`main` = produção). Não se espera deploy no ato de ligar (não verificado) | Nada, com "All Deployments" ativa | Settings → Git → Disconnect |
| X4 | `git push -u origin etapa-008-seo-a11y-desempenho` | Envia a branch com todo o histórico, inclusive os commits da `develop` ainda não enviados (13 em 2026-12-08, das etapas 006 e 007, com os PDFs do currículo); gera preview; dispara o CI se as Actions estiverem liberadas | Nada: preview protegido, repositório privado | Apagar a branch remota e o deploy (remoção: confirmação separada). O que foi enviado ao GitHub não se considera apagado |

Antes de X0: conferir no painel se a opção está marcada. Antes de X4: a evidência de X0 a X3 já registrada e commitada, `git status` limpo e `npm run verify` verde. Cada novo push (correção vista no preview) pede nova autorização. Depois de cada ação, medir e registrar no `todo.md`; depois de X3 e X4, repetir o `curl` da proteção, e depois de X3 o `vercel ls portfolio`.

### 4.10 Conferência no preview

Em navegador de desktop logado na Vercel, com as ferramentas de desenvolvedor abertas (o dono, ou o executor pelo navegador do dono se ele permitir):

1. Navegar entre as páginas, filtrar projetos, trocar tema e idioma: zero violações de CSP no console, fora as de `vercel.live`; nenhum 404 de `__PAGE__.txt`.
2. Rede: o script de analytics responde 200 e o envio da visita sai para o próprio domínio.
3. O `<link rel="canonical">` não aponta para `localhost`; a nota de visitas aparece no rodapé.
4. Console: `fetch(location.href).then(r => console.log([...r.headers].filter(([k]) => /content-security|x-content|referrer|permissions/.test(k))))` mostra os 4 cabeçalhos da §4.6.

---

## 5. Acceptance criteria

See evals.md.

---

## 6. Risks / watch points

- **Desempenho instável na máquina local:** mediana de 3; se ficar abaixo de 90, investigar o TBT antes de mexer no limite. O limite não muda sem o dono.
- **Teste intermitente** "clicar em Projetos leva a /pt/projetos/" (007): pode ter relação com o 404 dos arquivos de pré-carregamento no Windows. Observar; se repetir, registrar no report.
- **CSP e o PDF:** o botão usa `download`; conferir no preview que o currículo baixa e abre.
- **CI:** se a conta do GitHub continuar bloqueada, registrar `[!]` e levar à publicacao. Não é motivo para parar a etapa.
- **Visitas de preview** contam como visitas do ambiente Preview; as do dono entram na contagem.

### To measure before implementing

| Measurement | Owner | When | Outcome |
|-------------|-------|------|---------|
| A opção que expõe as variáveis de sistema no build está marcada? Se não, X0 | dono | antes de X4 | |
| Ligar o Git não dispara deploy da `main` antiga (`vercel ls`) | executor | logo após X3 | |
| O plano Hobby aceita o deploy desses commits (o preview não fica bloqueado) | executor | após X4 | |
| O `.env.local` não define `SITE_URL`, `SITE_ANALYTICS` nem `VERCEL*` (o `next build` o carrega e o Vitest não); conferir só os nomes | executor | antes da tarefa 10 | Em 2026-12-09 só há `SITE_CONSERVATIVE_MODE` |
| `lhci` no `ubuntu-latest` sobe o Chromium; se falhar por sandbox, `chromeFlags: "--no-sandbox"` só quando `CI` estiver definido | executor | quando o CI rodar | |
| `src/app/icon.svg` é ligado nas três árvores (`[locale]`, raiz, 404); se não, declarar `metadata.icons` nas que faltarem | executor | no primeiro build | |
