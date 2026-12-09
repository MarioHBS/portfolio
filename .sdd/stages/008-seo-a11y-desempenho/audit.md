# Audit — Stage 008: seo-a11y-desempenho

## Round 1 — 2026-12-08

- **Mode:** full
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 2 · MAJOR 5 · MINOR 8
- **Custo:** 5,1 min · 38 chamadas de ferramenta

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-01 | BLOCKER | 11 | spec §4.2 | fixed | teste de terceiros reprovaria canonical e hreflang; exceção definida na §4.2, tarefa 2, E-008 |
| F-02 | BLOCKER | §8 | spec §4.9 | fixed | `vercel link` e `SITE_URL` sem os 4 itens; nenhuma ação usa `link`, X3 pelo painel, X5 removida |
| F-03 | MAJOR | 3, 14 | spec §4.9 | fixed | variáveis de sistema não conferidas; X0, tarefa 11 e §4.10 item 3 |
| F-04 | MAJOR | 3 | spec §4.2 | fixed | `pageMetadata` passa a `Promise<Metadata>` |
| F-05 | MAJOR | 2 | spec §4.4 | fixed | grupo de rádios é uma parada de Tab |
| F-06 | MAJOR | 11 | header | fixed | Supersedes completo, escolha do dono, ADR-008 Amendment 1 |
| F-07 | MAJOR | CSP | spec §4.10 | fixed | conferência no preview; E-013 reescrito |
| F-08 | MINOR | 3 | spec §4.1 | fixed | vazio conta como ausente |
| F-09 | MINOR | paridade | spec §4.2 | fixed | termo do glossário: kazesploradoj |
| F-10 | MINOR | 2, 11 | spec §4.5 | fixed | `SITE_ANALYTICS` só teste; E-008 ignora `<script>` |
| F-11 | MINOR | 3 | spec §4.4, §4.6 | fixed | testes usam o pathname e dizem de qual saída |
| F-12 | MINOR | 2 | E-003 | fixed | exige `<link rel="icon">` no HTML |
| F-13 | MINOR | 3 | spec §4.3 | fixed | porta, servidor e tema do `gerar-og.mjs` |
| F-14 | MINOR | 13, 8 | todo, spec §4.9 | fixed | commit fora do todo; evidência antes do push; X4 cita os 13 commits; novo push pede autorização; E-012 |
| F-15 | MINOR | 12, 1 | spec §3, evals | fixed | itens descartados declarados; `npm ci` em E-012; E-017 |

## Round 2 — 2026-12-09

- **Mode:** full
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 2 · MINOR 4
- **Custo:** cerca de 57 chamadas de ferramenta; minutos não medidos (interrompida pelo fim da sessão e retomada)

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-16 | MAJOR | 12, 9 | spec §4.2, E-003 | fixed | raiz sem description nem Open Graph; passa a levar os metadados do Início |
| F-17 | MAJOR | 3, 13 | spec §4.7 | fixed | relatórios na raiz do repositório; `outputDir` definido |
| F-18 | MINOR | 2 | E-008 | fixed | `out-conservative` não é servido; só checagem de HTML |
| F-19 | MINOR | 1, 11 | spec §3, §4.6 | fixed | referências à §4.10 |
| F-20 | MINOR | 1 | checklist cenário 3 | fixed | E-017 ganha cenário |
| F-21 | MINOR | footprint | spec Touches | fixed | porta 3210 declarada |

## Round 3 — 2026-12-09

- **Mode:** delta
- **Verdict:** READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 0 · MINOR 0
- **Custo:** cerca de 11 chamadas de ferramenta; 2,3 min
