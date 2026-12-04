# Checklist — Stage 005: conteudo-destaques

- **Evals:** E-001, E-002, E-003, E-004, E-005, E-006, E-007, E-008, E-009, E-010, E-011, E-012, E-013, E-014, E-015, E-016, E-017, E-018

> Preenchido durante a implementação: um cenário por seção, com a ação, o esperado, o obtido e o veredito.

---

## Scenario 1 — verificação automática

- **Executed:** pendente
- **Call / action:** `npm run verify` em Node 24 (E-001, E-002, E-008, E-009, E-010, E-013, E-014, E-015)
- **Expected:** código 0
- **Obtained:** pendente
- **Verdict:** pendente

## Scenario 2 — fatos e paridade

- **Executed:** pendente
- **Call / action:** tabela afirmação–fonte e `conferir-conteudo` (E-003, E-004, E-005, E-016)
- **Expected:** nenhuma afirmação sem fonte; veredito `APTO`
- **Obtained:** pendente
- **Verdict:** pendente

## Scenario 3 — capturas e diagrama

- **Executed:** pendente
- **Call / action:** abrir cada captura e o diagrama nos dois temas, em 360 e 1280 px (E-006, E-007)
- **Expected:** sem dado sensível; rótulos legíveis
- **Obtained:** pendente
- **Verdict:** pendente

## Scenario 4 — Sobre, restrições e aprovação

- **Executed:** pendente
- **Call / action:** leitura da página Sobre e declarações do dono: texto do CTO e versão mostrada, honeypot = HoneypotLabsac (T-02, T-03), aprovação (E-011, E-012, E-017)
- **Expected:** conforme a spec §4.7 e §4.8; aprovação registrada
- **Obtained:** pendente
- **Verdict:** pendente

## Scenario 5 — repositórios de origem

- **Executed:** pendente
- **Call / action:** `git status` antes e depois em cada repositório lido (E-018)
- **Expected:** sem mudança; nenhuma ação externa
- **Obtained (antes, tarefa 1, 2026-12-04):**
  - Hub (branch `staging`, commit `8fc6dde`): `.sdd/.sdd-manifest.json` modificado e `.sdd/.session.json` não rastreado (mudanças do dono, pré-existentes).
  - Fiado (branch `v2.0`, commit `8884f4b`): 11 arquivos modificados ou removidos, 4 não rastreados, entre `.sdd/`, `lib/screens/clientes_screen.dart` e `test/screens/clientes_screen_dialog_test.dart` (trabalho em andamento do dono, pré-existente).
  - App 60+ (repositório na subpasta do app, branch `tarefa/baseline`, commit `30cb709`): `git status` limpo. A pasta pai não é repositório.
  - sddkit: sem cópia local; o clone temporário é feito na tarefa 6, fora de qualquer repositório do dono.
  - Biló: caminho do repositório ainda não informado; registrar quando a ficha chegar.
  - "Depois" (tarefa 13): comparar com estas linhas; qualquer diferença nova vinda desta etapa é falha.
- **Verdict:** pendente

---

## Registro por projeto (E-004, E-007, E-016)

### Fiado (tarefa 4, 2026-12-04)

- **Conferência:** `conferir-conteudo`, 2 rodadas. Rodada 1: NÃO APTO (C-01 "a cada lançamento" sem fonte; C-02 data em inglês ambígua). Corrigidos, com C-03, C-04 e C-07. Rodada 2: **APTO**; observações D-01 e D-02 respondidas pela ficha (`ficha.md`, "Como é testado" e "Status atual"); D-03 e D-04 aplicadas.
- **Capturas (todas abertas e vistas pelo executor):** `01-lista-clientes`, `02-detalhe-cliente`, `03-nova-compra`, `05-resumo`, `06-historico`; nomes e valores fictícios, sem dado real, sem notificação na barra de status; WebP só com bloco `VP8 `, 42 a 60 KB. Veredito: aprovadas. A `04-pagamento` não foi usada.
- **Afirmação — fonte:**
  - clientes, compras, pagamentos, saldo e histórico; "no lugar do caderno" — ficha §2 "O que é".
  - gerações e datas (09/2022–03/2023; Compose com commits em 2023, 2025 e 2026; Flutter v2 desde 05/2026) — ficha §2 "Gerações".
  - modo Local ou Nuvem, repositório abstrato, saldo em cache em lote atômico, lançamentos na coleção do comércio, notificações locais, push adiado — ficha §2 "Decisões" (D-001 a D-006).
  - voltar ao Flutter, Hive, SQLite→Hive e Cloudinary→Firebase Storage — respostas F-03 e F-07 em `perguntas.md`.
  - 134 testes em 27/11/2026; 10 de integração em 8 fluxos em 09/11/2026, defeito do PIN corrigido na mesma etapa; fora da suíte e sem integração contínua — ficha §2 "Como é testado".
  - testada informalmente por uma pessoa em um pequeno comércio; nova versão sem uso nem loja em 27/11/2026 — F-02, F-03 e ficha §2 "Status atual".
  - "intenção de produto mais amplo" — spec §4.4 (resolvida pelo dono em 2026-12-03); pendente de confirmação direta, junto com "até 2023" (C-05, C-06).

### Hub de Gestão de Projetos (tarefa 5, 2026-12-04)

- **Conferência:** `conferir-conteudo`, 2 rodadas. Rodada 1: NÃO APTO (superlativo "requisito mais crítico" sem fonte; corrigido para "um requisito crítico", com ajustes de tom e de redação em inglês). Rodada 2: **APTO**.
- **Capturas (as 5 abertas e vistas):** `central`, `projeto-admin`, `projeto-cliente`, `acesso-negado`, `login`; e-mails `hub.test` e `exemplo.com`, projetos de exemplo, sem barra de endereço ou dado real; nome "Antologias" autorizado pelo dono (2026-12-03). Veredito: aprovadas. PNG 1200 × 760, 11 a 22 KB, só `IHDR`, `IDAT` e `IEND` (conferido por script em 2026-12-04).
- **Diagrama:** conferido a 360 px nos dois temas e idiomas (4 capturas de tela), sem rolagem horizontal e com rótulos dentro das caixas; o rótulo inglês mais longo foi quebrado em duas linhas.
- **Afirmação — fonte:**
  - login Google só para e-mails autorizados, central, área por projeto em `/p/<slug>`, pt-BR e en, "ainda não existem" — README do Hub.
  - RLS mais código, Auth.js com sessão em banco e sem senha, Drizzle com SQL explícito e identidade por transação, Postgres local sem Docker por falta de disco — constitution do Hub (D-004, D-006, D-024, D-025) e spec §4.3.
  - "guarda dados pessoais de clientes" — D-018; testes de isolamento obrigatórios para fechar etapa — constitution do Hub §2.
  - sem "em produção", sem datas, sem número de teste, verificação em duas etapas só como próximo passo — H-01, H-02, spec §4.3.

### sddkit (tarefa 6, 2026-12-04)

- **Medição (spec "To measure", E-004):** clone do repositório público em pasta temporária, commit `e52cca8`, Python 3.12 em ambiente virtual novo, `HOME` e `USERPROFILE` em pasta temporária, Windows. Primeira execução: 846 aprovados, 2 ignorados, 1 falha (`tests/test_tracks.py::test_concurrent_incorporations_never_share_a_number`, "Permission denied" no `.lock`). O teste, repetido sozinho, passou. Segunda execução completa: **847 aprovados, 2 ignorados** (os dois exigem `rich` e `textual`, que o job de painel da integração contínua do projeto instala). O texto traz a contagem da segunda execução, com data e commit, e diz que houve uma falha na primeira.
- **Painel sem caminho local:** `sddkit dashboard --ui web` em projeto de demonstração; varredura do HTML por `Users`, `Windows`, `scratchpad`, nome do dono e `C:\`: 0 ocorrências. A página não é editada, mas a linha `kit: v4.10.x` do bloco Overview é retirada antes da foto (S-02: sem número de versão).
- **Capturas (as 2 abertas e vistas):** `painel.webp` (760 × 1351, 64 KB) e `doctor.webp` (792 × 430, 23 KB), só bloco `VP8 `, sem EXIF. O `doctor.webp` é uma página HTML com o texto real da saída de `sddkit doctor`, sem as linhas de caminho local, de executável e de versão. Projeto de demonstração: "projeto-demo", etapa "001-exemplo". Veredito: aprovadas.
- **Backlog (S-05), conferido na branch `roadmap` (`docs/roadmap/06-ADIADOS.md`) e no clone:** A-08 (painel com servidor ou janela): o `--ui web` é HTML estático; A-09 (relatório entre projetos): não há comando `ws`; A-10 (checagem de tipos): o `ci.yml` só roda `pytest` e `ruff`. O texto cita as três em termos gerais, sem prometer entrega.
- **Conferência:** `conferir-conteudo`, rodada 1 NÃO APTO (versão visível nas duas capturas; alt do doctor; ordem da contagem); corrigidos. Rodada 2: ver abaixo.
- **Fonte das afirmações técnicas (repositório público, clone no commit `e52cca8`):**
  - instalação básica só com a biblioteca padrão — `pyproject.toml`, `dependencies = []` e extras `dashboard-rich` e `dashboard-textual` opcionais.
  - constitution, roadmap, etapas e CHANGELOG do projeto "nunca sobrescritos" — tabela "What it manages, and what it leaves alone" do `README.md` (coluna "Yours (never overwritten)").
  - `doctor` só lê — `sddkit --help` ("audit .sdd/ (read-only)").
  - integração contínua em Linux com Python 3.12 e 3.13, `pytest` e `ruff` — `.github/workflows/ci.yml` (`ubuntu-latest`; matriz `3.12` e `3.13`).
  - Python 3.12 ou superior, MIT, `pipx` ou `uv` e não npm — `pyproject.toml` e `README.md`.
- **Rodada 2 da conferência:** NÃO APTO por "cada achado traz o comando" (a captura mostra um aviso sem `fix:`), por fontes não registradas (acima) e por dois ajustes de alt e de "trecho da saída"; todos corrigidos. Rodada 3: ver abaixo.- **Rodada 3: APTO.** Observações respondidas: "atualização ao vivo" é o gatilho de retomada do A-08 em `06-ADIADOS.md` ("pedido concreto de janela nativa ou atualização ao vivo"); no `doctor.webp` nenhum cabeçalho foi cortado, pois a saída real começa pela linha de versão, seguida de linha em branco e de "ok no mojibake detected".

### App 60+ Conexão Babaçu (tarefa 7, 2026-12-04)

- **Ficha:** `portfolio-prints/ficha.md` na pasta do app (fora do Git, excluída por `.git/info/exclude`); código no commit `30cb709`, versão `1.1.5+4`. Resumida na spec §4.5, Emenda 1. `git status` do app limpo depois da sessão do prompt.
- **Conferência:** `conferir-conteudo`, 2 rodadas. Rodada 1: NÃO APTO (C-01 e C-02: "o retorno serviu para ajustes" sem fonte registrada e só em um idioma com "only"; C-03: "versão atual" do `google_fonts`, a ficha diz só 6.3.0). Corrigidos, com O-01 a O-05. Rodada 2: **APTO**. Observações R-01 (o "nativos" é o termo do dono em A-04) e R-02 (tom) mantidas.
- **Capturas (as 5 abertas e vistas pelo executor e pelo conferente):** `01-capa-consoantes` (672 × 420, 16:10), `02-ouvir-vogais`, `03-ouvir-consoantes`, `04-ligar-imagem-letra`, `05-formar-palavra` (677 × 568); só letras, ícones, frutas e uma árvore, sem pessoa, dado pessoal, barra de endereço, caminho ou versão. WebP só com o bloco `VP8 `, 8,5 a 19 KB (conferido por script). Veredito: aprovadas. O texto diz que são do navegador, de uma cópia com ajustes só para capturar.
- **Afirmação — fonte:**
  - alfabetização de adultos, em especial com 60 anos ou mais; ligado ao edital Centelha II — ficha §a (README e `pubspec.yaml`); "feito para o edital, mas fui eu quem desenvolveu" — A-01. Sem FAPEMA, sem patente.
  - 6 módulos, 4 atividades cada, 11 tipos de exercício — ficha §c.
  - 17/11/2023; 291 dos 298 commits entre 11/2023 e 08/2024 e 7 em 2025 e 2026 — ficha §b e `git log` do app, reconferido pelo executor (298 no total; por mês: 51, 37, 36, 3, 23, 60 e 81 em 2023-11 a 2024-08; 1, 2 e 4 depois). Versão 1.1.5 — ficha §b.
  - Flutter, `flutter_modular`, conteúdo local no código — A-04; imagens carregadas no início — ficha §d (`6c9a338`, 28/08/2024).
  - poucos alunos, foco em usabilidade, sem efetividade pedagógica nem uso por professor — A-03.
  - `flutter test` em 04/12/2026: 10 passaram; 2 de 4 arquivos não compilam (`google_fonts` 6.3.0); na cópia com ajuste, 10 passaram e 4 falharam — ficha §e.
  - sem loja nem uso comprovados — ficha §f e §h (aberta). Melhorias de qualidade do `TODO.md` (testes, erros e logs, camadas, acessibilidade) — ficha §g, A-05 confirmada em 2026-12-04; o item "Estruturar camadas" existe no `TODO.md` (linha 52).
  - designer contratado — G-01.
- **Fora do texto, de propósito:** incentivo do edital (relato sem data), letras invertidas no navegador (não reproduzido), recursos planejados do `TODO.md`, outras duas decisões de commit (sem motivo registrado).
- **Aberto para o dono:** a licença das imagens do app (frutas, árvore, ícones, sons), que o designer contratado ou terceiros podem ter feito (O-07); não bloqueou a conferência.

### Antologias Biló (tarefa 8, 2026-12-04)

- **Ficha:** `portfolio-prints/ficha.md` na pasta do app (fora do Git, excluída por `.git/info/exclude`). Resumida na spec §4.5, Emenda 2. O `git status` do app mostrava mudanças que já existiam antes; nenhuma aparece nas capturas, e a sessão do prompt não commitou nem alterou código (declaração da ficha).
- **Conferência:** `conferir-conteudo`, 3 rodadas. Rodada 1: NÃO APTO (conflito aparente de preços e de regra de cobrança entre as capturas 01, 03, 04 e 06; "mais formatos" no `.docx` sem fonte; a suíte rodou sobre código local não commitado e o texto não dizia). Corrigidos: abertura neutra, frase de que preços, taxas, vagas e prazos são inventados (a ficha §7.7 diz que o valor da captura 03 é do servidor de exemplo), "formatos diferentes", frase sobre o código local, cronologia do segundo fator, "ambiente local de demonstração" e 7ª seção generalizada. Rodada 2: um achado de paridade (alt 02 em inglês sem "por título ou tema"), corrigido e conferido por diff de uma linha; as observações restantes são perguntas ao dono.
- **Capturas (as 6 abertas e vistas pelo executor; 02, 03 e as demais pelo conferente):** `01-home-publica`, `02-catalogo-antologias`, `03-edital-antologia`, `04-painel-autor-visao-geral`, `05-painel-admin-inicio`, `06-painel-admin-antologias`; 1440 × 900, tema claro; antologias, autora ("Maria Autora") e painel com dados de fixture; sem pessoa real, e-mail, telefone, rodapé de contato, barra de endereço ou caminho. Veredito: aprovadas, com a ressalva dos valores diferentes entre telas (texto avisa que são inventados). WebP só com o bloco VP8, 47 a 66 KB (conferido por script).
- **Afirmação — fonte:**
  - o que é, módulos, 86 rotas e 45 migrações em 04/12/2026, primeiro commit em 08/04/2026 — ficha §1 e §2.
  - "contratado para site, sistema e identidade visual" e "único desenvolvedor" — declaração do dono no currículo (spec §4.5) e padrão de G-01; a autoria do desenho da marca não é afirmada (pergunta 1 da ficha).
  - decisões — ADR-001, ADR-002, ADR-006 e ADR-007 (ficha §3).
  - 394 arquivos e 5.804 testes; 5.789 passaram, 15 falharam por tempo; 295 de 295 na reexecução; sem segunda rodada completa; fora: Playwright, banco real, pagamento e e-mail reais, lint e tipos, CI — ficha §4.
  - em produção — ficha §5 e Q-007 (endereço informado pelo dono); sem números de uso — ficha §5 ("não comprovado").
  - 7ª seção — backlog do Biló, ficha §6, B-01, em termos gerais.
- **Fora do texto, de propósito:** coautoria de IA nos commits (§4.2), nomes de terceiros, números de uso.
- **Respondido pelo dono (2026-12-04, `perguntas.md`):** capturas mantidas (valor mostrado não é cobrança no envio); identidade visual e telas feitas por ele, com o Claude Design; único desenvolvedor; endereço no ar (o `web-fetch` leu a home, o catálogo e um edital: HTTP 200, "inscrição gratuita: você só paga se o texto for aprovado" na home); 7ª seção geral aceita.

### Linha do tempo e stack (tarefa 9, 2026-12-04)

- **Declaração do dono sobre o CTO (T-03):** em 2026-12-03 declarou ter mostrado à empresa o texto do cargo; em 2026-12-04 confirmou que a empresa viu o texto proposto na spec §4.7 (entrada 5), em pt e em en, sem alteração. Registro em `perguntas.md`, "Respostas da implementação".
- **Honeypot (T-02):** em 2026-12-04 o dono confirmou que o honeypot da entrada 1 é o HoneypotLabsac da dissertação (UFMA, 2012). A frase atribuída entrou na entrada 1, em pt e en, sem nome de autor nem de orientador.
- **Stack por evidência (§4.8):** `Flutter` entra só com `fiado` por enquanto; a evidência `app60` entra com a tarefa 7, se a ficha do App 60+ confirmar. Nenhum item `dados-ia` (Python fica para `curriculo-e-github`). Todos os itens têm ao menos uma evidência que o estudo de caso cita no `stack` do front matter e que continua visível no modo conservador (os projetos citados não têm `hideWhenConservative`).
- **Divergência da spec para o relatório (§7):** a spec §4.4 dizia que o Fiado foi testado informalmente em 2022–2023; o dono respondeu em 2026-12-04 que o teste foi até meados de 2025. O texto do Fiado diz "de 2022 até meados de 2025", e a frase sobre "produto mais amplo" foi confirmada como do dono.

### `tests/unit/content-real.test.ts` (tarefa 10, 2026-12-04)

- 20 testes verdes. Mutação feita de propósito e revertida (`git checkout`): "K Entre Nós" no Fiado, "sddkit" no Hub, um e-mail e um telefone no Fiado; cada uma derrubou 1 teste.
- **Pendência que as tarefas 7 e 8 precisam fechar:** a constante `PENDING_SLUGS` do teste lista `antologias-bilo` e `app-60-conexao-babacu`, ainda sem ficha. Cada tarefa remove o seu slug ao terminar; com a lista vazia, o teste exige os 5 destaques na ordem de §4.1. A etapa não fecha com `PENDING_SLUGS` não vazia.

