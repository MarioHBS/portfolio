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

