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

- **Executed:** 2026-12-07, Node 24.22.3
- **Call / action:** `locale: "eo"` do Playwright e `Intl.PluralRules("eo")` no Chromium do projeto
- **Expected:** `navigator.languages` com `eo`; plural correto em `/eo/projetos/`
- **Obtained:** `navigator.languages = ["eo"]`; `supportedLocalesOf` e locale resolvido = `eo`; 1 = `one`; 0, 2, 5 e 21 = `other`. O plural na página `/eo/projetos/` fica para o e2e (tarefa 13)
- **Verdict:** passou; não é preciso `addInitScript` para fixar `navigator.languages`

## Scenario 3 — revisão do dono (E-012, E-016)

- **Glossário (spec §4.3):** aprovado pelo dono sem mudanças em 2026-12-07 ("Ok")
- **Rodada A:** aprovada pelo dono em 2026-12-07 ("ok"), sem mudanças. Arquivos: `messages/eo.json` e `content/site/eo.json`. Escolhas mantidas: juniora, distance, mielkaptilo (honeypot), Vendejo, Mobile e Web em inglês
- **K Entre Nós (E-012):** na mesma resposta, o dono confirmou que a entrada em `eo` diz o mesmo que o texto mostrado à empresa
- **Commits:** na mesma resposta, o dono autorizou commits locais até o fim da etapa, sem push
- **Rodada B:** [pendente]

## Scenario 4 — testes novos e o mapa do que quebrou (tarefas 3 e 4)

- **Executed:** 2026-12-07
- **Mutações:** em `messages/eo.json`, cópia do en derrubou só `eo-untranslated`; `Cxefa` derrubou só "sem sistema x"; `Ĉ` decomposto derrubou só "em Unicode NFC". Revertidas: 8 de 8 verdes
- **Exceção além de termo técnico e placeholder:** "Tipo" é a mesma palavra em português e em Esperanto (duas chaves)
- **Depois de `eo` entrar em `routing.locales`:** `npm run typecheck` verde; `npm test` com 93 falhas e 225 aprovados, só em `content-check.test.ts` (88, a fixture não tem `eo`) e `content-real.test.ts` (5, faltam os `eo.mdx`), como previsto na spec §4.5

## Scenario 5 — fixture, testes e conferente (tarefas 7 e 8)

- **Executed:** 2026-12-07
- **Mutações do E-007:** viraram casos permanentes de `content-check.test.ts`, sobre a fixture, para `en` e `eo`: arquivo ausente, campo invariante diferente (`areas`) e estrutura do `eo.json` diferente; todos acusados
- **E-018 em `messages/eo.json`:** `asistanto` derrubou a guarda de termos de IA; revertido
- **Conferente:** `conferir-conteudo.md` compara os três idiomas. A definição carregada nesta sessão é anterior à mudança, então cada chamada repete a instrução no pedido

> A contagem de palavras dos `.mdx` já foi medida na especificação (spec §6, tabela "To measure"). Ainda vão para cá: as mutações do E-007 e do E-018, as rodadas A e B do dono (E-012, E-016), o `grep` do E-014 e o `git status` do E-017.
