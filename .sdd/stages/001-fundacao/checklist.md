<!-- VERIFICATION CHECKLIST — per stage.
     One scenario per section: call used, result obtained vs expected, verdict.
     Write the content in the project language (Settings > Language). -->

# Checklist — Stage 001: fundacao

- **Evals:** E-001, E-002, E-003, E-004, E-005, E-006, E-007, E-008, E-009, E-010, E-011, E-012, E-013, E-014, E-015, E-016, E-017, E-018, E-019, E-020, E-021, E-022, E-023, E-024

> Registre aqui cada interação com o sistema real. Executado em 2026-11-25, Node v24.22.3 e npm 11.19.1 (fnm), Windows 11.

---

## Scenario 1 — Ambiente, dependências e cópia limpa (E-001, E-002)

- **Executed:** 2026-11-25 / manual, na cópia limpa e na pasta de trabalho
- **Call / action:** `node -v`; `cat .nvmrc`; `npm ci`; `npm run build`, na cópia limpa
- **Expected:** v24.x; `24`; instalação sem erro; build com código 0 e `out/` gerado
- **Obtained:** `node -v` = v24.22.3; `.nvmrc` = `24`; `engines.node` = `24.x`; cópia limpa (`git ls-files -co --exclude-standard`, sem `node_modules`, `.next`, `out`, `next-env.d.ts`): `npm ci` sem erro, `npm run build` código 0 com 7 páginas estáticas e `out/` gerado. Os avisos `install-scripts` (`@parcel/watcher`, `@swc/core`) ficaram sem aprovação, e nada falhou por isso.
- **Verdict:** pass

## Scenario 2 — Estática, lint e markdown (E-003, E-004, E-016)

- **Executed:** 2026-11-25 / `npm run verify` (etapas lint, lint:md, typecheck)
- **Call / action:** `npm run typecheck`; `npm run lint`; `npm run lint:md`
- **Expected:** 0 erros e 0 avisos nos três
- **Obtained:** `typecheck` (`next typegen && tsc --noEmit`): 0 erros, também na cópia limpa; `lint` (`--max-warnings 0`, com `react/jsx-no-literals`): 0 problemas, e `grep -rn eslint-disable src` mostra só os 3 `no-sync-scripts` justificados; `lint:md`: 0 problemas em `README.md`.
- **Verdict:** pass

## Scenario 3 — Unidade e saída do build (E-005 a E-008, E-022)

- **Executed:** 2026-11-25 / `npm test` e `npm run test:build`
- **Call / action:** `npm test`; `npm run test:build`
- **Expected:** todos os testes passam; nenhum host externo no `out/`
- **Obtained:** `npm test`: 4 arquivos e 46 testes passam (paridade dos catálogos, `resolveInitialLocale`, contraste AA nos dois temas, blocos escuros idênticos, CSS só com tokens). `npm run test:build`: 6 testes passam sobre o `out/` real (arquivos esperados, `lang`, `.woff2`, nenhum Google Fonts, nenhuma URL externa em atributos nem `url()`).
- **Verdict:** pass

## Scenario 4 — Navegação e tema no navegador (E-009 a E-015, E-023, E-024)

- **Executed:** 2026-11-25 / `npm run test:e2e` (Chromium 159, `serve out`)
- **Call / action:** `npm run test:e2e`
- **Expected:** `i18n.spec.ts`, `theme.spec.ts` e `layout.spec.ts` verdes
- **Obtained:** 19 testes passam em `i18n.spec.ts`, `theme.spec.ts` e `layout.spec.ts`. Sanidade: com `out/theme-init.js` esvaziado, os 2 testes "sem flash" falham (`data-theme` esperado `dark`/`light`, recebido vazio); restaurado o arquivo, voltam a passar.
- **Verdict:** pass

## Scenario 5 — Repositório e CI (E-017, E-019, E-020)

- **Executed:** 2026-11-25 / manual (`git check-ignore`, leitura do `ci.yml`)
- **Call / action:** `git check-ignore -v ...`; revisão do `ci.yml`; push autorizado pelo dono e execução no GitHub
- **Expected:** caminhos ignorados; mesmos passos de `verify`; CI verde
- **Obtained:** Branch `main`; `git check-ignore -v` confirma `node_modules/`, `.next/`, `out/`, `test-results/`, `playwright-report/`, `*.tsbuildinfo`, `.env*`, `.vercel/`, `next-env.d.ts`, `.sdd/kit-evaluation/` e `.sdd/.pre-fix-backup/`; nenhum arquivo de segredo em `git ls-files -co --exclude-standard`. `ci.yml` executa lint, lint:md, typecheck, test, build, test:build e e2e em Node 24 (`.nvmrc`), com `permissions: contents: read` e tags `@v7` (checkout 7.0.1, setup-node 7.1.0, upload-artifact 7.0.2). **CI no GitHub: pendente**, depende de remoto autorizado (E-020).
- **Verdict:** partial: E-017 e E-019 passam; E-020 pendente

## Scenario 6 — Verificação completa e preview (E-018, E-021)

- **Executed:** 2026-11-25 / `npm run verify`
- **Call / action:** `npm run verify`; abrir o preview da Vercel em `/pt/` e `/en/`
- **Expected:** código 0 do começo ao fim; preview com tema e fontes corretos
- **Obtained:** `npm run verify` termina com código 0 numa única execução, em Node 24.22.3, na cópia limpa e na pasta de trabalho (46 testes de unidade, 6 de build, 19 e2e). **Preview na Vercel: pendente**, depende de o dono ligar o projeto (E-021).
- **Verdict:** partial: E-018 passa; E-021 pendente
