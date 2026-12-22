# Checklist — Stage 010-A: cv-no-repositorio

- **Evals:** E-001, E-002, E-003, E-004, E-005, E-006, E-007, E-008, E-009, E-010, E-011, E-012, E-013, E-014, E-015

> Cada cenário traz a chamada, o esperado, o obtido e o veredito. O detalhe de cada medição está no `evals.md` (evidência por critério) e no `todo.md` (por tarefa).

## Cenário 1 — Cópias fiéis e comando de build (E-001, E-002, E-003)

- **Executed:** 2026-12-21 / script e comandos locais
- **Call / action:** `sha1sum` de `cv/` e dos originais; `git ls-files cv`; `npm run cv:build`; 5 execuções de falha (sem `pandoc`, Chrome inexistente, Chrome que sai 0 sem PDF, PDF antigo, 3º PDF falha)
- **Expected:** 5 arquivos, SHA-1 idêntico nos 4 copiados; `cv:build` com código 0 e 4 PDFs ≤ 300 KB; cada falha com código ≠ 0 e `content/cv/` byte a byte igual
- **Obtained:** SHA-1 `1cb9e494f8d2`, `c4d065991834`, `a57f28cac649`, `e2245b525cb2`; código 0 e PDFs de 91971 a 105715 B; as 5 falhas com código 1 e mensagem, `content/cv/` com os mesmos 4 SHA-1
- **Verdict:** pass

## Cenário 2 — PDFs regerados iguais aos de antes (E-004, E-005)

- **Executed:** 2026-12-21 / `comparar-pdfs.mjs` e Vitest
- **Call / action:** regerar a partir de `cv/`, comparar texto normalizado, URLs das anotações, título e páginas com os 4 de antes; `CV_DIR=<cv-antes> npm test -- cv` e `npm test -- cv`; `git restore content/cv`
- **Expected:** igual nos 4; testes passam nos dois diretórios; SHA-1 de `content/cv/` volta aos de antes
- **Obtained:** IGUAL nos 4 (links 5/4/5/4, 2 páginas); `cv.test.ts` 16/16 nos dois; SHA-1 `d378d396f1ec`, `7ca8a14f5ff2`, `c53d477c2113`, `df5e44819fa9` de volta; `git diff develop --stat -- content` vazio
- **Verdict:** pass

## Cenário 3 — Documentação, conteúdo e backlog (E-006, E-007, E-008)

- **Executed:** 2026-12-21 / `git grep`, `lint:md`, agente `conferir-conteudo`, `sddkit doctor`
- **Call / action:** `git grep` dos caminhos da pasta privada em `BRIEFING.md`, `README.md` e `docs`; `git grep` de `Mario_Henrique|entrevista|preparacao` em `cv/`; `conferir-conteudo` nos 5 arquivos de `cv/` e nos 3 documentos
- **Expected:** sem ocorrência; APTO; backlog com a tarefa nova e `cv/**`; `doctor` sem erro novo
- **Obtained:** os dois `git grep` sem saída; `lint:md` 0 problemas; `conferir-conteudo` APTO (com 5 observações para o dono, no `report.md` §8); backlog conforme a spec; `doctor` sem erro
- **Verdict:** pass

## Cenário 4 — `verify` antes e depois da mudança de pasta (E-009)

- **Executed:** 2026-12-21 (1ª) e 2026-12-22 (2ª) / `fnm exec --using=24 npm.cmd run verify`, de `P:` maiúsculo
- **Call / action:** `npm run verify` completo duas vezes; entre elas, uma rodada com código 1 e reexecuções avulsas de `csp.spec.ts` e `test:lighthouse`
- **Expected:** código 0 nas duas
- **Obtained:** 1ª `EXIT=0`; 2ª rodada com código 1 por timeout de CSP e `performance` 0,70 a 0,77 com o Playwright de outro projeto rodando; 2ª repetida com a máquina livre `EXIT=0` (Vitest 383, build 84, Playwright 272 em 2,6 min, Lighthouse 18 execuções sem falha)
- **Verdict:** pass (a rodada com código 1 é divergência registrada no `report.md` §7)

## Cenário 5 — Ações externas X1 a X4 (E-010, E-011, E-012, E-013)

- **Executed:** 2026-12-21 e 2026-12-22 / manifestos de SHA-1, `git rev-parse`, `git status`, leitura de arquivo, `ls` das pastas do Claude
- **Call / action:** medir o estado depois de cada ação, contra o manifesto ou o baseline da tarefa 12
- **Expected:** X1 só tira 10 arquivos; X2 deixa refs, status e remoto iguais; X3 sem diff no `settings.json` versionado e leitura sem pedido; X4 com as notas migradas e a pasta antiga sem `memory/`
- **Obtained:** X1 manifesto 37 → 27, só os 10 previstos; X2 tudo igual ao baseline; X3 JSON válidos, `git diff --stat` vazio, `resume.css` lido sem pedido; X4 com **9 notas** em vez de 5 (desvio aceito pelo dono) e pasta antiga sem `memory/`, 24 `.jsonl`
- **Verdict:** pass, com divergência na X4 (`report.md` §7)

## Cenário 6 — Nada de externo além do previsto e produção intacta (E-014, E-015)

- **Executed:** 2026-12-21 / `git rev-parse`, `git branch -vv`, `git diff`
- **Call / action:** comparar `main`, `origin/main` e `origin/develop` com o baseline; `git diff develop --stat -- src messages tests next.config.ts vercel.json content`
- **Expected:** refs iguais; diff vazio
- **Obtained:** `main` e `origin/main` `0b2012b9af01`, `origin/develop` `3992a733a408`; diff vazio. Só refs locais, sem rede: prova ausência de push desta máquina, não consulta a Vercel
- **Verdict:** pass
