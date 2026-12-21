# Spec — Stage 010-A: cv-no-repositorio

- **Status:** locked
- **Locked-by-audit:** round 3 · 2026-12-21 · fixed 2/8 · dismissed 0
- **Created:** 2026-12-21
- **Origin:** divida-tecnica
- **Depends on:** 009 · **Enables:** abrir-repositorio
- **Supersedes (partially):** 007 §4.1 e 009 §4.2 (e o trecho "Currículo em PDF" de `docs/modelo-de-conteudo.md`) — muda **onde** o texto do currículo do site é editado e **como** os PDFs são gerados (`cv/` e `npm run cv:build`, no lugar da pasta privada e do `build.ps1` de lá). Continua valendo: os 4 PDFs em `content/cv/`, os nomes, o teste `cv.test.ts`, o modo conservador e o que o texto diz.
- **Touches:**
  - paths: `cv/**` (novo), `content/cv/**`, `package.json`, `.gitignore`, `README.md`, `BRIEFING.md`, `docs/modelo-de-conteudo.md`, `.sdd/constitution.md`, `.sdd/CHANGELOG.md`, `.sdd/roadmap.md`, `.sdd/backlog.md`, `.sdd/stages/010-A-cv-no-repositorio/**`
  - fora do repositório: `P:\ProjectsWEB\PESSOAL\portfolio` e `P:\Projects\PERSONAL\gerenciamento_curriculo` (renomeadas e reunidas sob `P:\ProjectsWEB\PESSOAL\portfolio-e-curriculo\`), arquivos do currículo privado, `.claude/settings*.json` dos dois projetos e a memória do Claude em `C:\Users\Windows\.claude\projects\` (X1 a X4)
  - sequences: nenhuma
  - runtime: `dev-server`
  - stability-sensitive: yes

Peso: `full`. A etapa toca `package.json` e `content/**` (gatilhos de `.sdd/audit-lenses.md`) e passa de cinco arquivos; o dono concordou em 2026-12-21.

---

## 1. Embedded context

### Decisões travadas que valem aqui

- **D-003 / ADR-002 (Amendment 6):** `content/cv/` guarda os 4 PDFs do currículo. Esta etapa não muda esse formato nem esses nomes.
- **D-009:** repositório privado até `abrir-repositorio`. O que entrar em `cv/` será público depois; só entra o que já está publicado nos PDFs.
- **D-012 / ADR-007:** o modo conservador vale também para o PDF; as variantes `.conservador` existem por isso.
- **§8 da constitution:** toda mudança fora deste diretório é ação externa. Antes de pedir a autorização, o executor escreve quatro itens: (1) o passo exato; (2) o efeito real conhecido; (3) o que fica público e para quem; (4) o plano de reversão ou a declaração de que é irreversível. Depois de cada ação, mede o efeito e registra a evidência no `todo.md`. Ação irreversível exige confirmação separada.
- **Q-003 (2026-11-27):** K Entre Nós só como cargo de CTO. Os textos de `cv/` já cumprem isso (spec 007 §4.1).

### O que já existe

- `content/cv/{pt-BR,en}[.conservador].pdf`: 4 PDFs de 2 páginas, 91971 a 105715 bytes, copiados em 2026-12-10 de `dist/` da pasta privada. Por SHA-1, os 4 são idênticos aos de `dist/` de lá (conferido em 2026-12-21): `pt-BR` `d378d396f1ec`, `pt-BR.conservador` `7ca8a14f5ff2`, `en` `c53d477c2113`, `en.conservador` `df5e44819fa9`.
- `src/content/cv.ts` (`CV_FILES`, `cvSourceFile`, `CV_MAX_BYTES` = 300 KB), `tests/unit/cv.test.ts` (texto, título, links, 2 páginas; lê `CV_DIR` se definida, senão `content/cv`), `tests/build/cv.test.ts`, `checkContent` em `src/content/check.ts` (exige em `content/cv/` **exatamente** os 4 PDFs).
- Na pasta privada `P:\Projects\PERSONAL\gerenciamento_curriculo\` (git próprio, sem remoto; os 2 `.md` do site estão **sem commit**, `??`, e a pasta tem também `?? .claude/`):
  - `Curriculo_site_PT.md` (SHA-1 `1cb9e494f8d2`), `Resume_site_EN.md` (`c4d065991834`);
  - `resume.css` (`a57f28cac649`), `scripts/build.ps1` (`5b949204227b`), `scripts/filtro_conservador.lua` (`e2245b525cb2`);
  - os 5 já estão em **LF**: `tr -cd '\r'` conta 0 bytes CR em cada um e, nos 3 rastreados (`resume.css`, `build.ps1`, `filtro_conservador.lua`), `git ls-files --eol` dá `i/lf w/lf`; os 2 `.md` não têm commit, então para eles só vale o `tr` (medido em 2026-12-21); o `.gitattributes` do portfólio também manda LF (`* text=auto eol=lf`), então o commit não altera os bytes;
  - material que continua privado: `entrevista.*`, `preparacao_entrevista.md`, `estudo_tecnologias.md`, `portfolio_projetos.md`, currículos de 2018 e 2021 e os currículos pessoais `Curriculo_Mario_Henrique_PT.md` e `Resume_Mario_Henrique_EN.md`, que ainda usam o mesmo CSS e filtro.
- Ferramentas na máquina (medido em 2026-12-21): `pwsh` 7.7.1, `pandoc` 3.9.0.2, Chrome em `C:\Program Files\Google\Chrome\Application\chrome.exe` (atualizado em 2026-12-14, depois da geração dos PDFs atuais).
- Regerar funciona: na rodada 1 da auditoria, `pandoc` e o Chrome atuais, sobre as fontes da pasta privada, regeneraram 3 dos 4 PDFs (pt-BR, pt-BR conservador, en) com 2 páginas e **texto idêntico** (mesma extração do `cv.test.ts`) e mesmo tamanho, com SHA-1 diferente. O en conservador ainda não foi testado.
- O build antigo gera `.html` (intermediário, apagado), `.docx` e `.pdf` por variante, e só confere se o PDF existe (um PDF antigo preso no leitor passaria por novo).
- Caminhos absolutos para a pasta privada em arquivos **versionados**: `BRIEFING.md` (linhas 5, 88, 229 a 231), as specs 007 (linhas 10 e 196) e 009 (linhas 11 e 35; outras linhas dela só dizem "pasta privada") e o trecho "Currículo em PDF" de `docs/modelo-de-conteudo.md` (que manda editar e gerar "na pasta privada"). A spec 001 e o `.sdd/backlog.md` **não** citam a pasta privada; o `checklist.md` da 004 cita o caminho antigo do próprio portfólio. As specs e checklists de etapas fechadas são histórico e **não** são editados.
- Nada em `eslint.config.mjs`, `tsconfig.json`, `.markdownlint-cli2.jsonc` (só `README.md` e `docs/**/*.md`), `ci.yml` ou nos testes de build lê uma pasta `cv/` na raiz (conferido em 2026-12-21).
- Memória do Claude em `C:\Users\Windows\.claude\projects\p--ProjectsWEB-PESSOAL-portfolio\memory\`: 9 notas e o índice, indexadas pelo caminho da pasta.

### Ligações

- Consome da 007/009: os nomes dos 4 PDFs e o teste `cv.test.ts`.
- Entrega à `abrir-repositorio`: um repositório que não depende de pasta fora dele para regenerar o currículo e sem caminho absoluto da pasta privada em `BRIEFING.md`, `README.md` e `docs/`.

---

## 2. Stage goal

Passar para dentro do repositório as fontes públicas do currículo do site e um comando que regenera os 4 PDFs, e reunir o portfólio e o currículo privado sob uma pasta pai sem git (`portfolio-e-curriculo`), preservando a memória que ainda vale.

---

## 3. Scope

**Included:**

- `cv/` na raiz do repositório com 5 arquivos: `Curriculo_site_PT.md`, `Resume_site_EN.md`, `resume.css`, `filtro_conservador.lua`, `build.ps1` (§4.1 e §4.2).
- Script npm `cv:build` e `/cv/dist/` no `.gitignore`.
- Regerar os 4 PDFs com o comando novo, provar que dizem o mesmo que os atuais e **não commitar os bytes novos** se o texto for igual (§4.3).
- `BRIEFING.md`, `README.md` e `docs/modelo-de-conteudo.md` sem caminho absoluto nem instrução da pasta privada; seção "Currículo" no `README.md`.
- Linha da etapa em `.sdd/constitution.md` §5, entrada em `.sdd/CHANGELOG.md` e dois itens novos em `.sdd/backlog.md` (§4.4).
- Ações externas, cada uma com autorização na hora (§4.5): apagar os 2 `.md` da pasta privada (X1); renomear e reunir as pastas (X2); ajustar `.claude/settings` dos dois lados (X3); migrar a memória e apagar a antiga (X4).
- Fechar a etapa já na pasta nova: `npm run verify` de novo, relatório, merge na `develop`.

**Frozen-scope gate:** depois de `locked`, nada novo entra aqui; vira outra etapa ou emenda com `Origin`.

**Explicitly out of scope:**

- Qualquer push, deploy, mudança na Vercel ou de visibilidade do repositório (a `abrir-repositorio` continua sendo a única que abre o repositório).
- Limpar o histórico ou tirar detalhes do K Entre Nós e do projeto de cliente sem autorização do `BRIEFING.md`, `discovery.*` e `.sdd/` (tarefas da `abrir-repositorio`).
- Editar specs, reports e checklists de etapas fechadas.
- Alterar o texto dos currículos ou o layout dos PDFs; gerar `.docx` no repositório (o site só usa PDF; os currículos pessoais em DOCX continuam na pasta privada).
- Mover `entrevista.*`, `preparacao_entrevista.md`, `estudo_tecnologias.md`, `portfolio_projetos.md`, currículos antigos ou pessoais: **ficam privados**.
- Apagar transcrições (`.jsonl`) da pasta antiga do Claude.
- Rodar o build no CI ou na Vercel: eles usam os PDFs versionados.

---

## 4. Technical detail (already decided)

### 4.1 Pasta `cv/`

Fica na raiz, **não** em `content/cv/` (o `checkContent` exige ali só os 4 PDFs e a pasta é copiada para as variantes de build) **nem** em `docs/` (o markdownlint reprovaria a sintaxe pandoc `{.ia}` e `:::`).

| Arquivo | Origem | Mudança |
| --- | --- | --- |
| `cv/Curriculo_site_PT.md` | cópia da pasta privada (SHA-1 `1cb9e494f8d2`) | nenhuma no texto |
| `cv/Resume_site_EN.md` | cópia da pasta privada (`c4d065991834`) | nenhuma no texto |
| `cv/resume.css` | cópia da pasta privada (`a57f28cac649`) | nenhuma |
| `cv/filtro_conservador.lua` | cópia da pasta privada (`e2245b525cb2`) | nenhuma |
| `cv/build.ps1` | adaptado de `scripts/build.ps1` (`5b949204227b`) | §4.2 |

**Fim de linha:** os originais já são LF e o `.gitattributes` manda LF, então nada muda no `cp` nem no commit. A prova de "cópia fiel" é o **SHA-1 idêntico** ao da tabela, medido com `sha1sum` depois do `cp` **e de novo depois do commit** (arquivo no disco), para os 4 que são cópia. O `build.ps1` só difere do original pelas mudanças da §4.2 (conferir com `diff`).

Os dois `.md` **saem** da pasta privada (X1); `resume.css`, o filtro e o `build.ps1` **ficam lá também**, porque os currículos pessoais ainda os usam. A duplicação é aceita; o README do repositório diz que `cv/` é a cópia do site. Os `.md` carregam as marcas `.ia` que o filtro conservador remove; o texto marcado é o mesmo do PDF normal já publicado, então a fonte não revela nada além dele. Os `.md` não têm telefone nem e-mail (conferido: não casam com e-mail nem telefone).

**Cópia de segurança antes de qualquer apagamento (X1):** copiar para `cv-originais-AAAAMMDD/` no scratchpad os 13 arquivos da pasta privada que a etapa lê ou apaga (os 2 `.md`, `resume.css`, `build.ps1`, `filtro_conservador.lua` e os 8 de `dist/` do site) e registrar o SHA-1 de cada um. O commit em `cv/` é a cópia durável dos `.md`.

### 4.2 `cv/build.ps1` e `npm run cv:build`

- `package.json`: `"cv:build": "pwsh -NoProfile -File cv/build.ps1"`. Sem parâmetro de lista de arquivos (o `-File` com lista em vírgula passa os nomes como um só; ver spec 007 §4.1).
- `$ErrorActionPreference = 'Stop'`. `$raiz` = pasta do script menos um nível = raiz do repositório; todos os caminhos (fontes, CSS, filtro, saídas) são absolutos a partir dele, nunca relativos ao diretório atual.
- Falha com mensagem clara, antes de gerar qualquer coisa, se `pandoc` ou o Chrome não existirem (caminho do Chrome em `-Chrome`, padrão `C:\Program Files\Google\Chrome\Application\chrome.exe`). Os comentários e o parâmetro padrão do script **não citam** os currículos pessoais nem material privado.
- Para cada fonte (`Curriculo_site_PT.md`, `Resume_site_EN.md`) e cada variante (normal e `-M conservador` com `--lua-filter`):
  1. apagar o `cv/dist/<nome>.pdf` anterior, se houver;
  2. `pandoc … -f markdown -t html5 --standalone --embed-resources --css <cv/resume.css absoluto>` para `cv/dist/<nome>.html`, conferindo `$LASTEXITCODE`;
  3. Chrome `--headless=new --disable-gpu --no-pdf-header-footer --user-data-dir=<pasta temporária> --print-to-pdf=cv/dist/<nome>.pdf <file://…html>`, **esperando** o processo terminar (`Start-Process -Wait -PassThru`, conferindo o código de saída). O `--user-data-dir` temporário impede que o Chrome já aberto do dono receba o pedido e não gere o PDF; a pasta temporária é apagada no fim;
  4. apagar o `.html`. **Sem `.docx`.**
- **Tudo ou nada:** depois de gerar os 4 em `cv/dist/`, validar cada um (existe; `LastWriteTime` posterior ao início do script; tamanho ≤ `CV_MAX_BYTES`, 300 KB; começa com `%PDF`). Só se os 4 passarem, copiar os 4 de uma vez para `content/cv/`: `Curriculo_site_PT` → `pt-BR.pdf`; `Curriculo_site_PT_conservador` → `pt-BR.conservador.pdf`; `Resume_site_EN` → `en.pdf`; `Resume_site_EN_conservador` → `en.conservador.pdf`. **Em qualquer falha anterior à cópia, `content/cv/` fica intacto** (só um erro de disco no próprio `Copy-Item` poderia deixá-lo pela metade) e o script sai com código ≠ 0. Imprime nome, tamanho e data de cada PDF copiado.
- Pré-requisitos (`pandoc` 3.9 e Chrome) valem só para quem regenera. CI e Vercel não rodam o build.

### 4.3 Regerar e comparar

1. Antes de regenerar, copiar os 4 PDFs de `content/cv/` para `cv-antes/` no scratchpad e registrar tamanho e SHA-1.
2. `npm run cv:build`. Esperado: 4 arquivos com data nova, cada um ≤ 300 KB, 2 páginas, em `content/cv/` (e nenhum outro).
3. Comparar com os de antes: texto extraído **igual**, mesmos links, mesmo número de páginas. Como: `CV_DIR=<cv-antes> npm test -- cv` (os mesmos 16 testes sobre os de antes; eles só provam o link do site e as 2 páginas de cada PDF) e, para a igualdade **entre antes e depois**, um script no scratchpad (`comparar-pdfs.mjs`, Node com `unpdf` de `node_modules`, mesma normalização `squash` do teste) que lê os dois conjuntos e imprime igual/diferente, por arquivo, para: texto normalizado, URLs das anotações, `totalPages` e título. O SHA-1 pode diferir (data de criação dentro do PDF); isso não é falha, mas vai para o `todo.md`. Incluir o en conservador, que a rodada 1 não testou.
4. **Decisão:** se o texto, os links e as páginas forem iguais nos 4, restaurar os de antes com `git restore content/cv` e **não** commitar bytes novos (o site publicado não muda). Se algum diferir, parar e perguntar ao dono antes de qualquer commit em `content/cv/`.
5. Rodar de novo `npm test -- cv` depois do `git restore`.

### 4.4 Documentação e índices

- `README.md`: seção "Currículo", entre "Publicação" e "Variáveis e visitas", com: o que há em `cv/`, o comando `npm run cv:build`, os pré-requisitos (Windows, `pwsh`, `pandoc` 3.9, Chrome), que os PDFs gerados ficam em `content/cv/` e precisam de leitura e commit, e que `cv/` é a cópia do site (a pasta irmã privada `gerenciamento-curriculo` guarda os currículos pessoais). Sem caminho absoluto.
- `docs/modelo-de-conteudo.md`, seção "Currículo em PDF": os passos 1 a 3 passam a ser "edite `cv/Curriculo_site_PT.md` e `cv/Resume_site_EN.md`", "rode `npm run cv:build`" e "rode `npm test`" (a cópia para `content/cv/` já é do script); o passo 4 (ler os PDFs antes de commitar) e o parágrafo seguinte (link do site, `SITE_LINKS`) ficam. Atualizar também a menção a `Curriculo_site_PT.md`/`Resume_site_EN.md` "no texto de origem". `npm run lint:md` passa.
- `BRIEFING.md`, linhas 5, 88 e 229 a 231: trocar `P:\Projects\PERSONAL\gerenciamento_curriculo\…` por "pasta irmã privada `gerenciamento-curriculo`", **mantendo o nome dos arquivos privados** (`portfolio_projetos.md`, `entrevista.md`, `Curriculo_Mario_Henrique_PT.md`): são só nomes, e a `abrir-repositorio` já revisa o `BRIEFING.md`. A linha 230 passa a dizer que os PDFs **do site** saem de `cv/` por `npm run cv:build`. A linha 232 (Hub) não muda.
- `.sdd/constitution.md`, `.sdd/CHANGELOG.md` e `.sdd/roadmap.md`: a linha `010-A | cv-no-repositorio` em §5 (antes da `010`), `Active stage`, `Last updated` e a entrada de 2026-12-21 **já foram feitos** na especificação; a tarefa 8 só confere tudo com `sddkit doctor`.
- `.sdd/backlog.md`: em `abrir-repositorio`, acrescentar a tarefa "varrer `cv/` (e os 4 PDFs) no histórico e decidir o que fazer com os caminhos antigos que sobram nas specs 007 e 009 e no checklist da 004"; em `dominio-proprio`, incluir `cv/**` nos footprints e trocar "gerar os 4 PDFs" por `npm run cv:build`.

### 4.5 Ações externas (§8)

Cada ação pede autorização na hora, uma por ação, com a skill `acao-externa`, e tem os quatro itens da §8 mais a medição depois. Registrar cada uma no `todo.md`. **Nenhuma delas publica nada:** são todas locais a esta máquina (itens "Público").

**Pré-condição de X1 a X4:** tudo da §4.1 a §4.4 commitado na branch `etapa-010-A-cv-no-repositorio`. "Limpo" no portfólio é `git status --short -- . ':!.sdd/stages/010-A-cv-no-repositorio'` vazio: a evidência das tarefas é colada no `todo.md`, que fica modificado de propósito e é **ignorado** nas comparações de status (aqui, no baseline e no E-011). Na pasta privada, "limpo" é: nenhuma alteração em arquivo **rastreado**; os não rastreados são `?? .claude/` e, **até a X1**, os 2 `.md` do site (depois da X1, só `?? .claude/`). Sem `stash` nos dois repositórios. Para X2 em diante, VS Code, terminais, `next dev` e Chrome do Lighthouse fechados.

**Baseline imediatamente antes da X2** (tarefa 12, depois dos commits da tarefa 11): no portfólio, `git rev-parse HEAD main develop origin/main origin/develop` e `git branch --show-current`; na pasta privada, `git rev-parse HEAD master` (ela só tem a branch `master`, sem `main`, `develop` nem `origin/*`); nos dois, `git status --short` (portfólio: com a exclusão acima) e `git remote -v` (na privada é vazio); contagem de `.jsonl` em `C:\Users\Windows\.claude\projects\p--ProjectsWEB-PESSOAL-portfolio\`; `Get-PSDrive P` (mesma unidade para as duas pastas). O `HEAD` de comparação é o dessa tarefa, **não** o da tarefa 1.

**X1 — apagar da pasta privada os 2 `.md` do site e as saídas deles**

1. *Passo exato:* depois da cópia de segurança (§4.1) e de conferir o SHA-1 idêntico entre `cv/` e os originais, apagar em `P:\Projects\PERSONAL\gerenciamento_curriculo\`: `Curriculo_site_PT.md`, `Resume_site_EN.md` e, em `dist/`, `Curriculo_site_PT*.{pdf,docx}` e `Resume_site_EN*.{pdf,docx}` (8 arquivos, ignorados pelo git de lá).
2. *Efeito real:* os 2 `.md` nunca foram commitados lá; depois da X1 a única cópia é a do repositório (commitada numa branch local, sem remoto, no mesmo disco) mais a cópia de segurança do scratchpad. Os arquivos de `dist/` são gerados e se refazem com `npm run cv:build`. Nenhum outro arquivo da pasta privada muda.
3. *Público:* nada. Só afeta arquivos locais.
4. *Reversão:* recopiar os `.md` de `cv/` (SHA-1 idêntico) ou da cópia de segurança e rodar `npm run cv:build` para os PDFs.
5. *Medir depois:* manifesto de SHA-1 da pasta privada antes e depois: só somem esses 10 arquivos; `git status` de lá lista só `?? .claude/`.

**X2 — criar a pasta pai e renomear as duas pastas (o dono executa; eu deixo o script pronto)**

1. *Passo exato:* com tudo fechado, em PowerShell fora das duas pastas: criar `P:\ProjectsWEB\PESSOAL\portfolio-e-curriculo`; `Move-Item P:\ProjectsWEB\PESSOAL\portfolio` para `…\portfolio-e-curriculo\portfolio-web`; `Move-Item P:\Projects\PERSONAL\gerenciamento_curriculo` para `…\portfolio-e-curriculo\gerenciamento-curriculo`. O script `C:\Users\Windows\AppData\Local\Temp\claude\s\486205602070\scratchpad\mover-pastas.ps1` (o scratchpad é volátil: se sumir, os comandos acima bastam) confere que os três destinos **não existem**, que as duas origens existem, para no primeiro erro e, se o segundo `Move-Item` falhar, **desfaz o primeiro**.
2. *Efeito real:* mesma unidade `P:`, então é renomeação atômica, sem cópia. O `.git` vai junto; o remoto `MarioHBS/portfolio`, o nome do repositório no GitHub e o projeto da Vercel **não mudam**. O Windows recusa o passo se algum processo segura a pasta. `.next/` e `tsconfig.tsbuildinfo` guardam caminhos absolutos e ficam velhos. A memória do Claude passa a ser procurada em outra pasta e vem vazia (X4). A pasta pai não é repositório git.
3. *Público:* nada. A Vercel e o GitHub não enxergam caminhos de disco.
4. *Reversão:* os dois `Move-Item` ao contrário e remover a pasta pai vazia.
5. *Medir depois:* `git rev-parse HEAD`, `git status --short` e `git remote -v` iguais aos do baseline nos dois repositórios; as duas pastas nos caminhos novos e nenhuma nos antigos.

**X3 — permissões do Claude dos dois projetos**

1. *Passo exato:* o dono autoriza que o executor edite estes dois arquivos (são arquivos de permissão do próprio Claude; sem essa autorização expressa, o dono edita com o trecho do `todo.md`): (a) `…\portfolio-web\.claude\settings.local.json` (ignorado pelo git, por regra global da máquina) ganha, ao lado de `hooks` e `enabledPlugins`, a chave `"permissions": { "additionalDirectories": ["P:\\ProjectsWEB\\PESSOAL\\portfolio-e-curriculo\\gerenciamento-curriculo"] }`; (b) em `…\gerenciamento-curriculo\.claude\settings.json` (não versionado) o valor de `permissions.additionalDirectories` passa de `["P:\\ProjectsWEB\\PESSOAL\\portfolio"]` para `["P:\\ProjectsWEB\\PESSOAL\\portfolio-e-curriculo\\portfolio-web"]`. As duas regras `PowerShell(...)` antigas desse arquivo, que citam o caminho velho do portfólio e do Hub, **ficam** (inofensivas, fora de escopo). **Não** mexer em `portfolio-web\.claude\settings.json`, que é versionado e iria para o repositório público.
2. *Efeito real:* a sessão no `portfolio-web` passa a poder ler a pasta privada (entrevista, preparação, currículos pessoais), e a sessão de lá passa a ler o portfólio. Só afeta o Claude desta máquina.
3. *Público:* nada, mas o risco é de **vazamento por acidente**: com a leitura liberada, um commit futuro pode copiar material privado. Mitigação: `conferir-conteudo` em todo commit de conteúdo e a regra de BRIEFING §14 ("não copiar para cá").
4. *Reversão:* remover a entrada nos dois arquivos.
5. *Medir depois:* `git diff --stat .claude/settings.json` vazio; ler um arquivo de `..\gerenciamento-curriculo` sem pedido de permissão.

**X4 — memória do Claude**

1. *Passo exato:* depois da primeira sessão aberta em `portfolio-web` (que cria a pasta `C:\Users\Windows\.claude\projects\<chave-nova>\`; conferir o nome listando a pasta, porque a letra da unidade pode vir minúscula ou maiúscula), gravar em `<chave-nova>\memory\` as 5 notas da §4.6 e o `MEMORY.md` com 5 linhas. **Depois, com confirmação separada,** apagar `C:\Users\Windows\.claude\projects\p--ProjectsWEB-PESSOAL-portfolio\memory\` (as 9 notas antigas e o índice).
2. *Efeito real:* a gravação só acrescenta arquivos pequenos. O apagamento é **irreversível** para as 4 notas excluídas; as 5 migradas existem na pasta nova. As transcrições (`.jsonl`) **ficam**; só alimentam o `/resume` antigo.
3. *Público:* nada. A memória não está em nenhum repositório.
4. *Reversão:* a gravação, apagando o que foi criado. O apagamento antigo não se desfaz; por isso só ocorre depois de o dono ver a nova sessão carregar as 5 notas e aceitar a lista das 4 excluídas.
5. *Medir depois:* `ls` da pasta nova (5 notas + índice) e da antiga (sem `memory/`); contagem de `.jsonl` da antiga igual à do baseline **mais** as sessões iniciadas depois dele (registrar quais).

### 4.6 Memória: o que migra

Avaliado nota a nota contra o repositório em 2026-12-21 e corrigido na auditoria:

| Nota | Decisão | Motivo |
| --- | --- | --- |
| `git-branch-workflow` | migra | Regra de todo commit; README e constitution não a registram. |
| `autorizacao-declarada-pelo-dono` | migra | Combinado de comportamento que só existe na memória. |
| `vitest-letra-de-unidade` | migra, com o caminho novo `P:\ProjectsWEB\PESSOAL\portfolio-e-curriculo\portfolio-web` | Sem ela `npm test` falha em todos os arquivos. |
| `limite-k-entre-nos` | migra | A decisão está na Q-003, mas §4 não é lida por padrão; é a trava de sigilo antes da `abrir-repositorio`. |
| `audit-round-metrics` | migra | A nota guarda a **regra** (anotar minutos e chamadas por rodada; não fixar o modelo); os `audit.md` só provam que ela foi seguida. Sem a nota, a próxima auditoria perde a instrução. |
| `agentes-e-skills-escolhidos` | exclui | Obsoleta: diz "não criados", e o agente e a skill existem em `.claude/`. |
| `placar-estado-do-repositorio` | exclui | `backlog.md#placar-limitacoes` registra os mesmos fatos ("não compila"). |
| `pastas-dos-projetos-destaque` | exclui, **com aceite do dono** | A etapa 005 está fechada e o conteúdo dos destaques está feito. Os caminhos do Fiado e do App 60+ **não** estão registrados em `.sdd/` (e a própria nota proíbe copiá-los para arquivos versionados): se um dia for preciso refazer capturas, eles se reencontram nas pastas `P:\Projects\PUBLICACAO` e `P:\ProjectsFlutter\WORK`. |
| `perfil-github` | exclui | A pasta irmã `PESSOAL\MarioHBS` não muda; o push já é coberto pela skill `acao-externa`. |

Ao copiar, manter o frontmatter e as ligações `[[nome]]`; links para notas excluídas ficam como estão (a nota pendente é válida).

### 4.7 Depois da mudança de pasta

- A sessão atual termina na X2 (a pasta some do caminho dela). A sessão nova abre **em `portfolio-web`** (nunca na pasta pai: lá não há `.sdd`, `AGENTS.md` nem `.claude`) e retoma por: `sddkit context`, este `todo.md` (as tarefas 1 a 14 estão feitas; a nova sessão começa na **15**, e **não** repete X1 nem X2) e `sddkit session sync`.
- Apagar `.next/` e `tsconfig.tsbuildinfo`; `node_modules` fica (atalhos de `.bin` são relativos); se algo reclamar, `npm ci`.
- `.sdd/.session.json` (local) pode guardar o caminho antigo: `sddkit session sync` o refaz.
- Rodar `npm run verify` pelo PowerShell, `Set-Location "P:\ProjectsWEB\PESSOAL\portfolio-e-curriculo\portfolio-web"` com `P:` maiúsculo, em Node 24 (`fnm exec --using=24 npm.cmd run verify`).
- Fluxo do dono: tudo na branch local `etapa-010-A-cv-no-repositorio`; no fim, merge na `develop` e parar para avaliação. Nada na `main`, nenhum push. Os commits e o merge locais são do fluxo do dono (registrado no §6); o dono é quem pede para avaliar e promover.

**Contratos / interfaces:**

- `npm run cv:build` (raiz do repositório): sai com código 0 e deixa em `content/cv/` exatamente `pt-BR.pdf`, `pt-BR.conservador.pdf`, `en.pdf`, `en.conservador.pdf`; em qualquer falha (sem `pandoc`, sem Chrome, PDF não gerado, PDF velho, acima de 300 KB) sai com código ≠ 0, diz o motivo e **não altera** `content/cv/`.

---

## 5. Acceptance criteria

See evals.md.

---

## 6. Risks / watch points

- **Windows trava a renomeação** se VS Code, terminal, `next dev`, Chrome do Lighthouse ou esta sessão seguram a pasta: fechar tudo; a X2 é do dono, em PowerShell novo fora das pastas.
- **Meia-mudança na X2:** o script desfaz o 1º `Move-Item` se o 2º falhar; conferir o estado das duas pastas antes de seguir.
- **PDF regerado com bytes diferentes:** o teste confere texto, título, links e páginas, não hash. Texto igual → `git restore content/cv`; o site publicado não muda.
- **Chrome do dono aberto:** o `--user-data-dir` temporário evita que o pedido de impressão caia na janela viva (premissa a testar na tarefa 4).
- **Fim de linha:** os originais já são LF e o commit não os altera; a prova de cópia fiel é o SHA-1 idêntico depois do `cp` e depois do commit, e a regeneração é conferida a partir da cópia em `cv/` (tarefa 5).
- **Duas cópias de `resume.css` e filtro:** podem divergir. Aceito; o README avisa que `cv/` é a cópia do site.
- **Perder os 2 `.md` na X1:** eles nunca foram commitados na pasta privada. Por isso a X1 só acontece depois do commit em `cv/`, da conferência de conteúdo e da cópia de segurança.
- **Memória vazia no primeiro dia** na pasta nova: esperado; resolvido pela X4. Não apagar a antiga antes de o dono ver a nova sessão mostrar as 5 notas.
- **Caminhos absolutos que sobram** em specs e checklists de etapas fechadas (007, 009, 004): histórico; a tarefa nova da `abrir-repositorio` (§4.4) decide.
- **`cv/` fica público** na `abrir-repositorio`, com as marcas `.ia` e o texto do currículo. A premissa "o PDF normal já está publicado" vale enquanto `SITE_CONSERVATIVE_MODE` continuar indefinida na Vercel (print do dono de 2026-12-09, spec 009 §1). **Risco aceito:** se o dono ligar o modo conservador depois, `cv/` e o histórico continuam mostrando o texto completo. O dono confirma no painel que a variável continua indefinida **antes de fechar a etapa** (e, de qualquer modo, antes da `abrir-repositorio`).
- **Commit e merge locais:** pertencem ao fluxo do dono (branch local da etapa, merge na `develop`, sem push); nenhuma tarefa faz push.
- **Esta etapa passa à frente da `010` já canônica:** por isso o sufixo (`010-A`), conforme `.sdd/README.md`. A `010` continua `pending` e `Depends on` vazio.
