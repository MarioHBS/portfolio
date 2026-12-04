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
