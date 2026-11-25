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
- [ ] 14. **Só se o dono pedir e autorizar na hora:** criar o repositório privado `MarioHBS/portfolio` (`gh repo create ... --private`), commitar, fazer o push e ver o CI. Sem autorização, deixar a tarefa aberta e avisar — *verified by:* E-020
- [ ] 15. **Ação do dono (ou do executor, se o dono pedir):** ligar o repositório a um projeto na Vercel (preset Next.js, Node 24.x, sem variáveis) e abrir o preview — *verified by:* E-021
- [x] 16. Preencher `checklist.md` com a evidência de cada cenário
- [x] 17. Provar numa cópia limpa (spec §6): `git ls-files -co --exclude-standard` copiado para um diretório temporário, `npm ci` e `npm run verify` — *verified by:* E-002, E-003 e E-018

## Final check (before closing)

- [ ] Todas as evals de `evals.md` resolvidas, com evidência (E-001 a E-024)
- [x] Ground truth confirmado: os arquivos citados na spec §4.2 existem de fato no disco
- [x] `npm run verify` verde numa execução única, em Node 24 (E-018)
- [x] Nada entregue por etapas anteriores foi quebrado (não há etapas anteriores)
- [x] `sddkit doctor` sem novos avisos causados por esta etapa (restam só os dois avisos anteriores: linha longa do D-007 e o falso positivo de `file:///` do modelo do kit)
