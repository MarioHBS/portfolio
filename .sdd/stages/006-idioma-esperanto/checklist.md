# Checklist — Stage 006: idioma-esperanto

- **Evals:** E-001, E-002, E-003, E-004, E-005, E-006, E-007, E-008, E-009, E-010, E-011, E-012, E-013, E-014, E-015, E-016, E-017, E-018, E-019, E-020

> Preenchido durante a implementação: um cenário por seção, com a ação, o esperado, o obtido e o veredito.

---

## Scenario 1 — letras do Esperanto nas fontes (tarefa 2, E-019)

- **Executed:** 2026-12-07, Node 24.22.3, sobre o `out/` do `npm run verify` de base (verde, 108 testes e2e)
- **Call / action:** método da spec §4.2 (texto com ĉĝĥĵŝŭ em NFC num `h1` e num `p` de `/pt/`, `document.fonts.ready`, `FontFace` carregadas). A cobertura de cada caractere foi lida por `CSS.getPlatformFontsForNode` (CDP do Chromium), que informa a fonte usada para desenhar o glifo, no lugar de `FontFace.load` ou `canvas`. Controle: o caractere `中`, que nenhuma das duas fontes tem
- **Expected:** glifos de Inter e Space Grotesk autohospedadas, sem requisição a outra origem; sem fallback
- **Obtained:** os 12 caracteres saíram de Inter no `p` e de Space Grotesk no `h1` (`isCustomFont=true`); o controle caiu em Microsoft YaHei (`isCustomFont=false`), o que prova que o método detecta fallback. Dois `woff2` do `latin-ext` foram pedidos só depois de o texto entrar (`92b6de9cb55945e2` e `ba63f6a0e436df8e`, em `/_next/static/media/`). Requisições a outra origem: nenhuma
- **Verdict:** passou. `subsets` continua `["latin"]`; o layout não muda

## Scenario 2 — Playwright e Intl no Chromium (tarefa 4, E-019)

- **Executed:** [pendente]
- **Call / action:** `locale: "eo"` do Playwright e `Intl.PluralRules("eo")` no Chromium do projeto
- **Expected:** `navigator.languages` com `eo`; plural correto em `/eo/projetos/`
- **Obtained:** [pendente]
- **Verdict:** [pendente]

## Scenario 3 — revisão do dono (E-012, E-016)

- **Glossário (spec §4.3):** aprovado pelo dono sem mudanças em 2026-12-07 ("Ok")
- **Rodada A:** [pendente]
- **Rodada B:** [pendente]

> A contagem de palavras dos `.mdx` já foi medida na especificação (spec §6, tabela "To measure"). Ainda vão para cá: as mutações do E-007 e do E-018, as rodadas A e B do dono (E-012, E-016), o `grep` do E-014 e o `git status` do E-017.
