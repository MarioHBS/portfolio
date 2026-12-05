# Audit — Stage 005: conteudo-destaques

## Round 1 — 2026-12-03

- **Mode:** full
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 1 · MAJOR 5 · MINOR 11

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-01 | BLOCKER | 3/11 | spec §4.7, §4.5, §4.2, todo 8 | open | H-04 e B-01 contradizem o esquema: a 7ª seção ("O que faria diferente hoje") é obrigatória (`schema.ts:8`, `check.ts:249`); definir título e conteúdo fixos para Hub e Biló e pedir o backlog no `prompt-bilo.md` |
| F-02 | MAJOR | 3/14 | spec §4.4 | open | afirmações atribuídas ao dono que não estão em `perguntas.md`; "uma pessoa" versus "pessoas conhecidas"; ficha do Fiado diz "cliente que usa intensamente" e precisa ser declarada superada |
| F-03 | MAJOR | 3/6/14 | spec §4.7 (T-02), `conferir-conteudo` | open | o agente não alcança a dissertação; dono dá título e ano ou a frase sai |
| F-04 | MAJOR | 3/14 | spec §4.2 versus §4.3 | open | data do teste versus H-02; contagem 163/20 inclui 2FA; método de recontagem; "TOTP próprio" opcional |
| F-05 | MAJOR | 3/12/14 | spec §4.1, §4.5, todo 7/8 | open | período, áreas e tipo do Biló sem fonte; emenda das fichas depois do lock sem auditoria |
| F-06 | MAJOR | 12/13 | todo, evals | open | E-003, E-004, E-007, E-012 e E-018 sem tarefa ou teste que produza a evidência |
| F-07 | MINOR | 7 | spec §4.4, perguntas F-03 | open | o tipo de comércio é dado de terceiro no histórico |
| F-08 | MINOR | 3 | spec §4.5 (A-01) | open | dizer se "FAPEMA" aparece |
| F-09 | MINOR | 2/11 | Touches | open | `tsconfig.json`, `.claude/agents/` e `SITE_CONTENT_DIR` fora ou ambíguos |
| F-10 | MINOR | 13 | spec, todo, constitution | open | textos vencidos; "31 de 31" errado (são 27) |
| F-11 | MINOR | 3 | spec §4.2, §4.9 | open | regra "não citar sddkit" sem escopo; página do sddkit é exceção |
| F-12 | MINOR | 3 | spec §4.1, §4.8 | open | duas regras de stack; `pytest` e Row Level Security não estão em manifesto |
| F-13 | MINOR | 7/10 | spec §4.5 sddkit | open | isolar `HOME`; método de captura do `doctor`; limite de 300 KB |
| F-14 | MINOR | 7 | capturas do Hub | open | mostram "Antologias" e slug de cliente; dono confirma |
| F-15 | MINOR | 13 | todo 1 | open | tarefa de commit: registrar a exceção em §6 |
| F-16 | MINOR | 3 | spec §4.7 T-03, entrada 3 | open | registrar qual texto foi mostrado à empresa; "Lead Android developer" é mais forte que o texto |
| F-17 | MINOR | 3 | spec §4.2 | open | "nomes de banco" ambíguo |

> Origem: relatório do subagente `sdd-audit`, rodada 1. Os achados F-01 e F-10 foram reconferidos no disco pelo autor antes do registro.

## Round 2 — 2026-12-03

- **Mode:** delta
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 2 · MINOR 8

Rodada 1, por id: F-01, F-02, F-03, F-04, F-06, F-07, F-08, F-09, F-10, F-13, F-14, F-15 e F-17 `resolved`; F-05, F-11, F-12 e F-16 `partial` (resíduos tratados abaixo).

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-01 | BLOCKER | 3/11 | spec §4.2 | fixed | 7ª seção com texto fixo para Hub e Biló; `prompt-bilo.md` pede o backlog |
| F-02 | MAJOR | 3/14 | spec §4.4 | fixed | frases confirmadas pelo dono e registradas em `perguntas.md` (F-03); ficha do Fiado declarada superada |
| F-03 | MAJOR | 3/6/14 | spec §4.7 | fixed | dissertação verificada no PDF do dono; frase atribuída; confirmação do honeypot pendente do dono (omitir sem ela) |
| F-04 | MAJOR | 3/14 | spec §4.3 | fixed | o Hub não publica número de teste; sem datas do histórico; "TOTP próprio" fora |
| F-05 | MAJOR | 3/12/14 | spec §4.1, §6 | fixed | Biló provisório; regra da emenda das fichas escrita em §6 (rodada delta só se mudar §4.1 ou o escopo) |
| F-06 | MAJOR | 12/13 | todo, evals | fixed | evidências nas tarefas 1, 10 e 13 |
| F-07 | MINOR | 7 | perguntas F-03 | fixed | o tipo de comércio removido |
| F-08 | MINOR | 3 | spec §4.5 | fixed | sem FAPEMA |
| F-09 | MINOR | 2/11 | Touches | fixed | `tsconfig.json`, agente e `SITE_CONTENT_DIR` |
| F-10 | MINOR | 13 | spec, todo, constitution | fixed | 27 perguntas; textos vencidos atualizados |
| F-11 | MINOR | 3 | spec §4.2 | fixed | escopo: "texto novo desta etapa"; a frase sobre IA do site é do modo conservador (D-012) |
| F-12 | MINOR | 3 | spec §4.1, §4.8 | fixed | uma regra de stack, com fonte nomeada por item; Firestore e Row Level Security entram nas listas |
| F-13 | MINOR | 7/10 | spec §4.5, §6 | fixed | `HOME` isolado; `doctor` como HTML local; 300 KB |
| F-14 | MINOR | 7 | spec §6 | fixed | dono confirmou "Antologias" nas capturas do Hub |
| F-15 | MINOR | 13 | spec §6 | fixed | exceção do commit registrada |
| F-16 | MINOR | 3 | spec §4.7 | fixed | "Android developer in charge of development"; declaração restrita à entrada 5, com a versão mostrada no `checklist.md` |
| F-17 | MINOR | 3 | spec §4.2 | fixed | "nome do banco da instância" |
| F-18 | MAJOR | 3/11 | spec §4.1 versus §4.8 | fixed | `Row Level Security` no Hub, `Firestore` no Fiado, `Kotlin` e `Jetpack Compose` como dois itens em Sobre |
| F-19 | MINOR | 3/14 | spec §4.4 | fixed | frase do Firebase atribuída ao dono em `perguntas.md` (F-03) |
| F-20 | MINOR | 13 | audit.md | fixed | contagem da rodada 1 corrigida para MINOR 11 |
| F-21 | MINOR | 13 | todo 9, checklist | fixed | uma só condição para a frase do honeypot; Scenario 4 inclui T-02 |
| F-22 | MINOR | 13 | todo 1, evals E-018 | fixed | `git status` inicial na tarefa 1; exceção de `portfolio-prints/` nomeada |
| F-23 | MINOR | 3 | prompt-app60, spec §4.5 | fixed | prompt pede o resumo do `TODO.md`; `TODO.md` listado como fonte |

> Observação: as linhas F-01 a F-17 da rodada 1 ficam como estavam (`open`); o estado final de cada id é o da última linha, na rodada 2.

## Round 3 — 2026-12-03

- **Mode:** delta
- **Verdict:** READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 0 · MINOR 4

Rodada 2, por id: F-18 a F-23 e os resíduos de F-05, F-11, F-12 e F-16 `resolved`. Só entram abaixo os achados novos.

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-24 | MINOR | 13 | spec cabeçalho, constitution | fixed | texto sobre o andamento da auditoria atualizado; data da constitution atualizada |
| F-25 | MINOR | 13 | audit.md rodada 2 | fixed | contagem da rodada 2 corrigida para MAJOR 2 · MINOR 8 |
| F-26 | MINOR | 3 | spec §4.2 versus §4.4 | fixed | regra de número de teste: vale o da ficha ou o medido pelo executor, sempre com data; o Hub não publica |
| F-27 | MINOR | 13/1 | todo 7 e 9, spec §4.2 | fixed | confirmação de A-05 no todo 7, com texto fixo de reserva; "versão mostrada e se o inglês foi visto" no todo 9 |

## Premises

| Premise | State | Evidence or owner |
|---------|-------|-------------------|
| O Fiado v2 e as capturas representam o produto atual e o dono as liberou | verified (`perguntas.md`, F-05; capturas abertas) | auditor |
| As fichas do Biló e do App 60+ confirmarão os fatos da spec | untested (dono e sessões, antes das tarefas 7 e 8) | F-05 |
| O `conferir-conteudo`, que nunca rodou, pega o que a spec lhe atribui | untested (executor, no primeiro arquivo, o Fiado) | F-03 |
| `aspect-ratio: 16/10` e o leiaute em retrato cabem a 360 px sem rolagem | untested (executor, tarefa 2) | e2e da fixture e captura |
| A suíte do sddkit roda no clone e o painel não mostra caminho local | untested (executor, antes da tarefa 6) | §6; acrescentar `HOME` temporário (F-13) |
| O `TODO.md` é o backlog do App 60+ (A-05) | untested (dono) | perguntar e registrar |
