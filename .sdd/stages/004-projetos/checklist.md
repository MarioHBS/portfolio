# Checklist — Stage 004: projetos

- **Evals:** E-001, E-002, E-003, E-004, E-005, E-006, E-007, E-008, E-009, E-010, E-011, E-012, E-013, E-014, E-015, E-016, E-017, E-018, E-019, E-020, E-021

> Registre aqui cada interação com o sistema real (data, Node, comando, esperado, obtido). Preenchido durante a implementação. A execução citada como "verify final" é a de 2026-11-27, Node 24.22.3, `npm run verify` com código 0 numa única execução.

---

## Scenario 1 — Unidade: corpo, links, período, filtro e `checkContent` (E-001 a E-006)

- **Executed:** 2026-11-27, Node 24.22.3 / `npm test`, `npm run lint`, `npm run typecheck` (verify final); `grep -rn eslint-disable src`
- **Call / action:** `content-{sections,href,links,period}.test.ts` e `projects-filter.test.ts` novos; `content-{check,load,schema}.test.ts` ajustados e com casos novos
- **Expected:** E-001 a E-006
- **Obtained:** 17 arquivos, 283 testes verdes (eram 12 e 168 na linha de base). Em `content-check`: 60 construções recusadas, cada uma com o arquivo e a mensagem; 6 corpos aceitos, o link entre dois projetos ocultos aceito; fixture e `content/` real devolvem `[]`. `taxonomy.ts` não importa nada. Nenhum teste da 002 ou da 003 foi apagado: dois foram ajustados (`startsWith("## Contexto…")` virou `splitBody`; o caso de `links` vazios monta `links: {}`). `lint` e `typecheck` com código 0; 3 ocorrências de `eslint-disable` em `src`, as três de `no-sync-scripts`
- **Verdict:** OK

## Scenario 2 — Builds e testes de build (E-007 a E-010)

- **Executed:** 2026-11-27, verify final
- **Call / action:** `npm run build && npm run build:variants && npm run test:build`
- **Expected:** E-007 a E-010
- **Obtained:** build real com código 0, só `/pt|en/projetos/_vazio` como rota de projeto; variante normal com `exemplo-destaque` e `exemplo-ia` nos dois idiomas; conservadora só com `exemplo-destaque`. `test:build`: 3 arquivos, 35 testes verdes (eram 16), incluindo a busca de `invalid_type` nos chunks das três saídas e a varredura de URL externa nas três
- **Verdict:** OK

## Scenario 3 — e2e (E-011 a E-016)

- **Executed:** 2026-11-27, verify final
- **Call / action:** `npm run test:e2e`
- **Expected:** E-011 a E-016
- **Obtained:** 84 testes verdes (eram 51): lista, filtros sem recarga (marcador em `window` preservado), teclado, sem JavaScript, `/en/`, estudo de caso, `fill` do `rect` igual ao `--accent` nos dois temas (`rgb(31, 58, 95)` e `rgb(127, 163, 219)`), rolagem do `pre` por teclado, navegação, 404, modo conservador, estado vazio real, sentinela `_vazio` (200, `noindex`) e 360 px; sem `pageerror` nem `console.error`
- **Verdict:** OK

## Scenario 4 — Documentação, escopo e revisão visual (E-017 a E-020)

- **Executed:** 2026-11-27
- **Call / action:** leitura de `docs/modelo-de-conteudo.md` e `README.md`; `npm run lint:md`; `grep -rn "use client" src`; `grep -rn dangerouslySetInnerHTML src`; `git diff --stat 63b5eb3`; `git diff 63b5eb3 -- package.json package-lock.json src/app/not-found.tsx "src/app/(root)" src/content/schema.ts`; capturas com Playwright sobre `out-fixture/` e `out/`; `sddkit doctor`
- **Expected:** E-017 a E-020
- **Obtained:**
  - E-017: as seções do spec §4.10 estão na documentação, o `README.md` aponta para ela e `lint:md` dá 0 problemas.
  - E-018: `"use client"` em 6 arquivos (os 5 anteriores e `ProjectsExplorer`, que não importa `schema.ts`); nenhum `dangerouslySetInnerHTML`; `package.json`, `package-lock.json`, `not-found.tsx` e `(root)` sem diferença; em `schema.ts` só mudaram a taxonomia e as constantes novas (`projectFrontmatterSchema` intacto). Nenhuma ação externa: sem push, deploy ou mudança na Vercel.
  - E-019: 12 capturas em `C:\Users\Windows\AppData\Local\Temp\claude\65cd98ece0ca74ee\004318d8-3685-4cbf-9f93-295ef2865b27\scratchpad\shots` (pasta temporária, não versionada): lista e estudo de caso em claro e escuro a 360 e 1280 px, foco de teclado em um rádio nos dois temas, a tabela a 360 px com "Demonstração" e "Loja" (rótulos que a fixture não tem na linha, inseridos pelo script) e o estado vazio real. Lidas pelo executor: sem sobreposição nem texto cortado depois dos ajustes abaixo; contorno de foco visível nos dois temas. Pares de cor usados nas telas novas (`--ink`, `--muted` e `--accent` sobre `--bg` e `--surface`; `--on-accent` sobre `--accent`) estão em `tokens-contrast.test.ts`.
  - E-020 (fechamento): ADR-002 ganhou o Amendment 4, com a revisão do Amendment 2; no backlog não há seção `## projetos`, a tarefa da sentinela está em `seo-a11y-desempenho` e `conteudo-destaques` ganhou a linha do spec §4.10 (e uma segunda, sobre `pages.spec.ts`). `sddkit doctor` sem aviso novo: `accent-loss` no spec da 002 e `abs_file_links` na constitution (ambos anteriores, ver `improvement-proposals.md`) e a nota `session_branch_merged` (a sessão do kit apontava para `develop`; saiu com `sddkit session close`).
- **Verdict:** OK

## Scenario 5 — `npm run verify` completo (E-021)

- **Executed:** 2026-11-27
- **Call / action:** `node -v` e `npm run verify`, no PowerShell, a partir de `P:\ProjectsWEB\PESSOAL\portfolio`
- **Expected:** código 0, numa única execução
- **Obtained:** `v24.22.3`, código 0: `lint`, `lint:md`, `typecheck`, 283 testes de unidade, os três builds, 35 testes de build e 84 e2e
- **Verdict:** OK
- **Reverificado no fechamento:** `verify` de novo sobre `658e7d0`, código 0, com os mesmos totais; `grep` e `git diff` do E-018 repetidos, com o mesmo resultado

## Achados da implementação (levados ao `report.md`)

1. **Galeria (defeito, corrigido):** a 360 px o estudo de caso rolava 944 px; a trilha do grid crescia até a largura da imagem. Corrigido com `grid-template-columns: minmax(0, 1fr)`. Achado na medição da tarefa 6; coberto por E-015.
2. **Divergência do §4.8 (tabela):** com `overflow-wrap: anywhere` em todas as células, a 360 px as colunas estreitas quebravam no meio das palavras ("Có/digo", "Períod/o"). `anywhere` ficou só na coluna do nome; período, links e cabeçalhos usam `break-word`; abaixo de 48rem o `padding` é `--space-2`. Achado por E-019 (o e2e de rolagem não o acusa).
3. **Divergência do §4.9 (fixture):** o SVG do spec tem `viewBox` de 120 de largura e o rótulo "Exemplo" saía cortado; passou a `viewBox="0 0 140 40"` e `width="140"` nos dois idiomas.
4. **Leitura estrita da regra 11:** texto direto num `Diagram` (fora do `<svg>`), mesmo em uma linha, é recusado.
5. **Ambiente:** com o terminal em `p:\` (letra minúscula) o Vitest falha em todos os arquivos ("failed to find the current suite"), antes de qualquer mudança desta etapa. Rodar a partir de `P:\`.
