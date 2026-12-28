# Audit — Stage 011: recomendacoes-ia-curriculo

## Round 1 — 2026-12-27

- **Mode:** full
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 2 · MAJOR 2 · MINOR 6

Duração: 3,4 min · 33 chamadas de ferramenta.

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-01 | BLOCKER | 11 Anti-regression and neighbours | spec.md header | fixed | faltava `Supersedes (partially)`; linha no cabeçalho e entrada no CHANGELOG |
| F-02 | BLOCKER | 13 Todo quality | todo.md tarefa 9 | fixed | o período antigo está em dois currículos pessoais; tarefa, `Touches`, E-012 e D10 |
| F-03 | MAJOR | 2 Verifiability | evals.md E-006 | fixed | critério falso ao pé da letra; reescrito |
| F-04 | MAJOR | Ações externas (§8) | spec.md §4 | fixed | faltavam o deploy Preview, os comandos e a evidência; seção Publicação e tarefa 10 |
| F-05 | MINOR | 3 Ambiguity | spec.md §6 | fixed | referência ao item errado |
| F-06 | MINOR | 1 Traceability | spec.md §2, §3, §6 | fixed | D4 no objetivo e no escopo; aprovação em pt-BR e en; mitigação das 2 páginas |
| F-07 | MINOR | 1 Traceability | spec.md §3 | fixed | temas só no site |
| F-08 | MINOR | 2 Verifiability | spec.md §4, E-013 | fixed | mapa dos PDFs publicados |
| F-09 | MINOR | 9 Interface | spec.md §6 | fixed | limitação das capturas registrada |
| F-10 | MINOR | Veracidade | spec.md §4 | fixed | fatos confirmados como D7 a D9 |

## Round 2 — 2026-12-27

- **Mode:** delta
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 1 · MINOR 2

Duração: 1,2 min · 10 chamadas de ferramenta. F-01 a F-05 e F-07 a F-10 confirmados; F-06 ficou parcial e segue em F-11.

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-11 | MAJOR | 3 Ambiguity and unmade decisions | spec.md §4 | fixed | en aprovado pela empresa, não traduzido pelo executor; tarefa 4. Fecha também o resto do F-06 |
| F-12 | MINOR | 14 Premises | spec.md §4 | fixed | a fonte da proteção de deploy é a etapa 009 |
| F-13 | MINOR | 12 Scope calibration | spec.md §6 | fixed | exportações pessoais antigas registradas como risco |

## Round 3 — 2026-12-27

- **Mode:** delta
- **Verdict:** READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 0 · MINOR 0

Duração: cerca de 1,6 min · 3 chamadas de ferramenta. F-11, F-12 e F-13 confirmados, e com o F-11 fecha o F-06. Nenhum achado novo.

## Premises

| Premise | State | Evidence or owner |
|---------|-------|-------------------|
| Os textos novos cabem em 2 páginas | verified (cópia das fontes fora do repositório, 4 PDFs com 2 páginas) | spec §4; E-008 repete |
| Verificação em duas etapas, pagamentos e temas do Hub funcionam | verified (relatórios e código do Hub) | spec §1 |
| O push em `main` publica em produção | verified (etapa 010, tarefa 20) | spec §4 |
| A empresa aprova a frase de D4 | untested (dono, antes da tarefa 4) | spec D4 |
