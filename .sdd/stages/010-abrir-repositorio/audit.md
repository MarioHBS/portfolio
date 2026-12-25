# Audit — Stage 010: abrir-repositorio

## Round 1 — 2026-12-22

- **Mode:** full (agente `sdd-audit` separado do autor)
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 5 · MAJOR 5 · MINOR 7
- **Cost:** cerca de 8 minutos e 37 chamadas de ferramenta (modelo herdado da sessão)

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-01 | BLOCKER | 11 Anti-regressão | spec §4.1, §4.3, §4.4, evals | fixed | ponto de corte declarado: spec e pasta da etapa commitadas e mescladas antes do espelho; "90" virou **N** medido na tarefa 2; evidência, README e fecho entram num commit novo (X8); E-005 e E-010 ajustados |
| F-02 | BLOCKER | Ações externas (§8) | spec §4.6 (X5), todo 15 | fixed | X5 com os quatro itens, `vercel link --scope` antes do `git connect`, reversão por `git disconnect` e `connect` ao antigo, hand-off do dono no painel |
| F-03 | BLOCKER | 3 Ambiguidade / 8 Integrações | spec §4.5 (X8), §4.6, E-012 | fixed | `git connect` não faz deploy; o deploy vem da X8 (push do commit de fecho em `main`), ação nomeada com os quatro itens; E-012 e E-016 ajustados |
| F-04 | BLOCKER | Sigilo de clientes / 7 Segurança | spec §4.5, §4.8, E-018, todo 10 e 17 | fixed | `git remote remove origin` na pasta antiga antes da X2; porta antes da X7: `ls-remote` do novo privado só com `main` e `develop`, `clone --mirror` e varredura repetida (E-018) |
| F-05 | BLOCKER | Ações externas (§8) | spec §4.5 (X1), todo 1 | fixed | X1 com instalador fixo (zip oficial com checksum em `_backup-010/tools/`, `pip` no Python 3.10), os quatro itens e reversão |
| F-06 | MAJOR | 3 Ambiguidade / 5 Dados | spec §4.1, §4.3, §4.5 | fixed | origem do espelho (pasta local, podado para `main` e `develop`), `--prune-empty never --prune-degenerate never`, comando de envio exato, linha de base do GitHub para o E-013 |
| F-07 | MAJOR | 3 Ambiguidade / 2 Verificabilidade | spec §4.2, todo 3 a 6, E-003 | fixed | lista candidata antes da varredura (tarefa 3); verificação semântica sobre versões distintas; dono lê o diff completo antes de aprovar |
| F-08 | MAJOR | 1 Rastreabilidade | backlog, spec §1, E-017 | fixed | caminhos locais: decisão proposta (ficam), registrada, com E-017 e confirmação do dono na tarefa 11 |
| F-09 | MAJOR | Ações externas (§8) | spec §4.5 (X3, X4), todo 13 e 14 | fixed | X3 (criar) e X4 (enviar) separadas, comando exato, "o que fica público", reversão pela interface do GitHub (o token não tem `delete_repo`) |
| F-10 | MAJOR | 2 Verificabilidade | spec §4.4, §4.2, E-005, E-014 | fixed | diff entre repositórios por `git fetch` para `refs/old/*`; `conferir-conteudo` recebe a lista no prompt e as versões em pasta própria, ou autoexame marcado |
| F-11 | MINOR | 11 Anti-regressão | spec §1, §4.9 | fixed | dito que o `README.md` não tem a frase; a tarefa 19 a acrescenta |
| F-12 | MINOR | 7 Segurança | spec §4.2, E-001 | fixed | padrões de conexão e chave de banco ou de nuvem varridos em todo o histórico |
| F-13 | MINOR | 2 Verificabilidade | evals | fixed | E-006 sem condicional; E-010 com N + 1 linhas; E-008 com `npm ci`; E-015 com a URL web do hash antigo; E-013 contra a linha de base |
| F-14 | MINOR | 1 Rastreabilidade | spec Touches, §4.2, §4.4, todo | fixed | referências cruzadas e numeração de tarefas refeitas |
| F-15 | MINOR | Dados pessoais / 7 Segurança | spec, todo, checklist | fixed | caminho absoluto trocado por "ao lado de `portfolio-web`"; regra de higiene estendida a toda a pasta da etapa; escopo do item 2 inclui `.claude/`, `.vscode/`, `.kilo/`, `.github/`, `AGENTS.md`, `docs/`, fixtures |
| F-16 | MINOR | 12 Escopo / 13 Todo | spec §3, §4.10, E-019 | fixed | licença, apagar `portfolio-privado` e apagar `_backup-010` viram seções do backlog; CHANGELOG, índice e nota na D-009 na tarefa 19 |
| F-17 | MINOR | 5 Dados | spec §1, §4.2, §6 | fixed | resultado medido dos 8 blobs de PDF registrado; o remédio para PDF ou imagem antiga é `--blob-callback` por hash, nunca `--invert-paths` nos 4 PDFs |

> `Lens` é o número e o nome da skill `sdd-audit` ou o nome de uma lente do projeto. A rodada 2 deve ser **completa**, não delta: F-01, F-03 e F-04 mudaram a estrutura (ponto de corte, X8, porta antes da X7).

## Premises

| Premise | State | Evidence or owner |
|---------|-------|-------------------|
| O histórico reescrito mantém todos os commits | untested | executor, tarefa 8, com `--prune-empty never --prune-degenerate never` |
| O e-mail pessoal antigo só está nos metadados | verified | `git grep -F` sobre todas as revisões e as mensagens, medido pela auditoria |
| Os 8 blobs de PDF antigos e atuais não têm telefone, e-mail nem CEP | verified | extração de texto, medido pela auditoria |
| Imagens raster antigas sem dado pessoal ou de cliente | untested | executor com `conferir-conteudo`, tarefa 4 |
| A Vercel aceita religar a um repositório novo e o app GitHub o enxerga | untested | dono e executor, X5 |
| O repositório novo privado não recebe refs antigos antes da X7 | untested | executor, tarefa 17 (E-018) |
| A conta com Actions bloqueado não afeta outras funções do repositório novo | untested | executor, depois da X4 |

## Round 2 — 2026-12-22

- **Mode:** full (passada completa; agente `sdd-audit` separado do autor)
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 1 · MAJOR 4 · MINOR 8
- **Cost:** cerca de 12 minutos e 27 chamadas de ferramenta (modelo herdado da sessão)

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-18 | BLOCKER | 7 Segurança / Dados pessoais | spec §4.5 (X6, X8), E-006, E-020, todo 16 e 19 | fixed | identidade local `noreply` e `user.useConfigOnly` no clone novo (X6); X8 mede autor e committer antes do push e leva o trailer do projeto; varredura dos arquivos do commit inclui o e-mail antigo e caminho absoluto; E-020 novo cobre commits depois do corte |
| F-19 | MAJOR | 2 Verificabilidade | spec §4.4, E-004 a E-007 | fixed | contagens, trailers, autores e buscas rodam em `reescrito.git`; `verificacao` serve só ao `diff` contra `refs/old/develop` e ao `verify`, nunca a `--all` |
| F-20 | MAJOR | 8 Integrações / Ações externas | spec §4.6 (X5), todo 1 e 15 | fixed | pasta fixa (`verificacao`); caso esperado de repositório já ligado: `disconnect` e `connect`, com fallback do painel escrito na tarefa 1; medição do repositório ligado hoje |
| F-21 | MAJOR | 13 Todo / 4 Completude | spec §4.5 (tarefa 10, X6), todo 10 e 16 | fixed | o dono renomeia com editor e terminais fechados; a tarefa 10 não fecha sessões; único `todo.md` a partir da X6, com a pasta da etapa copiada da antiga |
| F-22 | MAJOR | 11 Anti-regressão (fluxo de branches) | spec §4.1, §4.3, todo 2 e 7 | fixed | a `main` local não é tocada; a `main` do repositório novo nasce no `reescrito.git` (`git branch -f main develop`); a trava da constitution entra no commit de corte |
| F-23 | MINOR | 2 Verificabilidade | spec X2, E-013, todo 12 | fixed | nova linha de base pela URL imediatamente antes da X2; medição pela URL do antigo |
| F-24 | MINOR | 2 Verificabilidade | spec §4.8, E-015 | fixed | hash antigo completo do `commit-map.txt`, controle positivo, clone anônimo com `credential.helper` vazio |
| F-25 | MINOR | 1 Rastreabilidade | spec, todo, checklist, evals | fixed | referências de tarefa, faixa de evals, 12 blobs de PDF, `verify` no clone novo na tarefa 20, `runtime` |
| F-26 | MINOR | 12 Escopo | spec §3, §4.10, E-019 | fixed | quarta seção do backlog para o GitHub Actions bloqueado |
| F-27 | MINOR | 8 Integrações / 13 Todo | spec X8, todo 19 | fixed | efeito real cita o preview de `develop`; o report marca E-011, E-012 e E-016 como pendentes de evidência posterior |
| F-28 | MINOR | 14 Premissas | spec §1, §4.3, E-004 | fixed | são 12 merges, não 1; o padrão da contagem de caminhos locais é registrado na tarefa 11 |
| F-29 | MINOR | 13 Todo (comandos) | spec §4.1, §4.3, X2 | fixed | `--no-local` nos dois clones, regra para recusa do `filter-repo`, `--yes` no `gh repo rename` |
| F-30 | MINOR | 11 Anti-regressão | spec §4.10 | fixed | o CHANGELOG cita a exceção à linha 32 do `BRIEFING.md` decidida pelo dono em 2026-12-22 |

> Rodada 1: F-08, F-14 e F-16 estavam parciais; os pontos que faltavam foram fechados em F-25, F-26 e F-28. F-10 gerou o F-19, já corrigido. A rodada 3 precisa conferir a identidade do clone novo, a `main` criada no `reescrito.git` e a ordem das tarefas 10 a 16.

## Premises (atualização da rodada 2)

| Premise | State | Evidence or owner |
|---------|-------|-------------------|
| Commits futuros usam o `noreply` | refuted na configuração atual da máquina; corrigida por identidade local no clone novo | `git log --format=%ae origin/main..HEAD` antes do push da X8 |
| O `filter-repo` aceita o clone `--mirror --no-local` | untested | executor, tarefa 7; se recusar, registrar o motivo e pedir o aval do dono antes de usar `--force` |
| O projeto Vercel já tem um repositório ligado | untested (provável) | dono no painel e executor com `vercel project inspect`, tarefa 1 |
| O token do `gh` segue sem `delete_repo` | untested | dono ou executor, `gh auth status`, tarefa 1 |

## Round 3 — 2026-12-22

- **Mode:** full (passada completa; agente `sdd-audit` separado do autor)
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 3 · MINOR 8
- **Cost:** cerca de 7 minutos e 37 chamadas de ferramenta (modelo herdado da sessão)

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-31 | MAJOR | 3 Ambiguidade / 13 Todo | spec §4.5 (X1), todo 1 | fixed | a pasta Scripts de usuário do Python 3.10 não está no `PATH`: `git-filter-repo` roda como `python -m git_filter_repo` (ou pelo caminho completo do script, sem mexer no `PATH`) e `gitleaks` pelo caminho de `_backup-010/tools/` |
| F-32 | MAJOR | 11 Anti-regressão (cabeçalho) | spec cabeçalho | fixed | linha `Supersedes (partially):` com a exceção à linha 32 do `BRIEFING.md`, o texto de etapas fechadas, os hashes dos reports e a nota na D-009 |
| F-33 | MAJOR | 7 Segurança / Ações externas | spec §4.5 (X6, X8), todo 2, 10, 16 | fixed | no clone novo o envio fica neutralizado até a X8 (`set-url --push` inválido, medido antes e depois); a tarefa 10 passa a rodar logo depois da 2 |
| F-34 | MINOR | 8 Integrações | spec X5, X6 | fixed | `.vercel` é copiado de `_backup-010/verificacao` para o clone novo |
| F-35 | MINOR | 2 Verificabilidade | E-005 | fixed | `refs/old/develop develop`, com o repositório de cada comando dito no eval |
| F-36 | MINOR | Dados pessoais / 7 Segurança | spec §1, §4.2, X8, E-020 | fixed | padrões proibidos em `_backup-010/padroes-proibidos.txt`, usados com `git grep -f`; a evidência cita só o arquivo e as contagens; o padrão de caminho some da spec |
| F-37 | MINOR | 3 Ambiguidade / 7 Segurança | spec X6, X8, E-020 | fixed | nome dado; a proteção é o e-mail local mais a medição pré-push com `origin/main..main` e `origin/develop..develop`; `env \| grep '^GIT_'` |
| F-38 | MINOR | 13 Todo | todo 19 a 21, spec §4.9 | fixed | tarefa 19 prepara e roda `npm run verify` (com `lint:md` e `build`) antes do push; a X8 é a tarefa 20, isolada; a 21 confere tudo |
| F-39 | MINOR | 10 Testes / 13 Todo | todo Final check, spec X8 | fixed | E-019 e E-020 entram nos "pendentes de evidência posterior"; o Final check foi reescrito |
| F-40 | MINOR | 3 Ambiguidade | spec §4.1, todo 2 e 19 | fixed | commit de corte e merge levam o trailer do projeto; o pedido do dono para commitar é registrado na hora |
| F-41 | MINOR | 1 Rastreabilidade | spec §1, §4.2, contratos, X3, X6 | fixed | padrão registrado na tarefa 11; arquivos novos na lista de contratos; segredo real pausa a etapa e o dono revoga; branch padrão `main` medida; `git status` da pasta antiga antes da substituição |

> A rodada 2 foi confirmada: das 30 correções das rodadas 1 e 2, 26 estavam completas e 4 tinham restos pequenos, fechados em F-35, F-36 e F-41.

## Premises (atualização da rodada 3)

| Premise | State | Evidence or owner |
|---------|-------|-------------------|
| `git-filter-repo` acessível como `git filter-repo` | refuted com `--user` e o `PATH` atual; trocada por `python -m git_filter_repo` | executor, tarefa 1 |
| A extensão do editor não publica branch no clone novo | protegida por envio neutralizado até a X8 | executor, X6: `git ls-remote origin` antes e depois |
| A Vercel não bloqueia o deploy por autor do commit | untested | executor, X8: medir o deploy |

## Round 4 — 2026-12-23

- **Mode:** delta (agente `sdd-audit` separado do autor)
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 1 · MINOR 4
- **Cost:** cerca de 6 minutos e 21 chamadas de ferramenta (modelo herdado da sessão)

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-42 | MAJOR | 11 Anti-regressão (resto do F-22) | evals E-002 | fixed | o E-002 pedia `main` e `develop` locais iguais; agora exige `develop` local no corte, `main` local intocada e o espelho com as duas refs |
| F-43 | MINOR | 3 Ambiguidade (resto do F-31) | todo 1 e 7 | fixed | as chamadas das ferramentas seguem o X1 (`python -m git_filter_repo`, `gitleaks` por caminho), sem mexer no `PATH` |
| F-44 | MINOR | 3 Ambiguidade | spec §4.2, todo 2 e 6 | fixed | dois arquivos de padrões (literais e regex); a tarefa 2 grava e-mail e caminho, a 6 acrescenta os termos aprovados; `git log -S` em laço |
| F-45 | MINOR | 2 Verificabilidade | spec X6, todo 16 | fixed | `git remote get-url --push origin` com o valor bloqueado e `git push --dry-run origin` falhando |
| F-46 | MINOR | 11 Anti-regressão (texto) | spec §4.5 | fixed | a janela de risco é depois da X3, não da X2 |

> Rodada 3 confirmada: 10 das 11 correções completas e nenhuma regressão; o resto do F-22 virou o F-42. A tarefa 10 agora diz "executar logo depois da 2".

## Premises (atualização da rodada 4)

| Premise | State | Evidence or owner |
|---------|-------|-------------------|
| `python -m git_filter_repo` funciona no Python 3.10 | untested | executor, tarefa 1 (fallback: script pelo caminho completo) |
| O envio do clone novo fica bloqueado | untested | executor, X6: `git push --dry-run origin` falha |

## Round 5 — 2026-12-23

- **Mode:** delta (agente `sdd-audit` separado do autor)
- **Verdict:** READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 0 · MINOR 2
- **Cost:** cerca de 5 minutos e 15 chamadas de ferramenta (modelo herdado da sessão)

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-47 | MINOR | 2 Verificabilidade (resto do F-44) | evals E-005 e E-020, todo 19, spec X8 | fixed | a varredura dos arquivos do commit usa `git grep -F -f padroes-proibidos.txt` e `git grep -E -f padroes-proibidos-regex.txt`; `-F` também nas buscas de termo |
| F-48 | MINOR | 11 Anti-regressão (texto) | spec, regra de higiene | fixed | os termos vivem "só dentro de `_backup-010/`" (em mais de um arquivo) |

> Rodadas 1 a 5 e correções: BLOCKER 6 (5 na rodada 1, 1 na 2) e MAJOR 13 (5, 4, 3 e 1 nas rodadas 1 a 4), todos fixed; nenhum dismissed. Spec travada nesta rodada.

## Premises (rodada 5)

Sem mudança: todas as premissas abertas têm medição e dono nomeados (tarefa 1 para `python -m git_filter_repo` e para o painel da Vercel; X6 para o envio bloqueado; tarefa 17 para o repositório novo privado; X5 para a religação da Vercel).
