# TODO — Stage 001: fundacao

> Espelha `spec.md`. Marque os itens à medida que avança. Commits e criação do remoto só quando o dono pedir.

## Prerequisites

- [x] Spec está `Status: locked`
- [x] Dependências de outras etapas satisfeitas (nenhuma: primeira etapa)
- [x] Node 24 disponível: `fnm install 24` e `fnm use 24`; `node -v` mostra v24.x (v24.22.3, npm 11.19.1)
- [x] Versões da tabela 4.1 da spec conferidas com `npm view` e diferenças anotadas (sem diferenças em 2026-11-25; instalados: `@types/node` ^24.19.4, `@types/react` ^19.3.3, `@types/react-dom` ^19.3.0, `eslint` ^9.39.5)

## Tasks

- [x] 1. `git init -b main`, `.gitignore`, `.nvmrc` (`24`) e `README.md` curto (o que é, como rodar `npm run verify`) — *verified by:* E-017 e inspeção dos arquivos; E-001 fecha aqui (`.nvmrc` e `engines`) e é reconferida com `node -v` na tarefa 17
- [x] 2. `package.json` (engines, scripts da spec §4.3, `private`), instalar dependências, gerar `package-lock.json` — *verified by:* `npm ci` sem erro (E-002 completo na tarefa 17)
- [x] 3. `tsconfig.json`, `next.config.ts`, `eslint.config.mjs`, `vitest.config.mts`, `vitest.build.config.mts`, `playwright.config.ts`, `.markdownlint-cli2.jsonc` — *verified by:* `npx tsc --version` e `npx eslint --version` rodam; as evals E-003, E-004 e E-016 fecham na tarefa 10
- [x] 4. `src/i18n/*` (`routing`, `request`, `navigation`, `detect`, `keys`, `languages`) e os catálogos `messages/pt-BR.json` e `messages/en.json` com as chaves da spec §4.6 — *verified by:* arquivos criados e `npx tsc --noEmit` sem erro (o `next typegen` completo só na tarefa 10, quando `src/app/**` já existe); E-005 e E-006 fecham na tarefa 10
- [x] 5. `src/styles/tokens.css` e `src/styles/global.css` com o padrão de três blocos e os valores da spec §4.5 — *verified by:* arquivo criado com os três blocos; E-007 fecha na tarefa 10
- [x] 6. `public/theme-init.js` e `ThemeToggle` — *verified by:* `npx eslint public src/components/ThemeToggle` e `npx tsc --noEmit` sem erro (ainda não há `src/app`, então sem `next build`); `out/theme-init.js` é conferido na tarefa 8; E-012 e E-013 fecham na tarefa 12
- [x] 7. `LanguageSwitcher` e `Header` (CSS Modules, só tokens) — *verified by:* `npm run lint` sem erro; E-010 e E-015 fecham na tarefa 12
- [x] 8. `src/app/[locale]/layout.tsx` (fontes `next/font`, provider, skip link, `suppressHydrationWarning`), `page.tsx` do Início e `projetos/page.tsx` — *verified by:* `npm run build` com código 0, `out/pt/index.html`, `out/en/index.html` e `out/theme-init.js`; E-008 e E-011 fecham nas tarefas 11 e 12
- [x] 9. `src/app/(root)/layout.tsx` e `page.tsx` (redirecionamento no cliente) e `src/app/not-found.tsx` bilíngue — *verified by:* `npm run build` gera `out/index.html` e `out/404.html`; E-009 e E-014 fecham na tarefa 12
- [x] 10. Testes de unidade: `messages-parity`, `detect`, `tokens-contrast` (+ `helpers/contrast.ts`) e `css-tokens-only` — *verified by:* `npm test` verde (E-005, E-006, E-007, E-022); `npm run typecheck` (E-003), `npm run lint` (E-004) e `npm run lint:md` (E-016) verdes
- [x] 11. `tests/build/output.test.ts` — *verified by:* `npm run build && npm run test:build` (E-008)
- [x] 12. Testes e2e `i18n.spec.ts`, `theme.spec.ts`, `layout.spec.ts`; `npx playwright install chromium` — *verified by:* `npm run test:e2e` verde (E-009 a E-015, E-023, E-024)
- [x] 13. `.github/workflows/ci.yml` com as tags `@v7` das actions oficiais (reconferir com `gh api repos/actions/<nome>/releases/latest`) — *verified by:* E-019
- [!] 14. **Só se o dono pedir e autorizar na hora:** criar o repositório privado `MarioHBS/portfolio` (`gh repo create ... --private`), commitar, fazer o push e ver o CI. Sem autorização, deixar a tarefa aberta e avisar. **Feito em 2026-11-25 com autorização do dono:** repositório privado `MarioHBS/portfolio` criado (visibilidade conferida como PRIVATE antes do push), commits `a966efd` e `aa20933` enviados. **O CI não rodou:** o GitHub responde "Actions has been disabled for this user" (HTTP 422) ao disparar o workflow, e nenhuma execução foi criada. É restrição da conta, fora do alcance do executor — *verified by:* E-020 (`[!]`, ver `report.md` §7, item 4; a conta do GitHub é o bloqueio, e o item passa para a etapa seo-a11y-desempenho)
- [!] 15. **Ação do dono (ou do executor, se o dono pedir):** ligar o repositório a um projeto na Vercel (preset Next.js, Node 24.x, sem variáveis) e abrir o preview. **Cumprida só em parte (divergência, ver `report.md` §7):** feito pela CLI da Vercel, a pedido do dono, a partir de uma cópia só com o código do site (sem `.sdd/`, `BRIEFING.md` nem `discovery.*`): projeto `mariohbs-projects/portfolio`. O primeiro deploy de um projeto na Vercel vira produção, então o endereço de produção `https://portfolio-steel-omega-94.vercel.app` ficou público (a constitution §7 reserva a produção à etapa publicacao); o endereço do deploy (`portfolio-ew03o9vc7-mariohbs-projects.vercel.app`) responde 302 (protegido). **Não cumprido:** o projeto não está ligado ao repositório GitHub (sem deploy por push nem preview por branch, que a D-005 pede) e a versão do Node no projeto da Vercel é 26.x, não 24.x (o `engines` 24.x do `package.json` deve sobrepor no build, mas o log não confirma). **Mitigação decidida em 2026-11-26:** o dono protege a produção pelo painel da Vercel (Deployment Protection em "All Deployments"); a medição por `curl` depois dessa mudança ainda está pendente. Ligar o GitHub e fixar Node 24.x ficam como dívida (`report.md` §7 e §8) — *verified by:* E-021 (`[!]`, ver `report.md` §7, itens 1 a 3 e 5)
- [x] 16. Preencher `checklist.md` com a evidência de cada cenário
- [x] 17. Provar numa cópia limpa (spec §6): `git ls-files -co --exclude-standard` copiado para um diretório temporário, `npm ci` e `npm run verify` — *verified by:* E-002, E-003 e E-018

## Final check (before closing)

- [x] Todas as evals de `evals.md` resolvidas, com evidência (E-001 a E-024); E-020 e E-021 ficam `[!]`, resolvidas por documentação em `report.md` §7
- [x] Ground truth confirmado: os arquivos citados na spec §4.2 existem de fato no disco
- [x] `npm run verify` verde numa execução única, em Node 24 (E-018); reexecutado em 2026-11-26 no fechamento, ver `checklist.md` cenário 6
- [x] Nada entregue por etapas anteriores foi quebrado (não há etapas anteriores)
- [x] `sddkit doctor` sem novos avisos causados por esta etapa (restam só os dois avisos anteriores: linha longa do D-007 e o falso positivo de `file:///` do modelo do kit)
