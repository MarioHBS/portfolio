# Audit — Stage 007: curriculo-e-github

## Round 1 — 2026-12-07

- **Mode:** full
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 5 · MAJOR 1 · MINOR 5
- **Cost:** cerca de 5 a 7 minutos e 54 chamadas de ferramenta (modelo herdado da sessão)

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-01 | BLOCKER | verificabilidade | spec §4.1, §4.3, E-005 | fixed | expressões exatas no §4.3, sem `assistente`/`assistant` soltos; o cargo de Assistente fica |
| F-02 | BLOCKER | premissa | spec §4.1, §4.3 | fixed | decisão do dono: inglês é tradução do português público; o teste lê o `aiStatement` de `content/site` |
| F-03 | BLOCKER | ações externas | spec §4.1, §4.6, todo 1 e 2 | fixed | comando corrigido; a autorização cobre a regeneração; evidência no `todo.md` |
| F-04 | BLOCKER | anti-regressão | spec §4.5 | fixed | a guarda do sddkit ignora só as evidências da stack |
| F-05 | BLOCKER | rastreabilidade | cabeçalho, spec §4.5 | fixed | linha `Supersedes` e os testes que faltavam |
| F-06 | MAJOR | sigilo | spec §4.3, §4.7 | fixed | teste positivo; a busca por detalhes fica fora do repositório |
| F-07 | MINOR | ambiguidade | spec §4.1 | fixed | projeto de cliente sem autorização e a integração ligada a ele ficam (dono); App 60+, Fiado e posição do CTO definidos |
| F-08 | MINOR | dados pessoais | spec §4.3 | fixed | checagem de `mailto:` e `tel:` nas anotações |
| F-09 | MINOR | D-009 | todo 4 | fixed | mutação em pasta temporária por `CV_DIR` |
| F-10 | MINOR | documentação | Touches, §4.7, todo 4 | fixed | agente aponta `content/cv/**` e roda sobre os PDFs |
| F-11 | MINOR | ambiguidade | spec §4.4 | fixed | `order` numérico e títulos nos três idiomas |

## Round 2 — 2026-12-07

- **Mode:** delta
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 1 · MINOR 3
- **Cost:** cerca de 8 minutos e 58 chamadas de ferramenta (modelo herdado da sessão)

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-12 | MAJOR | sigilo | spec §1, §4.4 | fixed | o dono declarou não ter autorização: projeto de cliente sem autorização e a integração ligada a ele saem do site e do currículo |
| F-13 | MINOR | decisões | spec §1 | fixed | vira decisão desta etapa, com Amendment no ADR-007 (todo 7) |
| F-14 | MINOR | integrações | spec §4.6, todo 2 | fixed | conferir que a data dos 4 PDFs avançou |
| F-15 | MINOR | texto | spec §4.1 | fixed | o fragmento da integração sai; marcas `.ia` levam a pontuação junto |

## Round 3 — 2026-12-07

- **Mode:** delta
- **Verdict:** READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 0 · MINOR 1
- **Cost:** cerca de 3 a 4 minutos e 18 chamadas de ferramenta (modelo herdado da sessão)

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-16 | MINOR | rastreabilidade | spec §4.7, todo 1, E-009 | fixed | a busca fora do repositório inclui a integração ligada a esse projeto, também nos PDFs normais |

## Premises

| Premise | State | Evidence or owner |
|---------|-------|-------------------|
| A rota estática gera o PDF byte a byte com `trailingSlash` | verified | `checklist.md`, Scenario 1; reconferido pelo E-003 |
| `unpdf` lê o texto dos PDFs do Chrome | verified | `checklist.md`, Scenario 1; reconferido pelo E-004 |
| O Git preserva os bytes dos PDFs | verified | auditor, `git hash-object` com e sem filtro |
| O repositório do Placar é público | verified | `gh repo view` em 2026-12-07: PUBLIC |
| O projeto de cliente pode ser citado | refuted | resposta do dono em 2026-12-07: ainda sem autorização |
