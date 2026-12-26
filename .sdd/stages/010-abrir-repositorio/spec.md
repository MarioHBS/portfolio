# Spec — Stage 010: abrir-repositorio

- **Status:** locked
- **Locked-by-audit:** round 5 · 2026-12-23 · fixed 6/13 · dismissed 0
- **Created:** 2026-12-22
- **Amendment 1:** 2026-12-25 · Origin: mudanca-do-cliente · mais itens a neutralizar no histórico; ver "Emenda 1" no fim. Critérios afetados: E-004, E-005, E-014 e E-021 (novo)
- **Origin:** escopo-original
- **Depends on:** 010-A · **Enables:** dominio-proprio
- **Supersedes (partially):** (1) a regra da linha 32 do `BRIEFING.md` ("nunca esconder nem reescrever histórico de commits que mostrem coautoria de IA"): abre-se a exceção de reescrever **texto de arquivos e metadados de autor**, mantendo commits, mensagens e trailers, por decisão do dono em 2026-12-22; (2) o texto de ~19 arquivos de etapas fechadas (005, 006, 007, 009, 010-A), onde só as frases neutras do §4.3 substituem os detalhes internos; (3) os hashes de commit citados nos reports de etapas fechadas, que deixam de existir no repositório novo (§4.4); (4) a D-009 ganha uma nota de que a visibilidade mudou, sem alterar a decisão. Continua valendo tudo o mais.
- **Touches:**
  - paths: `BRIEFING.md`, `discovery.md`, `discovery.json`, `README.md`, `.sdd/**` (texto, §4.3; fecho e índices), `.sdd/stages/010-abrir-repositorio/**`; `.github/workflows/ci.yml` **não** muda (§4.9)
  - fora do repositório: ferramentas baixadas para `_backup-010/tools/` e `git-filter-repo` no Python 3.10 (X1); repositório `MarioHBS/portfolio` no GitHub (renomear, criar, enviar, abrir: X2 a X4, X7, X8); ligação Git do projeto `portfolio` na Vercel (X5); pasta de trabalho local (X6)
  - sequences: nenhuma
  - runtime: `dev-server` (só para o `verify` das tarefas 8, 19 e 21)
  - stability-sensitive: yes

Peso: `full`. A etapa tem ações externas do §8, uma irreversível (tornar o repositório público), e toca gatilhos de `.sdd/audit-lenses.md` (ação externa, decisão que outras etapas herdam).

**Regra de higiene desta pasta:** nenhum arquivo de `.sdd/stages/010-abrir-repositorio/` (spec, todo, evals, checklist, audit, report) contém termo interno do K Entre Nós, nome de projeto de cliente sem autorização, e-mail pessoal ou caminho absoluto da máquina do dono, porque todos entram no histórico público. A única exceção de e-mail é o endereço `noreply` do GitHub do dono, que é público por natureza. Os termos vivem só dentro de `_backup-010/`.

---

## 1. Embedded context

### Decisões travadas que valem aqui

- **D-009:** repositório privado até esta etapa; só abre depois da checklist de segurança (`BRIEFING.md` §10), varrendo **todo o histórico** em busca de segredos.
- **Q-003 (2026-11-27):** K Entre Nós só como cargo de CTO na linha do tempo, com o texto que o dono mostrou à empresa; sem código, arquitetura, funcionalidade não lançada, dado comercial ou material não público. Projeto de cliente sem autorização não é citado.
- **D-005:** com o projeto ligado ao GitHub, push em `main` faz deploy de **produção**; nas outras branches, preview.
- **D-012:** modo conservador; `SITE_CONSERVATIVE_MODE` continua indefinida na Vercel (confirmado pelo dono em 2026-12-22).
- **§8 da constitution:** toda tarefa externa traz os quatro itens (passo exato, efeito real, o que fica público, reversão); autorização do dono na hora e por ação; ação irreversível pede **segunda** confirmação separada; medir e registrar a evidência no `todo.md`.
- **`BRIEFING.md` (linha 32):** nunca esconder nem reescrever histórico de commits que mostrem coautoria de IA. Por isso o histórico é reescrito **só no texto de arquivos e nos metadados de autor**, mantendo todos os commits, as mensagens e os trailers `Co-Authored-By`.

### Decisões do dono para esta etapa (2026-12-22)

1. **Como abrir:** reescrever o histórico com `git filter-repo`, mantendo os commits, as mensagens e os trailers; nada de repositório com 1 commit.
2. **Texto sensível:** trocar por **frase mais neutra** (não remover o trecho). As frases exatas são aprovadas pelo dono antes da reescrita (§4.3).
3. **GitHub Actions:** continua bloqueado na conta; o `verify` local é a barreira (E-016 da 008 fica registrado, não resolvido).
4. **Q-A:** repositório **novo** (o atual é renomeado e fica privado), não `force push`.
5. **Q-B:** e-mail de autor e committer trocado para o `noreply` do GitHub do dono (`19175417+MarioHBS@users.noreply.github.com`, medido por `gh api`).
6. **Q-C:** licença decidida depois, fora desta etapa.

### O que já existe (medido em 2026-12-22; a rodada 1 da auditoria confirmou os itens marcados com ✓)

- Repositório `MarioHBS/portfolio` ✓: **privado**, 0 forks, 0 pull requests, branch padrão `main`; em `origin` há 5 branches (`main`, `develop`, `etapa-008-…`, `etapa-009-…`, `etapa-010-abrir-repositorio`). `main`, `develop` e `etapa-010-abrir-repositorio` estão no mesmo commit; a última foi publicada pela extensão do editor, sem push do executor. Todas as outras branches locais já estão mescladas em `develop` ✓.
- Histórico ✓: **90 commits** em 2026-12-22 (a etapa acrescenta mais; o número de referência é o **N medido na tarefa 2**), 19 refs locais e remotas, sem tags, 4 MB, 12 merges (`git rev-list --merges --all --count`). Autor e committer iguais nos 90, com **um e-mail pessoal que não é o e-mail público do site**; esse e-mail **não** aparece em nenhum blob nem mensagem ✓, só nos metadados. Cada commit tem exatamente 1 trailer `Co-Authored-By: Claude Sonnet 5.5`; nenhuma mensagem cita hash de commit ✓.
- Segredos ✓: `.env.example` (modelo, só nomes) é o único arquivo com nome de segredo no histórico; `.sdd/.session.json` foi rastreado em 2 commits e depois saiu; não há `google-services.json`, `local.properties`, keystore nem `.env`. `gitleaks` e `git filter-repo` **não estão instalados**; no `PATH` há Python 3.10 (o primeiro) e 3.12.
- Detalhes internos do K Entre Nós e projeto de cliente sem autorização: no `HEAD`, uma linha da tabela de destaques, uma linha da lista de projetos secundários e uma frase de "diferenciais" em `BRIEFING.md`; `discovery.md`, `discovery.json`; `.sdd/CHANGELOG.md`, `.sdd/backlog.md`, `.sdd/constitution.md`; e specs, evals, reports e checklists de 19 arquivos de `.sdd/stages/` (005, 006, 007, 009, 010-A). O nome "K Entre Nós" como **cargo** (CTO) é público e autorizado (`content/site/*.json`, `cv/*`); o que passa do limite são os detalhes de arquitetura e produto e o projeto de cliente sem autorização, também em versões antigas desses arquivos. A lista completa só existe em `_backup-010/` (tarefa 3). Não verificável pela auditoria; é a tarefa 4.
- PDFs e imagens ✓: 36 caminhos de imagem/PDF no histórico, os mesmos 36 do `HEAD`; 41 blobs, dos quais 5 são versões antigas (2 versões de cada um dos 4 PDFs de `content/cv/` e 1 SVG de fixture). **Medido pela auditoria:** o texto dos 8 blobs de PDF de `content/cv/` não tem telefone, e-mail nem CEP, e a versão antiga difere da atual só pelo link do site. Imagens raster não foram abertas (tarefa 4).
- Caminhos locais do Windows (pasta de usuário e pastas privadas do dono): 9 arquivos do `HEAD` com o padrão de caminho absoluto de unidade do Windows guardado em `_backup-010/padroes-proibidos-regex.txt` (o número muda com o padrão; a tarefa 11 registra o arquivo usado), quase todos em specs e checklists de etapas fechadas. **Decisão proposta:** ficam (são histórico de etapas fechadas, o nome de usuário é genérico e os nomes de pasta não revelam conteúdo); o dono confirma na tarefa 11 (E-017).
- Links externos ✓: `ExternalLink` aplica `rel="noopener noreferrer"` (`src/components/ExternalLink/ExternalLink.tsx:15`); `tests/build/pages.test.ts` e `tests/e2e/pages.spec.ts` verificam; `target="_blank"` só existe no `ExternalLink`.
- GitHub Actions ✓: `.github/workflows/ci.yml` existe; `gh run list` vazio; a conta bloqueia (008, E-016). O token do `gh` tem os escopos `gist, read:org, repo, workflow`, **sem `delete_repo`**.
- `README.md` ✓ **não** diz que o `verify` local é a barreira; só a constitution §7 diz.
- Vercel ✓: projeto `portfolio` (`prj_RWxCvDOvP8cFI3PwASdcgBE3TDS5`), Node 24.x; produção em `https://mariohbs.vercel.app`, deploy `Ready`; a pasta `portfolio-web` **não está ligada** ao projeto (`.vercel/project.json` ausente; `.vercel/` já está no `.gitignore`). A ligação atual do projeto com o repositório não aparece na CLI: conferir no painel (tarefa 1).
- Reports de etapas fechadas citam hashes de 7 caracteres; a reescrita muda **todos** os hashes (§4.4).

### Ligações

- Consome da 010-A: `cv/` e `content/cv/` (serão públicos); a premissa "o PDF normal já está publicado" vale enquanto `SITE_CONSERVATIVE_MODE` seguir indefinida.
- Entrega à `dominio-proprio`: repositório público, novo, ligado à Vercel, com a barreira de qualidade registrada (o `verify` local).

---

## 2. Stage goal

Abrir o repositório do portfólio ao público de modo que nada do que o limite da Q-003 e a checklist de segurança do `BRIEFING.md` §10 proíbem esteja em **nenhum commit** visível, mantendo os commits, as mensagens e a coautoria de IA, e sem tirar o site de produção do ar.

---

## 3. Scope

**Included:**

- Corte do histórico, espelho e linha de base fora do scratchpad (§4.1).
- Varredura de segredos, dados pessoais e projeto de cliente sem autorização em **todo** o histórico (§4.2).
- Frases neutras aprovadas pelo dono, e-mail de autor e `.sdd/.session.json`, aplicados a todo o histórico por `git filter-repo` (§4.3).
- Ensaio e prova da reescrita (§4.4).
- Repositório novo no lugar do atual, antes privado, depois verificado e só então aberto (§4.5, §4.8).
- Religar a Vercel (§4.6) e trocar a pasta de trabalho (§4.5).
- Checklist do `BRIEFING.md` §10, item por item (§4.7).
- Registro do `verify` local como barreira (§4.9).
- Registro da decisão nos documentos do projeto e no backlog (§4.10).

**Frozen-scope gate:** depois de `locked`, a implementação não acrescenta trabalho fora desta seção. Algo novo vira outra etapa ou emenda registrada com `Origin` própria.

**Explicitly out of scope (do not do in this stage):**

- Mudar `src/`, `messages/`, `content/`, `public/`, `next.config.ts`, `vercel.json` ou os testes (o site não muda; E-014).
- Licença do repositório, apagar o repositório antigo, apagar `_backup-010`, liberar o GitHub Actions: o dono decide depois; cada um ganha uma entrada no backlog (§4.10).
- Mudar a Deployment Protection, o domínio, definir `SITE_CONSERVATIVE_MODE`, ligar GitHub Actions.
- Reescrever mensagens de commit ou trailers de coautoria.
- Editar textos de etapas fechadas além das frases neutras do §4.3.

---

## 4. Technical detail (already decided)

### 4.1 Corte do histórico, espelho e linha de base (tarefas 1 e 2)

**Ponto de corte.** O histórico que vai a público é o que existe quando o espelho é tirado. Antes da tarefa 2, a pedido do dono (o fluxo do projeto: commit na branch da etapa e merge em `develop`), o executor faz na branch `etapa-010-abrir-repositorio` o commit com a spec travada, o `todo.md`, o `evals.md`, o `checklist.md`, o `audit.md`, a mudança do `backlog.md` e as mudanças que a trava produz na constitution (estado e etapa ativa), no `roadmap.md` e no `CHANGELOG.md`; e mescla essa branch em `develop`, **com o trailer `Co-Authored-By` do projeto no commit e no merge** (eles entram nos N do E-004); o pedido do dono para esses commits é registrado na hora no `todo.md`. A `main` **local não é tocada**: o repositório que vai a público ganha a `main` dentro do `reescrito.git` (§4.3). Resultado: `develop` local com tudo o que a etapa produziu até aqui. A evidência das tarefas 2 em diante, o README e o fecho **não** estão no histórico reescrito; entram por um commit novo no clone novo (§4.5, X8).

**Espelho.** `git clone --mirror --no-local <pasta local portfolio-web> _backup-010/espelho.git` (a pasta `_backup-010` fica **ao lado** de `portfolio-web`, fora de qualquer repositório e do scratchpad, pela lição da 010-A, report §7). Do espelho, manter só `refs/heads/develop` e `refs/heads/main` (esta fica como está, atrás da `develop`): apagar `refs/remotes/*` e as demais branches (todas já mescladas em `develop`, conferido). Depois:

- `N` = `git rev-list --all --count` do espelho podado (**fixa o valor de referência de todos os evals**); `git for-each-ref` e seu `sha1sum`; `git count-objects -vH`.
- Linha de base do GitHub, salva em `_backup-010/baseline-github.txt`: `git ls-remote origin` e `gh repo view --json visibility,defaultBranchRef,forkCount`.
- `_backup-010` guarda também `tools/`, `substituicoes.txt`, `mailmap.txt`, `commit-map.txt`, `varredura-*.txt`. **Nada disso entra em repositório.** Só é apagada com autorização do dono, depois do fecho.

### 4.2 Varredura (tarefas 3 a 5)

- **Lista candidata (tarefa 3, antes de varrer).** O executor monta em `_backup-010/substituicoes-candidatas.txt` os termos e trechos internos a partir dos locais do §1 e de `git log --all -S` sobre os arquivos afetados. A lista é conferida pelo dono na tarefa 6.
- **Ferramentas (X1).** `gitleaks`: binário de release oficial do projeto, baixado para `_backup-010/tools/gitleaks/` (pasta nova, vazia), com o checksum do `checksums.txt` da própria release conferido; nada vai ao `PATH`. `git-filter-repo`: `python -m pip install --user git-filter-repo` no Python 3.10 do `PATH`. Registrar versões e o checksum.
- **Segredos (tarefa 4).** `gitleaks git --log-opts="--all" --redact` sobre o espelho; `git log --all --name-only` filtrado por `.env`, `google-services.json`, `local.properties`, `*.jks`, `*.keystore`, `*.pem`, `*.key`, `.session`; e `git grep` sobre `$(git rev-list --all)` dos padrões que o `gitleaks` padrão pode deixar passar: `postgres://`, `postgresql://`, `service_role`, `anon key`, `AIza`, `sk_live`, `firebase` com `apiKey`. Cada achado é classificado (segredo real, ou falso positivo com motivo). Segredo **real**: a etapa **pausa**, o dono é avisado e revoga a chave ele mesmo no serviço de origem (ação do dono, fora de X1 a X8) **antes** de qualquer outra tarefa; o executor mede depois que a chave não vale mais.
- **Padrões proibidos.** Dois arquivos em `_backup-010/`: `padroes-proibidos.txt` (**literais**, e-mail pessoal antigo e termos internos, para `git grep -F -f`) e `padroes-proibidos-regex.txt` (**expressões regulares**, caminho absoluto de unidade do Windows, para `git grep -E -f`). A tarefa 2 grava o e-mail e o caminho; os termos internos entram na tarefa 6, copiados da `substituicoes.txt` aprovada. `git log -S` não aceita arquivo: roda em laço sobre `padroes-proibidos.txt`. Comandos e evidência citam **só os arquivos e as contagens**, nunca o padrão, porque o `checklist.md` e o `todo.md` vão a público. O padrão de caminho não pode pegar a letra de unidade `P:` usada em prosa.
- **Dados pessoais e de clientes (tarefa 4).** Varrer blobs **e** mensagens de todos os commits com a lista candidata; padrões de telefone brasileiro, e-mail, CEP e caminho absoluto em **texto** (PDFs por extração de texto, como `tests/unit/cv.test.ts`, não por busca binária); o escopo inclui os caminhos rastreados `.claude/`, `.vscode/`, `.kilo/`, `.github/`, `AGENTS.md`, `docs/`, `tests/fixtures/`, além de `content/`, `messages/`, `public/`, `cv/`.
- **Imagens e PDFs do histórico (tarefa 4).** Listar os blobs de imagem e PDF de todo o histórico (`git rev-list --objects --all`) e abrir cada versão que não esteja no `HEAD` (os 5 blobs antigos já conhecidos e os que aparecerem; no total são 12 blobs de PDF no histórico, 8 de `content/cv/` e 4 de `tests/fixtures/`); imagens raster são abertas uma a uma. Se um blob antigo tiver dado a tirar, o remédio é **`--blob-callback` por hash** (ou substituir o blob), **nunca** `--path … --invert-paths` nos 4 PDFs de `content/cv/` (apagaria também a cópia do `HEAD`), e o dono decide antes de aplicar.
- **Semântica (tarefa 5).** Literais não pegam paráfrase: extrair as **versões distintas** (blobs únicos) dos arquivos afetados para `_backup-010/versoes/` e conferi-las pelo `conferir-conteudo` com esse diretório disponível a ele e a lista passada **no prompt**; se o agente não alcançar a pasta, o executor segue a checklist do agente e marca o resultado como autoexame. O dono lê o `git diff` completo da reescrita (§4.4) antes de aprovar.
- A varredura se repete **depois** da reescrita, sobre o clone reescrito e depois sobre o repositório novo ainda privado (§4.8).

### 4.3 Reescrita do histórico (tarefa 7, em clone descartável)

Ferramenta: `git filter-repo`, rodado em **clone novo do espelho** (`git clone --mirror --no-local _backup-010/espelho.git _backup-010/reescrito.git`; a ferramenta exige clone novo e aceita repositório nu; se ela recusar mesmo assim, **não** usar `--force` sem registrar o motivo e ter o aval do dono), com:

- `--replace-text _backup-010/substituicoes.txt`: cada detalhe interno vira a **frase neutra** aprovada. O nome "K Entre Nós" como cargo (CTO) e as formas já públicas ficam como estão.
- `--mailmap _backup-010/mailmap.txt`: autor e committer passam ao `noreply` do §1, mantendo o nome.
- `--invert-paths --path .sdd/.session.json`.
- `--prune-empty never --prune-degenerate never` (garante que nenhum commit, nem os merges, some).
- Sem `--replace-message`, salvo se a tarefa 4 achar termo interno em mensagem; sem `--preserve-commit-hashes` (os hashes **têm** de mudar). Trailers `Co-Authored-By` ficam como estão. A medição "nenhuma mensagem cita hash" é repetida no espelho.
- **Frases neutras:** o executor propõe a lista `antes → depois`; sem aprovação do dono por escrito ela não é aplicada. A frase neutra diz só o que já é público (cargo, empresa, período) e nunca descreve arquitetura, funcionalidade ou dado comercial; para o projeto de cliente, "projeto de cliente sem autorização de citação".
- Depois do `filter-repo`, em `reescrito.git`: `git branch -f main develop` (a `main` do repositório novo nasce igual à `develop` reescrita; a `main` local do dono não é mexida). Copiar o `commit-map` para `_backup-010/commit-map.txt` (fica na tarefa 7).
- O `HEAD` reescrito é o que vai a público. **Não há commit de "limpeza"** sobre o histórico antigo; o único commit acrescentado depois da reescrita é o da X8 (§4.5), com evidência, README e fecho.

### 4.4 Ensaio e prova (tarefa 8)

Cada comando diz de qual repositório sai. **Contagens, trailers, autores e buscas de termo rodam em `reescrito.git`** (só tem o histórico novo; `--all` ali não pega nada antigo). **`verificacao`** (`git clone --no-local _backup-010/reescrito.git _backup-010/verificacao`, com `git fetch ../espelho.git refs/heads/develop:refs/old/develop`) serve só para o `diff --stat` contra `refs/old/develop` e para `npm ci` e `npm run verify`; nunca se rodam contagens nem buscas por `--all` ali, porque `refs/old/*` traz o histórico antigo.

- Em `reescrito.git`: `git rev-list --all --count` = **N**; `git log --all --format=%B | grep -c 'Co-Authored-By: Claude Sonnet 5.5'` = **N**; `git rev-list --merges --all --count` igual ao do espelho; `git log --all --format=%B | sha1sum` igual ao do espelho (se não houve `--replace-message`).
- Em `reescrito.git`: `git log --all --format='%ae %ce' | sort -u` só com o `noreply`; `git grep -F` do e-mail antigo sobre `$(git rev-list --all)` sem saída.
- Em `reescrito.git`: lista de termos internos, 0 ocorrência em blobs e mensagens de todos os commits (`git grep` sobre `$(git rev-list --all)` e `git log --all -S`).
- Em `verificacao`: `git diff --stat refs/old/develop develop`: só `BRIEFING.md`, `discovery.*` e `.sdd/**`; `src/ messages/ content/ public/ tests/ cv/ vercel.json next.config.ts package.json README.md` com diff vazio. O dono lê o diff completo.
- Os 4 PDFs de `content/cv/` e as imagens de `public/` com o mesmo SHA-1 que no espelho.
- `gitleaks` de novo em `reescrito.git`, 0 achados; em `verificacao` (checkout de `develop`): `npm ci` e `npm run verify` verdes em Node 24, de `P:` maiúsculo (memória `vitest-letra-de-unidade`).
- O `commit-map.txt` (copiado na tarefa 7) tem um cabeçalho `old new` e **N** linhas de pares (**N + 1** linhas). **Os hashes citados em reports e specs de etapas fechadas passam a apontar para commits que não existem no repositório novo; é aceito e registrado no report, não corrigido.**

### 4.5 Repositório novo, ações externas X2 a X4, X6 e X8

**Por que repositório novo e não `push --force` no atual (decidido pelo dono, Q-A):** o GitHub mantém acessíveis pelo hash os commits que deixaram de ser alcançáveis. Os reports de `.sdd/` citam hashes de 7 caracteres, e hash abreviado público resolve. Num repositório público depois de `force push`, os commits antigos (com o texto sensível) continuariam abertos por esses hashes até o GitHub coletar o lixo. Repositório novo não tem esse objeto.

**Antes da X2 (tarefa 10).** Na pasta de trabalho antiga: `git remote remove origin` (reversível: `git remote add origin <url>`). Sem remoto o editor não tem para onde publicar uma branch com histórico antigo (a extensão do editor já publicou uma sem pedido); **as sessões continuam abertas** até a X6, que é a única que as troca. O nome `portfolio` redireciona para o antigo até a X3 criar o novo; **depois da X3** o `origin` da pasta antiga apontaria para o repositório novo, e é só aí que essa janela importaria.

**Ações externas** (cada uma pede a autorização do dono na hora, com os quatro itens abaixo; a medição vai para o `todo.md`):

#### X1 — baixar `gitleaks` e instalar `git-filter-repo`

1. Passo: baixar o zip de release oficial do `gitleaks` para `_backup-010/tools/gitleaks/`, conferir o checksum do `checksums.txt` da release e extrair; `python -m pip install --user git-filter-repo` (Python 3.10). **Chamadas:** `git-filter-repo` roda como `python -m git_filter_repo` (a pasta Scripts de usuário do Python 3.10 **não** está no `PATH` e a spec não a põe); `gitleaks`, pelo caminho completo em `_backup-010/tools/gitleaks/`. Onde esta spec escreve `git filter-repo`, leia-se essa chamada.
2. Efeito real: baixa binários da internet; `pip` grava em `site-packages` do usuário do Python 3.10; nada altera o `PATH`. Não verificado: versão exata disponível e se `python -m git_filter_repo` funciona; se não funcionar, chamar o script `git-filter-repo` da pasta Scripts de usuário pelo caminho completo, sem mexer no `PATH`.
3. Público: nada.
4. Reversão: apagar `_backup-010/tools/gitleaks/`; `python -m pip uninstall git-filter-repo`.

#### X2 — renomear o repositório atual

1. Passo: `gh repo rename portfolio-privado --repo MarioHBS/portfolio --yes`, precedido de nova linha de base do GitHub (`git ls-remote https://github.com/MarioHBS/portfolio.git` salvo em `_backup-010/baseline-github-antes-x2.txt`, pela URL, porque a pasta antiga já não tem `origin`).
2. Efeito real: o repositório passa a se chamar `MarioHBS/portfolio-privado`, continua **privado**, com todas as branches. O GitHub redireciona o nome antigo até alguém criar `portfolio` (a X3 acaba com o redirecionamento). O projeto Vercel acompanha o repositório pela identidade dele, não pelo nome: **pushes ao antigo continuam gerando deploy** até a X5. Não verificado: se a Vercel mostra aviso na renomeação.
3. Público: nada.
4. Reversão: `gh repo rename portfolio --repo MarioHBS/portfolio-privado` (só enquanto o nome `portfolio` estiver livre, isto é, **antes** da X3).

#### X3 — criar `MarioHBS/portfolio` privado e vazio

1. Passo: `gh repo create MarioHBS/portfolio --private` (sem README, sem licença, sem `.gitignore`).
2. Efeito real: um repositório vazio, privado, na conta; encerra o redirecionamento de `portfolio` para o antigo. O primeiro push define a branch padrão: medir `gh repo view --json defaultBranchRef` depois da X4 e exigir `main` (senão `gh repo edit --default-branch main`, dentro da X4).
3. Público: nada (privado).
4. Reversão: o dono apaga o repositório pela interface do GitHub (Settings, "Delete this repository"). O `gh repo delete` **não** serve: o token não tem `delete_repo`, e dar o escopo (`gh auth refresh -s delete_repo`) é outra mudança externa que não está nesta etapa. Depois, renomear o antigo de volta.

#### X4 — enviar o histórico reescrito ao repositório novo

1. Passo: de `_backup-010/reescrito.git`, `git push https://github.com/MarioHBS/portfolio.git refs/heads/main:refs/heads/main refs/heads/develop:refs/heads/develop`.
2. Efeito real: o repositório novo recebe N commits e 2 branches, ainda **privado**. Nenhuma Vercel ligada a ele ainda: **sem deploy**. Medir `gh run list` (a conta bloqueia as execuções).
3. Público: nada (privado).
4. Reversão: o dono apaga o repositório novo (interface) e a etapa recomeça da X3; ou `git push <url> --delete develop` e `--force` de `main` (só no repositório novo, que não tem forks nem PRs).

#### X6 — trocar a pasta de trabalho local (depois da X5, antes da X7)

1. Passo: **o dono** fecha o editor e os terminais abertos em `portfolio-web` (no Windows a pasta em uso não pode ser renomeada) e renomeia `portfolio-web` para `_backup-010/portfolio-web-antigo`; depois, na pasta pai, `git clone --no-local https://github.com/MarioHBS/portfolio.git portfolio-web`, `git checkout develop` e `git switch -c etapa-010-abrir-repositorio`; no clone novo, `git config user.name "Mário Santos"` e `git config user.email 19175417+MarioHBS@users.noreply.github.com` **locais** (a proteção é o e-mail local, que vence o global; `user.useConfigOnly true` só evita identidade adivinhada), e conferir `env | grep '^GIT_'` sem `GIT_AUTHOR_*` nem `GIT_COMMITTER_*`; copiar `.env*` e `.claude/settings.local.json` se existirem (ignorados pelo git) e `.vercel` de `_backup-010/verificacao` (a pasta antiga não tem `.vercel`; o `vercel link` da X5 foi feito lá); **neutralizar o envio até a X8:** `git remote set-url --push origin no-push://bloqueado` (medir `git remote get-url --push origin` com o valor bloqueado e `git push --dry-run origin` **falhando**; `git ls-remote origin` igual antes e depois só prova que a busca segue funcionando), para que a extensão do editor não publique branch no repositório que ficará público; o `git push` só volta na X8 (`git remote set-url --push origin https://github.com/MarioHBS/portfolio.git`, dentro da autorização da X8); `npm ci`; **substituir** `.sdd/stages/010-abrir-repositorio/` do clone novo pela pasta da etapa de `_backup-010/portfolio-web-antigo` (que tem a evidência das tarefas até a 15). Antes de substituir, `git status` da pasta antiga mostra só mudanças em `.sdd/stages/010-abrir-repositorio/` (senão o trabalho extra é guardado antes); `.sdd/.session.json` é ignorado e não é copiado (o `sddkit session sync` o recria). O dono abre a sessão nova (editor e Claude) na pasta nova.
2. Efeito real: o editor, a memória do Claude (indexada pelo caminho da pasta, que continua `portfolio-web`) e as permissões locais passam a olhar para a pasta nova; a antiga fica guardada. Local; não verificado: se o editor reabre sozinho a pasta antiga. A identidade local impede que um commit novo saia com o e-mail pessoal da máquina.
3. Público: nada.
4. Reversão: devolver os nomes das pastas.

**Daqui em diante há um único `todo.md`:** o do clone novo. A evidência da tarefa 16 em diante é escrita nele; a pasta da etapa em `portfolio-web-antigo` não recebe mais nada.

#### X8 — enviar o commit de fecho ao repositório novo (deploy de produção)

1. Passo: no clone novo, na branch `etapa-010-abrir-repositorio` (a pasta da etapa já tem a evidência até a X7, vinda da X6): preparar o README (§4.9), o fecho (report, índice, roadmap, CHANGELOG, backlog, D-009); varrer **os arquivos do commit** com `git grep -F -f padroes-proibidos.txt` (termos e e-mail pessoal antigo) e `git grep -E -f padroes-proibidos-regex.txt` (caminho absoluto); commitar com o trailer `Co-Authored-By: Claude Sonnet 5.5 <noreply@anthropic.com>` do projeto; mesclar em `develop` e levar `main` à `develop` (fast-forward); o merge também leva o trailer do projeto; **antes do push** rodar `npm run verify` (inclui `lint:md` e `build`), restaurar a URL de push (X6), medir `git log --format='%an <%ae> | %cn <%ce>' origin/main..main` e `origin/develop..develop` e exigir só o `noreply`, e então `git push origin develop main`.
2. Efeito real: com a Vercel ligada (X5), o push em `main` faz deploy de **produção** (D-005) e o de `develop`, um deploy de **preview**; o site não muda (E-014). Só texto e README mudam no repositório. Primeiro push de produção do repositório novo.
3. Público: o repositório já é público (X7); os commits vão a público assim que enviados.
4. Reversão: `git revert` do commit e novo push (outro deploy de produção, sem efeito no conteúdo), e voltar a neutralizar a URL de push se o dono quiser. **Não tira do histórico** nada que tenha ido; por isso a checagem de autor e a varredura vêm antes do push.

A evidência da **X8 e do deploy dela** só pode ser registrada depois do push: fica no `todo.md` local e entra no **primeiro commit da etapa seguinte** (única exceção). O `report.md` do fecho marca E-011, E-012, E-016, E-019 e E-020 como "pendentes de evidência posterior" (a medição do autor e o `sddkit doctor` acontecem depois do commit e não cabem nele), com a data, e o dono é avisado se a medição falhar (a etapa é reaberta).

Aviso sobre hashes: os hashes locais antigos **não** são os do remoto novo. Nunca `git push --force` do clone antigo para o repositório novo.

### 4.6 Vercel (X5)

#### X5 — religar o projeto `portfolio` ao repositório novo

1. Passo: em `_backup-010/verificacao`: `vercel link --yes --project portfolio --scope mariohbs-projects` (escreve `.vercel/`, já ignorado pelo git); depois, se `vercel project inspect portfolio` e o painel (tarefa 1) mostrarem **repositório já ligado** (o caso esperado: o push de 2026-12-22 gerou deploy de produção), `vercel git disconnect` e em seguida `vercel git connect https://github.com/MarioHBS/portfolio.git`. Se a CLI recusar ou pedir confirmação não prevista, parar e usar o fluxo do painel (Settings, Git, Disconnect, Connect Git Repository, escolher `MarioHBS/portfolio`) feito pelo dono, com a medição do executor.
2. Efeito real: o projeto deixa de seguir o repositório antigo e passa a seguir o novo; nada muda no domínio, nas variáveis nem na Deployment Protection; `disconnect` e `connect` **não disparam deploy**. Enquanto desligado, um push em qualquer repositório não gera deploy. Não verificado: o comportamento com os deployments antigos e se o app GitHub da Vercel enxerga o repositório novo (o dono confere no painel antes: qual repositório está ligado hoje, e se o app tem acesso a **todos** os repositórios ou só a alguns).
3. Público: nada.
4. Reversão: `vercel git disconnect` e `vercel git connect https://github.com/MarioHBS/portfolio-privado.git` (o antigo, renomeado).

- Medição: `vercel project inspect portfolio` (ligação) e `vercel ls` (sem deploy novo). O deploy vem na X8 (E-012). Se o `vercel git connect` falhar, o dono liga pelo painel (passo a passo no `todo.md`) e o executor mede.

### 4.7 Checklist do `BRIEFING.md` §10, um item por cenário no `checklist.md`

1. Segredos em todo o histórico: `gitleaks` + `git log` + padrões de conexão (§4.2).
2. Dado pessoal de terceiros em capturas, texto ou dados de exemplo: `conferir-conteudo` sobre o escopo do §4.2 e as versões distintas de `.sdd/`, `BRIEFING.md`, `discovery.*`.
3. Capturas de projetos privados com dados fictícios ou desfocados: o dono confirma por escrito na conversa (a declaração vale, memória `autorizacao-declarada-pelo-dono`), com a lista das capturas por projeto em `public/projects/`.
4. Autorização por escrito de cada cliente exibido: a lista das 4 autorizações (Biló, App 60+, IESM, Reserva Lugar) e a do cargo do K Entre Nós, cada uma com a data da declaração do dono já registrada nos checklists da 005.
5. Telefone e endereço residencial fora do site, dos PDFs **e do histórico**: varredura de texto e dos 12 blobs de PDF do histórico.
6. Links externos com `rel="noopener noreferrer"`: `tests/build/pages.test.ts` e `tests/e2e/pages.spec.ts` verdes, e `git grep -n 'target="_blank"' -- src` só no `ExternalLink`.

### 4.8 Porta antes de abrir (X7, irreversível)

**Antes da X7** (todas as condições, registradas no `checklist.md`):

- `git ls-remote https://github.com/MarioHBS/portfolio.git` (repositório novo, ainda privado) mostra **só** `main` e `develop`, nos hashes do `reescrito.git`.
- `git clone --mirror` do repositório novo privado (para uma pasta nova) e a varredura do §4.4 repetida sobre ele: N commits, N trailers, 0 termos internos, 0 e-mail pessoal antigo, só o `noreply`, `gitleaks` 0 achados.
- Tarefa 10 feita (remoto removido da pasta antiga) e X6 feita (a pasta nova é a de trabalho).
- Checklist do §4.7 aprovada por escrito pelo dono, e as frases neutras já aprovadas (E-003).
- A **segunda** confirmação do dono, separada da autorização.

#### X7 — tornar o repositório público

1. Passo: `gh repo edit MarioHBS/portfolio --visibility public --accept-visibility-change-consequences`.
2. Efeito real: o repositório novo, com o histórico reescrito, fica visível a qualquer pessoa, indexável por buscadores e copiável por terceiros. **Não se desfaz** (um repositório que foi público pode ter sido copiado). O antigo (`portfolio-privado`) continua privado.
3. Público: o repositório inteiro, com o histórico dos N commits, para qualquer pessoa.
4. Reversão: **IRREVERSÍVEL.** Voltar a privado não recolhe cópias nem o que já foi indexado.

**Medição:** `gh repo view MarioHBS/portfolio --json visibility`; sem credencial (`GIT_TERMINAL_PROMPT=0 git -c credential.helper= ls-remote https://github.com/MarioHBS/portfolio.git`) igual ao local; clone anônimo completo com as mesmas opções e varredura de novo; hash antigo **completo (40 caracteres)**, da coluna `old` do `commit-map.txt` e que apareça em `.sdd/`, buscado por `git fetch origin <hash>` falha e `https://github.com/MarioHBS/portfolio/commit/<hash>` responde 404; controle positivo: um hash novo responde 200 pela mesma URL.

### 4.9 GitHub Actions (decisão do dono, 2026-12-22)

- `ci.yml` **não** muda e não é executado (a conta bloqueia). O `README.md` **não** diz hoje que o `verify` local é a barreira (só a constitution §7); a tarefa 19 (no commit da X8) acrescenta uma linha: verificação antes de publicar é `npm run verify`, local; o CI do GitHub está bloqueado nesta conta.
- Medir depois da X4: `gh run list --repo MarioHBS/portfolio` mostra se o repositório novo gera execuções; resultado no `todo.md`. Se gerar e falhar por bloqueio, é só registrado.
- `lhci` no `ubuntu-latest`: **não aplicável** enquanto o CI não rodar (E-011).

### 4.10 Documentar a decisão (tarefa 19, no commit da X8)

- `.sdd/CHANGELOG.md`: entrada de 2026-12 com a decisão (repositório novo, histórico reescrito com os hashes novos, e-mail `noreply`, hashes antigos inexistentes) e a linha do índice da constitution §6.
- Constitution §3, linha da D-009: nota de que a visibilidade mudou na etapa 010 (sem alterar a decisão).
- `.sdd/backlog.md`: quatro seções novas, cada uma com origem e tarefas curtas: licença do repositório; apagar `portfolio-privado` (irreversível, confirmação própria; pela interface do GitHub ou com o escopo `delete_repo`); apagar `_backup-010`; GitHub Actions bloqueado na conta (liberar ou manter o `verify` local como barreira, e conferir o `lhci` no `ubuntu-latest` se rodar).
- O CHANGELOG cita que a reescrita tocou só texto de arquivos e metadados de autor, mantendo mensagens e trailers, como exceção decidida pelo dono em 2026-12-22 à linha 32 do `BRIEFING.md`.

**Contracts / interfaces:**

- Pasta privada da etapa, **ao lado** de `portfolio-web`, chamada `_backup-010/`: `espelho.git/`, `reescrito.git/`, `verificacao/`, `tools/`, `substituicoes-candidatas.txt`, `substituicoes.txt` (formato `literal:antes==>depois`), `padroes-proibidos.txt`, `padroes-proibidos-regex.txt`, `mailmap.txt`, `commit-map.txt`, `baseline-github.txt`, `baseline-github-antes-x2.txt`, `espelho-porta/` (clone da porta, tarefa 17), `clone-anonimo/` (X7), `versoes/`, `varredura-antes.txt`, `varredura-depois.txt`, `portfolio-web-antigo/` (após a X6). Nada disso entra no repositório.

---

## 5. Acceptance criteria

See evals.md.

---

## 6. Risks / watch points

- **Reescrever muda todos os hashes.** Reports e specs antigos citam hashes que não existem no repositório novo. Aceito (§4.4).
- **Os termos internos não podem aparecer em nenhum arquivo desta pasta** (ver a regra no topo); referir-se a eles por local e por classe.
- **Hash antigo resolve em repositório público.** É o motivo do repositório novo (§4.5). Se o dono mudar de ideia e preferir `force push` no atual, a etapa muda: pedir ao suporte do GitHub a limpeza de objetos inalcançáveis **antes** de abrir, e a E-013 passa a exigir isso.
- **Publicação automática de branch pelo editor** (aconteceu nesta etapa). Mitigação: remover o remoto da pasta antiga antes da X2 (tarefa 10) e a porta do §4.8, que mede o conteúdo **remoto** antes de abrir.
- **Vercel ao religar.** A pasta de trabalho não estava ligada ao projeto; a X5 inclui o `vercel link`. A medição de deploy fica na X8, porque `git connect` não faz deploy. O primeiro push em `main` do repositório novo é produção.
- **Autor trocado para `noreply`:** o GitHub só atribui commits ao perfil se o e-mail estiver vinculado; o `noreply` do próprio usuário está.
- **`filter-repo` e binários.** `--replace-text` ignora binários; conferir que os 4 PDFs e as imagens têm o mesmo SHA-1 antes e depois (E-007). Para versão antiga de PDF ou imagem com dado a tirar, só `--blob-callback` por hash, decidido pelo dono.
- **Ferramentas novas na máquina (X1):** programas de terceiros; baixar só das fontes oficiais, conferir versão e checksum.
- **Conta com Actions bloqueado** pode bloquear outras funções do repositório novo; medido no §4.9.
- **Pasta de trabalho trocada (X6)** muda o que o editor e a memória do Claude veem; o caminho `portfolio-web` continua o mesmo.

### To measure before implementing

| Measurement | Owner | When | Outcome |
|-------------|-------|------|---------|
| `gitleaks git` no espelho: achados e classificação | executor | tarefa 4 | |
| Versões antigas de imagens raster; termos internos em mensagens de commit | executor | tarefa 4 | |
| Lista candidata de termos internos (de `git log -S`) | executor | tarefa 3 | |
| `vercel git connect` com o repositório novo; o app GitHub da Vercel o enxerga | executor + dono | X5 | |
| Qual repositório está ligado hoje à Vercel (painel) | dono | tarefa 1 | |
| Execuções de Actions no repositório novo | executor | depois da X4 | |
| Caminhos locais em etapas fechadas ficam (E-017) | dono | tarefa 11 | proposta: ficam |
| Q-A: repositório novo | dono | decidido | repositório novo (2026-12-22) |
| Q-B: e-mail `noreply` | dono | decidido | `noreply` (2026-12-22) |
| Q-C: licença | dono | decidido | depois, fora da etapa (2026-12-22) |

---

## Emenda 1 (2026-12-25)

- **Origin:** mudanca-do-cliente. **Motivo:** a tarefa 4 e a conferência da tarefa 5 acharam, no histórico, material fora das duas classes do §4.3; o dono decidiu neutralizar tudo e informou outros projetos de cliente sem autorização.
- **Entra também na reescrita**, sempre com frase neutra aprovada pelo dono:
  - (a) detalhe de um cliente autorizado que o dono pediu para tirar, e o resumo do backlog privado dele;
  - (b) a única mensagem de commit que repete (a), por `--replace-message`; os trailers `Co-Authored-By` e as demais mensagens não mudam;
  - (c) um dado de terceiro já apontado numa auditoria anterior;
  - (d) um dado pessoal do dono no backlog;
  - (e) detalhes do repositório privado de um cliente nos documentos da etapa 005;
  - (f) dois outros projetos de cliente sem autorização; como um dos nomes está em `tests/unit/cv.test.ts`, a asserção que o vigiava sai do teste (um disfarce da expressão continuaria legível); aprovado pelo dono em 2026-12-26.
- **Muda no §3:** as exclusões de mudar testes (só o arquivo de (f)) e de reescrever mensagem (só a de (b)).
- **Critérios afetados:** E-004 (o hash das mensagens difere só na linha de (b)), E-005 e E-014 (o diff passa a incluir `tests/unit/cv.test.ts`) e E-021 (novo).
- **Sem nova rodada de auditoria** da spec; a porta continua a ser a conferência da tarefa 5 e a aprovação do diff completo (tarefa 11).
