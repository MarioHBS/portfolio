# Backlog

> Imported from discovery. Details remain here until `sdd-specify` consumes a stage.

## placar-limitacoes

**Origin.** mudanca-do-cliente
**Context.** O README do app Placar Interativo foi publicado em 2026-12-20 com a seção "Limitações conhecidas"; esta etapa corrige as quatro. O código é **de outro repositório** (app Flutter, `MarioHBS/placar_iterativo_app`, em clone separado). A pasta local do dono (`p:\ProjectsFlutter\PUBLICACAO\placar_iterativo_app`, branch `developer`, com trabalho não commitado) **não pode ser tocada**. A `developer` está 40 commits à frente da `main`, não compila e já cobre parte do trabalho: inventariar antes de refazer. Fora do escopo: levar a `developer` inteira para a `main`. A verificação é `flutter analyze`, `flutter test` e a execução no aparelho, não `npm run verify`. Push no repositório do app é ação externa (§8).
**Footprints.** (repositório do app, não este) lib/screens/home_screen.dart, lib/screens/scoreboard_screen.dart, lib/screens/teams_screen.dart, README.md, test/**

**Tasks.**

- [ ] Inventariar a `developer` (só leitura): quais das 4 limitações ela já resolve e o que dá para reaproveitar na `main`
- [ ] Tela inicial: usar `_buildTournamentCard` e `_buildRecentTournamentCard` (definidas e nunca chamadas) para listar torneios e permitir reabrir um
- [ ] Placar em retrato: descontar a SafeArea (estoura 28 px no celular de teste, Android 14)
- [ ] Diálogo de novo time: "Escolher Imagem" estoura a largura em 31 px (usar `Wrap` ou `Expanded`)
- [ ] Imagem do time no placar: hoje `Image.asset` com caminho de arquivo; usar `Image.file`
- [ ] Um teste de widget por correção (na `main`, 47 de 88 testes já falham: decidir se esta etapa os conserta)
- [ ] Atualizar "Limitações conhecidas" do README do app
- [ ] Ação externa: push na `main` do app, com os quatro itens da §8, e conferência do README publicado

## licenca-do-repositorio

**Origin.** mudanca-do-cliente
**Context.** O repositório é público desde a etapa 010 e não tem arquivo de licença. O dono decidiu escolher a licença depois (2026-12-22). Textos, capturas e currículos são conteúdo pessoal e de clientes: a licença do código pode não valer para eles.
**Footprints.** LICENSE, README.md

**Tasks.**

- [ ] O dono escolhe a licença (ou manter sem licença) e o que ela cobre
- [ ] Criar o arquivo e a seção no README

## apagar-portfolio-privado

**Origin.** mudanca-do-cliente
**Context.** O repositório anterior à reescrita ficou privado como `MarioHBS/portfolio-privado`, como reserva. Apagar é irreversível e pede confirmação própria (constituição §8).
**Footprints.** (conta do GitHub, fora do repositório)

**Tasks.**

- [ ] Decidir se e quando apagar
- [ ] Ação externa irreversível: apagar pela interface do GitHub, ou dar ao token o escopo `delete_repo` (outra ação externa)

## apagar-backup-010

**Origin.** mudanca-do-cliente
**Context.** A pasta `_backup-010/`, ao lado do repositório, guarda o espelho anterior à reescrita, a pasta de trabalho antiga e as listas privadas da etapa 010. Nada dela pode entrar em repositório. Só é apagada com autorização do dono.
**Footprints.** (pasta local, fora do repositório)

**Tasks.**

- [ ] O dono decide se e quando apagar, e o que guardar antes (o `commit-map`, por exemplo)

## github-actions-bloqueado

**Origin.** mudanca-do-cliente
**Context.** A conta bloqueia as execuções do GitHub Actions, então `.github/workflows/ci.yml` nunca roda e a barreira de qualidade é o `npm run verify` local.
**Footprints.** .github/workflows/ci.yml, README.md

**Tasks.**

- [ ] Liberar o Actions na conta, ou manter o `verify` local como barreira
- [ ] Se rodar: conferir o `lhci` no `ubuntu-latest` e atualizar o README

## dominio-proprio

**Origin.** mudanca-do-cliente
**Context.** Domínio próprio depois da publicação no subdomínio da Vercel (Q-002): `mariohbs.dev.br` ou `mariohbs.dev`.
**Footprints.** cv/**, content/cv/**, tests/unit/cv.test.ts, README.md

**Tasks.**

- [ ] Registrar o domínio (dono) e ligar na Vercel, mantendo `mariohbs.vercel.app` redirecionando
- [ ] Trocar `SITE_URL`, trocar o endereço nos textos de `cv/`, gerar os 4 PDFs com `npm run cv:build` e repetir a leitura do dono
- [ ] Cadastrar o domínio no Search Console

## vitrine-dinamica

**Origin.** mudanca-do-cliente
**Context.** Melhoria de produto depois do MVP publicado: tornar o visual mais chamativo, de modo que o próprio site demonstre os recursos dinâmicos que o dono consegue entregar em desenvolvimento web. Hoje o briefing pede visual sóbrio, sem animações decorativas; esta etapa é a exceção planejada e exige uma nova decisão de design antes da especificação. Limites mantidos: Lighthouse ≥ 90, WCAG 2.2 AA, prefers-reduced-motion respeitado e nenhum script de terceiros por padrão.
**Footprints.** src/components/**, src/app/**, public/**, tests/**

**Tasks.**

- [ ] Avaliar JSON-LD (dados estruturados de pessoa e projetos)
- [ ] Definir, com protótipo no Claude Design, quais recursos dinâmicos o site vai demonstrar (animações de entrada, interações, demonstrações vivas dos projetos)
- [ ] Registrar a decisão de design (e ADR) que amplia a direção C sem quebrar os critérios de desempenho e acessibilidade
- [ ] Implementar os recursos com alternativa estática para prefers-reduced-motion
- [ ] Medir de novo Lighthouse (≥ 90) e acessibilidade (WCAG AA) com os efeitos ligados

## projeto-vaquinha-familiar

**Origin.** mudanca-do-cliente
**Context.** Novo estudo de caso, levantado em 2026-12-23 entre os outros projetos pessoais do dono. Fundos coletivos familiares ligados a eventos: contribuições, despesas, caixa, projeção, backup e papéis de gerente e membro. Pronto para entrar: 25 etapas fechadas, manual v1.2, roteiro de publicação (etapa 020) e repositório no GitHub (`MarioHBS/vaquinha-familiar`). Limite: são finanças de uma família real, então só entram capturas com dados fictícios e nenhum nome, valor ou e-mail real. Passar pelo `conferir-conteudo` antes do commit. Não há confirmação de que o app esteja no ar: perguntar ao dono antes de linkar uma URL. Pasta local só para leitura (fatos e capturas), sem copiar caminho absoluto para arquivo versionado.
**Footprints.** content/projects/vaquinha-familiar/**, public/projects/vaquinha-familiar/**, messages/**, README.md

**Tasks.**

- [x] Decisão do dono (2026-12-23): o endereço publicado **pode ser linkado**. O repositório continua **privado**, então sem botão "Código" (a menos que o dono diga outra coisa). **O nome "Vaquinha Familiar" é o nome final** (dono, 2026-12-23; o projeto ainda o chama de provisório, não é motivo para esperar). Ainda perguntar: o que mais pode aparecer (modo conservador)?
- [x] Ler o projeto e tirar os fatos (2026-12-23, só leitura). App web React 19 + TypeScript + Vite falando direto com o Firebase (Authentication com Google, Cloud Firestore, Hosting), plano Spark gratuito, **sem backend próprio**: a autorização vive nas Security Rules, testadas contra o emulador. Domínio puro separado (`domain/` não importa Firebase nem React). Dois papéis (gerente e membro; o membro só lê o que é do próprio e-mail, via consolidado). Histórico de alterações com antes/depois, backup em ZIP e restauração por script, anexos por link porque o Storage exigiria o plano pago. Publicado em 2026-10-14 e respondendo 200 em 2026-12-23. Fontes: `docs/arquitetura.md`, `docs/seguranca-e-permissoes.md`, `app/README.md`, manual v1.2
- [x] Capturas: o manual já tem 45 imagens de emulador local com dados **fictícios** (`docs/manual/img/`, geradas por `npm run manual:capture` com data simulada de 15/01/2027). Escolher 3 a 5 (painel, projeção, repasse, membro no celular) e copiar para `public/projects/vaquinha-familiar/`, conferindo cada uma contra nome ou valor reais
- [ ] Escrever `pt-BR.mdx`, `en.mdx` e `eo.mdx` com o mesmo sentido, no molde de `content/projects/fiado/`
- [ ] Conferir com `conferir-conteudo` e atualizar a tabela do README do perfil só depois de publicado (ação externa)

## projetos-em-espera

**Origin.** mudanca-do-cliente
**Context.** Outros projetos pessoais do dono que ainda **não estão prontos**. Cada um entra só quando a condição da linha for cumprida. Estado lido em 2026-12-23. **Como implementar (dono, 2026-12-25):** esta etapa confere a condição de cada projeto. O que já a cumpre e tem conteúdo suficiente entra no portfólio nela mesma. Cada um dos demais ganha uma etapa própria (`projeto-filtro-de-series`, `projeto-reserva-lugar-2`, `projeto-farol-guara`), registrada no backlog, na fila da §5 da constituição e no roadmap, com a condição de entrada escrita. Essa etapa só é promovida quando a condição for cumprida; até lá é pulada, sem travar a fila.
**Footprints.** content/projects/**, public/projects/**, messages/**

**Tasks.**

- [ ] Conferir o estado atual de cada projeto abaixo contra a condição dele (só leitura)
- [ ] `filtro-de-series`: entra quando tiver login e restrição de acesso, fila ranqueada e commits (hoje: etapa 001 em andamento, 1 de 12; sem login; o repositório não tem nenhum commit)
- [ ] `reserva_lugar_2-system` (Reserva Lugar 2): entra quando o mapa ao vivo e a venda por dois vendedores em paralelo, sem mesa duplicada, funcionarem (hoje: só discovery de 2026-12-22 e etapa 001). Ao entrar, ligar à entrada `reserva-lugar` de 2022 como evolução
- [ ] `farol-guara_app` (Farol Guará): entra quando monitorar 2 sistemas reais e abrir incidente após 3 falhas seguidas (hoje: só discovery e `iniciar-aqui.md`, sem código). Atenção: monitora sistemas de clientes, então nada de nome de cliente sem autorização
- [ ] Fora, por decisão desta levantada: `painel de estudos` (pessoal) e `escolha-de-filmes` (só a especificação, sem código). Reavaliar só se o dono pedir
- [ ] Adicionar os projetos que cumprem a condição (pt-BR, en e eo, no molde de `content/projects/fiado/`) e rodar `conferir-conteudo`
- [ ] Registrar uma etapa para cada projeto que não cumpre a condição (backlog, §5 e roadmap)

## recomendacoes-ia-curriculo

**Origin.** mudanca-do-cliente
**Context.** **É a próxima etapa depois da 010** (2026-12-25): as decisões dela mudam o que as etapas seguintes escrevem. Em 2026-12-23 o dono rodou o currículo/portfólio numa IA especializada em currículos (Parakeet AI, ferramenta de terceiros) e guardou três capturas de tela das alterações sugeridas. **Não analisar antes do fecho da etapa 010 (abrir-repositorio):** o dono pediu só registrar e agendar. As capturas ficam **fora deste repositório**, que vai ser aberto na 010, na pasta irmã `gerenciamento-curriculo/recomendacoes-ia/` (3 arquivos `parakeet-*.png`, ainda sem commit lá). Os textos abaixo são só a transcrição do que aparece nas imagens, sem avaliação. As duas telas de "métricas" vêm de execuções diferentes (1/4 com 4 sugestões; 0/3 com 3 sugestões); a pontuação é a da própria ferramenta.
**Footprints.** content/projects/**, content/cv/**, cv/**, messages/**

**Sugestões registradas (transcrição).**

1. **"Adicionar métricas e resultados nos projetos e experiências"** (categoria "Impacto mensurável", +6 pts). Motivo dado: as descrições listam tarefas (ou "focam no que foi construído") sem métricas quantitativas de impacto, desempenho ou uso, volume de dados ou impacto gerado. Pede dois campos: (a) métricas de uso ou escala do Hub de Gestão de Projetos ou das Antologias Biló (exemplo da ferramenta: "+500 autores cadastrados, 100% de cobertura nos testes de RLS"); (b) impacto ou uso do app Fiado ou da ferramenta de Rebalanceamento (exemplo da ferramenta: "50+ transações diárias registradas"). Os exemplos são da ferramenta, **não** são fatos do dono.
2. **"Condensar ou priorizar a seção de projetos"** (categoria "Legibilidade", +2 pts). Motivo dado: há 9 projetos listados, incluindo projetos pessoais menores (como o Pac-Man Party), o que estende a leitura sem adicionar valor técnico proporcional.
3. As outras sugestões (1/4 e 0/3 mostram 4 e 3 no total) **não aparecem nas capturas**: pedir ao dono para reabrir a ferramenta e capturar as restantes.

**Tasks.**

- [ ] Depois do fecho da 010: ler as três capturas e conferir cada sugestão contra o `BRIEFING.md` e a constituição (modo conservador: nenhum número que o dono não possa provar; limite do K Entre Nós e sigilo de clientes valem)
- [ ] Para a sugestão de métricas: perguntar ao dono quais números reais existem (Hub, Antologias Biló, Fiado, Rebalanceamento) e se cada um pode ser público. Nada de usar os exemplos da ferramenta
- [ ] Para a sugestão de condensar projetos: decidir com o dono se algum projeto sai da lista ou perde destaque (hoje 11 pastas em `content/projects/`, com Pac-Man Party entre elas); respeitar os "destaques" já definidos
- [ ] Capturar as sugestões que faltam e decidir quais viram etapa (e rodar `conferir-conteudo` em qualquer texto alterado, nos três idiomas)

## linkedin-perfil

**Origin.** mudanca-do-cliente
**Context.** Pedido do dono em 2026-12-25: analisar e corrigir o perfil do LinkedIn para deixá-lo mais atrativo. Vem logo depois de `recomendacoes-ia-curriculo`, para usar as mesmas métricas e destaques. Se houver vaga ou seleção com prazo curto, o dono pode antecipá-la. Visto em 2026-12-25: o título diz "Engenheiro de software | Self-Employed", a capa diz "Desenvolvedor Mobile" e o portfólio se dirige a vagas de desenvolvedor júnior. Modo conservador, sigilo de clientes e o limite do K Entre Nós valem. Alterar o perfil é ação externa (§8): o dono cola os textos, ou aprova item por item.
**Footprints.** (perfil do LinkedIn, fora do repositório)

**Tasks.**

- [ ] Analisar título, capa, "Sobre", experiências, competências e destaques, comparando com o currículo e o portfólio (só leitura)
- [ ] Definir com o dono o posicionamento único para título, capa e "Sobre"
- [ ] Escrever os textos em pt-BR e inglês e conferir os fatos com o dono
- [ ] Ação externa: aplicar no perfil (o dono cola, ou aprova cada alteração) e conferir o resultado

## melhorias-pagina-principal

**Origin.** mudanca-do-cliente
**Context.** Pedido do dono em 2026-12-25: falta uma foto na página principal e o acesso aos detalhes dos projetos não aparece. Os 5 destaques já têm página, mas só o título é link, sem cor nem sublinhado; os outros 6 projetos não têm página. A foto é a do perfil do LinkedIn, aprovada pelo dono, e fica fora do currículo em PDF. A rota hoje só gera páginas para `featured: true`: separar "tem página" de "é destaque", sem mudar os destaques do Início. Sigilo de clientes e modo conservador valem.
**Footprints.** src/app/[locale]/**, src/components/ProjectCard/**, src/components/ProjectRow/**, content/projects/**, public/**, messages/**, tests/**

**Tasks.**

- [ ] Antes de publicar a foto, decidir com o dono o recorte: o fundo mostra o logotipo e parte do nome K Entre Nós, e há o braço de outra pessoa na borda direita
- [ ] Copiar a foto do LinkedIn de `gerenciamento-curriculo/fotos/perfil-linkedin.jpg` (pasta irmã) para `public/`; ela fica pública no repositório
- [ ] Colocar a foto no topo da página principal, ao lado do nome, nos três idiomas
- [ ] Botão visível "Ver detalhes" nos cartões dos 5 destaques
- [ ] Antes de escrever as páginas novas, aplicar a decisão sobre condensar projetos (backlog.md#recomendacoes-ia-curriculo)
- [ ] Levantar quais fotos existem dos 6 projetos sem página; o dono fornece o que faltar
- [ ] Página de detalhes, com fotos e explicações, para honeypot-labsac, iesm-controle-frequencia, pacman-party, placar-interativo, rebalanceamento-inteligente e reserva-lugar, com acesso pela tabela
- [ ] Conferir com `conferir-conteudo`

## pagina-publico-geral

**Origin.** mudanca-do-cliente
**Context.** Pedido do dono em 2026-12-25: a página principal é técnica demais para o público leigo. Página pública à parte, em linguagem simples e visual, nos três idiomas, com caminho para a parte técnica. De início **sem link na página principal** (o link será avaliado depois). Usa a mesma foto de `melhorias-pagina-principal`.
**Footprints.** src/app/[locale]/**, content/site/**, messages/**, public/**, tests/**

**Tasks.**

- [ ] Definir na especificação o endereço da página e se ela aparece nos buscadores (sitemap ou `noindex`)
- [ ] Topo com foto, nome e uma frase simples
- [ ] "O que eu construo" com ícones
- [ ] Três projetos em "problema, o que fiz, para quem", com imagem grande
- [ ] Trajetória em linha do tempo desenhada
- [ ] Botões "Falar comigo" e "Ver a parte técnica"
- [ ] Conferir com `conferir-conteudo`
