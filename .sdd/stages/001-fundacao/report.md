# Report — Stage 001: fundacao

- **Started:** 2026-11-25 · **Closed:** 2026-11-26
- **Spec:** `spec.md` · **Final status:** done, com divergências (§7)
- **Locked-by-audit:** round 4 · 2026-11-25 · fixed 3/8 · dismissed 0. A auditoria não modelou dois efeitos externos que só apareceram na implementação: o primeiro deploy de um projeto na Vercel vira produção pública, e a conta do GitHub estava com as Actions bloqueadas. Os dois ficaram na spec só como premissas não testadas do dono.

---

## 1. What was delivered

O esqueleto do site: Next.js 16 (App Router) com `output: "export"` e `trailingSlash: true`, TypeScript estrito e Node 24. i18n pt/en com rotas `/pt/` e `/en/`, raiz `/` que redireciona no cliente e troca de idioma que preserva a rota. Tema claro, escuro e sistema, sem flash (`public/theme-init.js`). Tokens da direção C, com Inter e Space Grotesk autohospedadas. `Header`, `LanguageSwitcher`, `ThemeToggle`, Início e Projetos como placeholders e 404 bilíngue. ESLint, `tsc`, Vitest, Playwright e markdownlint reunidos em `npm run verify`. Workflow de CI e repositório privado `MarioHBS/portfolio`.

Não há CI verde nem preview na Vercel: ver §7.

## 2. Ground-truth verification

| Claimed artifact | How it was verified | OK? |
|------------------|---------------------|-----|
| Arquivos da spec §4.2 (src, tests, messages, public, configs) | `git ls-files` e leitura do disco em 2026-11-26 | yes |
| `npm run verify` verde em Node 24 | Reexecutado em 2026-11-26 no fechamento, `node -v` = v24.22.3; saída em `checklist.md` cenário 6 | yes |
| `.gitignore` | `git check-ignore -v` nos 11 caminhos; nenhum segredo em `git ls-files` | yes |
| `.github/workflows/ci.yml` | Leitura: 7 passos, `node-version-file: .nvmrc`, `permissions: contents: read`, tags `@v7` existentes (checkout 7.0.1, setup-node 7.1.0, upload-artifact 7.0.2) | yes |
| Repositório remoto privado | `gh repo view` = PRIVATE; `origin/main` = `aa20933` | yes |
| Execução do CI | `gh run list` vazio e `actions/runs` com `total_count: 0`; `gh workflow run` devolveu HTTP 422 "Actions has been disabled for this user". O workflow está `active` e as Actions do repositório estão habilitadas | **no** (§7, item 4) |
| Projeto na Vercel | `vercel project inspect`: `mariohbs-projects/portfolio`, preset Next.js, Node 26.x; a API mostra `link: null` | partial (§7, itens 2 e 3) |
| Deploy na Vercel | `vercel ls`: um único deploy, ambiente Production. `curl`: 200 em `/`, `/pt/`, `/en/` e `/*/projetos/`; `robots.txt` e `sitemap.xml` 404; sem `X-Robots-Tag`; o endereço do deploy responde 302 | existe, mas é de produção (§7, item 1) |

## 3. Artifacts created/changed

- `package.json` (engines 24.x; scripts `lint`, `lint:md`, `typecheck` = `next typegen && tsc --noEmit`, `test`, `test:build`, `test:e2e`, `verify`), `package-lock.json`, `.nvmrc`, `.gitignore`, `README.md`
- `next.config.ts`, `tsconfig.json`, `eslint.config.mjs` (`--max-warnings 0`, `react/jsx-no-literals`), `vitest.config.mts`, `vitest.build.config.mts`, `playwright.config.ts` (serve `out/` na porta 3200), `.markdownlint-cli2.jsonc`
- `src/i18n/{routing,request,navigation,detect,keys,languages}.ts` e `messages/{pt-BR,en}.json`
- `src/styles/{tokens,global}.css` (três blocos: claro, `@media` escuro e `[data-theme="dark"]`) e `public/theme-init.js`
- `src/components/{Header,LanguageSwitcher,ThemeToggle}/*`; `src/app/(root)/*`, `src/app/[locale]/{layout,page}.tsx`, `src/app/[locale]/projetos/page.tsx`, `src/app/not-found.tsx`
- `tests/unit/{messages-parity,detect,tokens-contrast,css-tokens-only}.test.ts` e `helpers/`; `tests/build/output.test.ts`; `tests/e2e/{i18n,theme,layout}.spec.ts`
- `.github/workflows/ci.yml`

## 4. Acceptance criteria vs evidence

- [x] E-001 a E-019 e E-022 a E-024 — *evidence:* `checklist.md`, cenários 1 a 6
- [!] E-020 — bloqueada pela conta do GitHub (§7, item 4)
- [!] E-021 — não cumprida como escrita (§7, itens 1, 2, 3 e 5)

## 5. Local decisions made during implementation

- `typecheck` roda `next typegen` antes do `tsc`; o e2e serve `out/` com `serve` na porta 3200; `workflow_dispatch` entrou no CI (`aa20933`).
- O deploy da Vercel foi feito pela CLI, a pedido do dono, a partir de uma cópia só com o código (sem `.sdd/`, `BRIEFING.md` nem `discovery.*`).
- Os scripts de instalação de `@parcel/watcher` e `@swc/core` ficaram sem aprovação; nada falhou por isso.
- No fechamento, números de etapa do plano original foram trocados por slugs na spec, em D-009, em D-011 e em `discovery.*` (entrada no `CHANGELOG.md`). Os corpos imutáveis de ADR-003, ADR-004 e ADR-006 ainda citam os números; a constitution §5 traz a nota de legado.
- Um revisor relatou `TypeError: Cannot read properties of undefined (reading 'config')` no Vitest com cwd `/p/...` no Git Bash. Em cerca de dez variações (Git Bash com `/p/...`, caixa diferente, login shell, PowerShell, Node 24 e 25) **não reproduziu**; não há causa raiz confirmada. O `README.md` agora manda rodar os testes pelos scripts do `package.json`. O Node padrão da máquina é o 25.2.0; só `fnm use 24` dá o 24.

## 6. What this stage exposes to the future

- Rotas `/[locale]/...` com caminhos iguais nos dois idiomas; `src/i18n/*`; catálogos com paridade testada.
- Tokens e fontes (`--font-display`, `--font-body`, `--text-*`), protegidos por `tokens-contrast` e `css-tokens-only`.
- `npm run verify` como porta de qualidade. Por enquanto é a **única** validação real, porque o CI não roda.
- Placeholders a substituir: Início e 404 (paginas-base) e `/[locale]/projetos/` (projetos).
- A constitution §8 (External actions) vale para todas as etapas seguintes.

## 7. Divergences from the spec

1. **Deploy de produção antes da etapa publicacao.** Classe: intent (a constitution §7 e a spec §3.9 pedem preview, e o defeito é o processo). O primeiro deploy de um projeto na Vercel vira produção, e a Standard Protection não protege o domínio de produção. Ficou público `https://portfolio-steel-omega-94.vercel.app`: só nome, cargo e "Site em construção" em pt e en, sem e-mail, telefone nem arquivos de `.sdd/`, `BRIEFING.md` ou `discovery.*` (404), source maps com 403, sem `X-Robots-Tag` e sem `robots.txt`. A spec previa "só com autorização do dono", mas não registrava esse efeito colateral nem o plano de reversão. **Mitigação decidida em 2026-11-26:** o dono ativa Deployment Protection em "All Deployments" pelo painel (grátis, reversível); a conferência por `curl` (deve dar 302) ainda está pendente. A constitution §8 passou a exigir efeito real e reversão antes de qualquer ação externa.
2. **Projeto da Vercel não ligado ao GitHub.** Classe: intent (D-005 e spec §4.10). A API mostra `link: null`, então não há deploy por push nem preview por branch.
3. **Node 26.x no projeto da Vercel.** Classe: intent (D-001 e spec §4.10), com premissa não verificada. A Vercel usa 26.x como padrão de projeto novo e o `engines` 24.x do `package.json` deve sobrepor no build, mas o log do build não mostra a versão usada.
4. **CI não rodou.** Fator externo, fora do alcance do executor. A conta do GitHub tem as Actions desabilitadas ("Actions has been disabled for this user", HTTP 422); o repositório e o workflow estão corretos. A E-020 não pôde ser avaliada. O dono precisa verificar faturamento e verificação da conta em github.com/settings/billing e, se for o caso, abrir ticket no suporte do GitHub.
5. **Falta a confirmação visual do dono** pedida na E-021. Só a produção foi medida, por Chromium: idioma, tema, fontes e 404 corretos.

## 8. Known debt

- E-020 e E-021 passam para a etapa seo-a11y-desempenho (já no `backlog.md`): CI verde, projeto ligado ao Git, Node 24.x fixado no projeto, preview por branch e conferência do dono. Se a conta do GitHub for regularizada antes, o CI pode ser verificado fora de etapa.
- Produção pública antecipada: confirmar por `curl` a proteção "All Deployments" depois que o dono a ativar. Voltar para "Standard Protection" é passo da etapa publicacao.
- O projeto da Vercel instala com `npm install` (padrão da plataforma), não com `npm ci`; rever junto com a ligação ao Git.
- `.sdd/.session.json` deixa de ser rastreado pelo git (cada `session sync` sujava a árvore).
