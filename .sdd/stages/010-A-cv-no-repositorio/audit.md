# Audit — Stage 010-A: cv-no-repositorio

## Round 1 — 2026-12-21

- **Mode:** full
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 2 · MAJOR 6 · MINOR 9
- **Cost:** cerca de 6 minutos e 52 chamadas de ferramenta (modelo herdado da sessão)

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-01 | BLOCKER | 15 Ações externas | spec §1, §4.5 (X1 a X4) | fixed | os quatro itens da §8 agora são passo, efeito real, **o que fica público** e reversão, mais "medir depois" como item à parte |
| F-02 | BLOCKER | 11 Anti-regressão | cabeçalho, Touches, §4.4, E-006 | fixed | `Supersedes (partially)` 007 §4.1 e 009 §4.2; `docs/modelo-de-conteudo.md` entra em Touches, na §4.4, na tarefa 7 e no E-006 |
| F-03 | MAJOR | 5 Dados | spec §1, §4.1, X1, E-001 | fixed | CRLF medido; prova por conteúdo sem CR; cópia de segurança dos 13 arquivos antes da X1; regeneração conferida a partir da cópia LF |
| F-04 | MAJOR | 3 Decisões não tomadas | spec §4.3, E-005, E-015 | fixed | texto igual → `git restore content/cv`; diferente → pergunta ao dono; E-015 passa a cobrir `content` |
| F-05 | MAJOR | 4 Completude | spec §4.2 | fixed | tudo ou nada: gera e valida os 4 em `cv/dist/` e copia de uma vez; falha deixa `content/cv/` intacto (E-003) |
| F-06 | MAJOR | 2 Verificabilidade | spec §4.5, todo 12, E-011, E-013, E-014 | fixed | baseline imediatamente antes da X2; pré-condição "arquivos rastreados limpos"; E-014 só com comandos locais |
| F-07 | MAJOR | 14 Premissas | spec §4.6 | fixed | justificativa corrigida (os caminhos não estão em `.sdd/`); exclusão com aceite do dono na tarefa 16 |
| F-08 | MAJOR | 6 Autorização | spec §4.5 X3 | fixed | o dono autoriza o executor a editar os dois arquivos ou edita ele mesmo; o que fica das regras antigas está dito |
| F-09 | MINOR | 13 Todo | todo 8 | fixed | tarefa 8 virou "conferir" |
| F-10 | MINOR | 13 Todo | todo 11, §6 | fixed | commit e merge locais registrados como fluxo do dono; nenhum push |
| F-11 | MINOR | 7 Segurança | E-007, spec §4.2 | fixed | E-007 cobre os 5 arquivos de `cv/` e `git grep` de nomes privados; o `build.ps1` não cita currículos pessoais |
| F-12 | MINOR | 3 Ambiguidade | spec §4.2, E-003, E-004, todo 4 e 5 | fixed | `Stop`, `Start-Process -Wait`, caminhos absolutos, `--user-data-dir`, receitas de falha, `comparar-pdfs.mjs`, posição no README |
| F-13 | MINOR | 13 Todo | spec §4.5 X2, §4.7 | fixed | o script confere destinos, para no erro e desfaz o 1º `Move-Item`; a sessão nova retoma por `sddkit context`, `todo.md` e `session sync` |
| F-14 | MINOR | 7 Segurança / 14 Premissas | spec §6, X3 | fixed | risco aceito de `.ia` público e de leitura da pasta privada registrado; o dono confirma a variável no painel (pré-requisito do `todo.md`) |
| F-15 | MINOR | 12 Escopo | spec §1, §4.4, Touches | fixed | fatos corrigidos (001 e backlog não citam a pasta privada); `.sdd/backlog.md` em Touches, com tarefa em `abrir-repositorio` e `cv/**` em `dominio-proprio` |
| F-16 | MINOR | 3 / 14 | spec §4.6 | fixed | `audit-round-metrics` migra (5 notas); a regra não está em outro lugar |
| F-17 | MINOR | 3 Ambiguidade | spec §4.4, E-002 | fixed | nomes de arquivos privados ficam no BRIEFING (a `abrir-repositorio` revisa); `git check-ignore` no E-002 |

> A rodada 1 também testou a premissa de regeneração: 3 dos 4 PDFs regenerados com o Chrome atual têm texto idêntico (o en conservador fica para a tarefa 5).

## Premises

| Premise | State | Evidence or owner |
|---------|-------|-------------------|
| Regerar dá o mesmo texto | verified (3 de 4) | rodada 1 do auditor, com `unpdf` e a normalização de `cv.test.ts`; falta o en conservador (tarefa 5) |
| O build funciona com outro Chrome aberto (P2) | untested | executor, tarefa 4, com o Chrome do dono aberto; `--user-data-dir` temporário na spec §4.2 |
| `.ia` já é público (P3) | untested | dono, no painel da Vercel, ao travar a spec (print de 2026-12-09) |
| Mesma unidade `P:` torna a mudança uma renomeação (P4) | untested | executor, `Get-PSDrive P`, baseline da tarefa 12 |
| O Claude acha a memória pela pasta nova (P5) | untested | dono, vendo as 5 notas carregadas na sessão nova (X4) |

## Round 2 — 2026-12-21

- **Mode:** delta
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 2 · MINOR 8
- **Cost:** cerca de 9 minutos e 27 chamadas de ferramenta (modelo herdado da sessão)

Dos 17 achados da rodada 1, 15 ficaram resolvidos; F-03 e F-06 ficaram parciais e voltam nos achados F-18 e F-20 abaixo. O fato "os 5 originais usam CRLF", que sustentava a correção do F-03, era falso: a contagem era de linhas, não de CR (`tr -cd '\r'` dá 0 e `git ls-files --eol` dá `i/lf w/lf`).

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-03 | MAJOR | 5 Dados | spec §1, §4.1, X1, E-001 | fixed | os originais já são LF; a prova passa a ser o SHA-1 idêntico depois do `cp` e do commit |
| F-06 | MAJOR | 2 Verificabilidade | spec §4.5, todo 12, E-011 | fixed | refs por repositório (a privada só tem `master`); o status do portfólio ignora `.sdd/stages/010-A-cv-no-repositorio`; numeração das tarefas corrigida |
| F-18 | MAJOR | 14 Premissas | spec §1, §4.1, X1, §6, E-001 | fixed | fato de CRLF trocado por LF medido (`tr`, `git ls-files --eol`); SHA-1 como prova |
| F-19 | MINOR | 3 | spec §1, §4.1 | fixed | SHA-1 do `build.ps1` é `5b949204227b` (conferido com `sha1sum`) |
| F-20 | MAJOR | 2 Verificabilidade | spec §4.5, todo 12 a 14, E-011 | fixed | o `todo.md` fica modificado de propósito e é ignorado nas comparações de status |
| F-21 | MINOR | 2 | spec §4.5, E-011 | fixed | portfólio: `HEAD main develop origin/main origin/develop`; privada: `HEAD master` |
| F-22 | MINOR | 13 Todo | spec §4.5, §4.7 | fixed | commits são a tarefa 11; a sessão nova começa na 15 e não repete X1 nem X2 |
| F-23 | MINOR | 3 | spec §4.1 | fixed | "os 4 que são cópia" em todo lugar |
| F-24 | MINOR | 11 | spec §1 | fixed | 009 só tem o caminho absoluto na linha 11 |
| F-25 | MINOR | 11 Anti-regressão | Touches, §4.4, todo 8 | fixed | `.sdd/roadmap.md` ganhou a linha `010-A` e entrou em Touches; `sddkit doctor` conferido |
| F-26 | MINOR | 3 | spec §4.5 X3 | fixed | trecho literal das duas edições de JSON na X3 |
| F-27 | MINOR | 2 | spec §4.3, E-004 | fixed | `comparar-pdfs.mjs` compara texto normalizado, URLs das anotações, `totalPages` e título |
| F-28 | MINOR | 10 Testes | spec §4.2, §4.5, E-003, todo 4 | fixed | receita (e): o Chrome falha no 3º PDF; ressalva do erro de disco na cópia; pré-condição de "limpo" reescrita |

> O auditor da rodada 1 também afirmou CRLF (F-03); a medição em disco desta rodada desfez isso. Premissas P1 a P5 da rodada 1 seguem como estavam.

## Round 3 — 2026-12-21

- **Mode:** delta
- **Verdict:** READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 0 · MINOR 4
- **Cost:** cerca de 4 minutos e 11 chamadas de ferramenta (modelo herdado da sessão)

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-29 | MINOR | 2 Verificabilidade | spec §1, §4.1, E-001 | fixed | `git ls-files --eol` só vale para os 3 arquivos rastreados; para os 2 `.md` vale o `tr -cd '\r'` |
| F-30 | MINOR | 11 Anti-regressão | spec §1 | fixed | a 009 tem o caminho absoluto nas linhas 11 e 35 |
| F-31 | MINOR | 13 Todo | todo 8, spec §4.4 | fixed | a linha do `roadmap.md` já existe; a tarefa 8 só confere |
| F-32 | MINOR | 13 Todo | todo 11 e 15 | fixed | a tarefa 11 usa o status com a exclusão; o E-011 é medido pela sessão nova, como primeiro passo da tarefa 15 |

> Hand-off do dono: confirmar no painel da Vercel que `SITE_CONSERVATIVE_MODE` continua indefinida. Passou a item do "Final check" do `todo.md` (antes de fechar a etapa e, de qualquer modo, antes da `abrir-repositorio`): o `cv/` só fica público na 010.
