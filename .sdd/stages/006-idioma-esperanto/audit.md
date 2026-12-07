# Audit — Stage 006: idioma-esperanto

## Round 1 — 2026-12-04

- **Mode:** full
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 1 · MAJOR 6 · MINOR 9
- **Cost:** cerca de 7 minutos e 50 chamadas de ferramenta (modelo herdado da sessão)

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-01 | BLOCKER | 13/10 | todo 5, 7 a 11 | fixed | `checkContent`, `content-real` e `build` ficam vermelhos até os 5 `eo.mdx`; as tarefas verificam por arquivo de teste (spec §4.5, todo 3, 5, 7, 9 a 12) |
| F-02 | MAJOR | 13 | todo 3 e 4 | fixed | `messages/eo.json` passou para a tarefa 3 e o núcleo/404 para a 4 |
| F-03 | MAJOR | 13/11 | todo 8, spec §4.6 | fixed | atualização do `conferir-conteudo` virou a tarefa 8, antes dos projetos |
| F-04 | MAJOR | 11 | spec Touches | fixed | entraram `src/app/[locale]/layout.tsx`, `LanguageSwitcher`, `Header` e `schema.ts`, cada um com a condição |
| F-05 | MAJOR | 14/3 | spec §4.4, §6 | fixed | contagens medidas (o Biló, não o Hub, arrisca), limites de `alt`, `summary` e `title`, Biló traduzido primeiro |
| F-06 | MAJOR | 10/11 | spec §4.3, §4.5, E-018 | fixed | termos de IA em `eo` no glossário, nas guardas de teste e na mutação do E-018 |
| F-07 | MAJOR | 11 | constitution §1, §2, D-010, `audit-lenses.md` | fixed | textos de dois idiomas trocados por três; CHANGELOG atualizado; Next action reescrita |
| F-08 | MINOR | 11 | ADR-002, Supersedes | fixed | Amendment 5 no ADR-002 e citação no `Supersedes`; o ADR-008 vai a `aceita` no travamento |
| F-09 | MINOR | 3/13 | spec §4.7, todo | fixed | glossário aprovado primeiro (pré-requisito); K Entre Nós na rodada A (tarefas 5 e 6) |
| F-10 | MINOR | 13 | todo | fixed | o commit virou pré-requisito; a remoção da seção do backlog é a tarefa 1 |
| F-11 | MINOR | 2/3 | spec §4.5, E-009 | fixed | teste NFC; sistema h declarado como revisão do dono |
| F-12 | MINOR | 2/14 | spec §4.2, §4.5 | fixed | método da medição e elementos de teste (`h1`/`p`) descritos |
| F-13 | MINOR | 10 | spec §4.5 | fixed | `siteInvariants` pulados por regra; exceções só de termos técnicos e placeholders |
| F-14 | MINOR | 9 | spec §6 | fixed | exceção WCAG 2.5.3 registrada, com a alternativa "Esperanto (EO)"; a levar ao dono |
| F-15 | MINOR | 10 | spec §4.5, E-013, E-014 | fixed | casos de `boundingBox`, plural em `/eo/projetos/`, arquivos e linhas de teste, comando de `grep`, rótulos lidos de `messages/eo.json` |
| F-16 | MINOR | 11 | spec §4.5, §4.6 | fixed | laços de dois arquivos nos testes certos; frases de `docs`, agente e `schema.ts` listadas |

> Origem: relatório do subagente `sdd-audit`, rodada 1, auditor separado do autor. As contagens de palavras do F-05 foram refeitas pelo auditor com o mesmo método do `content-real.test.ts:42`.

## Round 2 — 2026-12-05

- **Mode:** delta
- **Verdict:** READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 0 · MINOR 4
- **Cost:** cerca de 1,5 minuto e 7 chamadas de ferramenta (modelo herdado da sessão)

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-01 a F-16 | — | — | — | fixed | todos conferidos pelo auditor contra o disco |
| F-17 | MINOR | 13 | spec §3, §4.5, todo 15 | fixed | referências de tarefa corrigidas (4 e 14); sobra "tamanho dos arquivos" removida |
| F-18 | MINOR | 13/10 | todo 3, 7, 9 a 12 | fixed | os testes novos leem só os arquivos existentes; teste filtrado por projeto nomeado; mutação do E-018 sobre `eo.mdx` movida para a tarefa 12 |
| F-19 | MINOR | 10 | spec §4.5 | fixed | `AI` e `artefarita inteligento` só na varredura de `content/`; `messages/` ganha só `asistanto` e `Claude` (rótulo "Dados/IA" é legítimo) |
| F-20 | MINOR | 13 | checklist | fixed | Scenario 1 e 2 alinhados às medições das tarefas 2 e 4 |

## Premises

| Premise | State | Evidence or owner |
|---------|-------|-------------------|
| O glifo do Esperanto sai de Inter e Space Grotesk próprias (`latin-ext`, mesma origem) | untested | faixa `U+100-2BA` no CSS de `out/`; cobertura real: executor, tarefa 2 |
| O código deriva tudo de `routing.locales` | verified | `src/`; os testes são o mapa do trabalho |
| O `locale: "eo"` do Playwright reproduz `navigator.languages` | untested | executor, tarefa 4 |
| `Intl` aceita `eo` (plural, data) | verified (Node 25.2) | Chromium: executor, tarefa 4 e e2e |
| O Hub é o mais próximo do teto de 600 palavras | refuted | o Biló é; ver F-05 |
| Node 24 está disponível | verified | `fnm`: v24.22.1 |
