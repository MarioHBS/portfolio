# Backlog

> Imported from discovery. Details remain here until `sdd-specify` consumes a stage.

## abrir-repositorio

**Origin.** escopo-original
**Context.** Parte da antiga etapa `publicacao`, separada por escolha do dono em 2026-12-10. O repositório continua privado até aqui (D-009). Abrir não se desfaz.
**Footprints.** .github/**, README.md, BRIEFING.md, discovery.*, .sdd/**

**Tasks.**

- [ ] Varrer todo o histórico em busca de segredos (.env, google-services.json, local.properties, keystores, chaves) com gitleaks (não está instalado: baixar pede autorização)
- [ ] Tirar dos arquivos **e do histórico** os detalhes internos do K Entre Nós e as menções a projeto de cliente sem autorização (`BRIEFING.md`, `discovery.md`, `discovery.json`, `.sdd/`), que passam do limite da Q-003, ou publicar com histórico limpo
- [ ] Decidir como abrir o repositório (histórico limpo ou repositório novo)
- [ ] Varrer `cv/` (textos, CSS, filtro e script) e os 4 PDFs de `content/cv/` no histórico, e decidir o que fazer com os caminhos antigos da pasta privada que sobram nas specs 007 e 009 e no checklist da 004 (etapa 010-A)
- [ ] GitHub Actions bloqueado na conta (etapa 008, E-016): liberar ou registrar que o `verify` local é a barreira; ao rodar, conferir o `lhci` no `ubuntu-latest`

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
