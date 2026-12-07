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
- **Rodada B:** aprovada pelo dono em 2026-12-07, com uma mudança ("use `servilo de protokoloj`, e resto permanece"). Arquivos: os 5 `content/projects/*/eo.mdx`. A mudança é em `content/site/eo.json` (servidor de logs, na linha do tempo). Mantidos: nome "Centro de Projektadministrado", "Antologias Biló" e "commit-oj"
- **Depois da correção:** testes rodados de novo (Scenario 8). O conferente não foi chamado outra vez: a frase usada é a que ele mesmo sugeriu no relatório 3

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

## Scenario 6 — estudos de caso e conferente (tarefas 9 a 12 e 15, E-008)

- **Executed:** 2026-12-07
- **Relatório 1 (Biló):** `APTO`, comparado com pt-BR e en; 592 palavras de 600 (contagem manual do conferente); 4 observações aplicadas
- **Relatório 2 (Fiado, Hub, sddkit e App 60+):** `NÃO APTO` por 1 item (o `alt` do formulário do Fiado não citava os rótulos da tela); App 60+, Hub e sddkit sem item a corrigir. Corrigido o item e 3 observações (e-mail no Hub, "para agentes de IA" no sddkit, "commit-oj" no Fiado). Fica para o dono: o nome do Hub em `eo`
- **Relatório 3 (final):** `APTO` para todo o `eo`: `messages/eo.json` e `content/site/eo.json` por inteiro, e os trechos alterados dos estudos de caso, com as 3 capturas dos `alt` alterados reabertas; K Entre Nós só na entrada da linha do tempo. Fica para o dono: "protokola servilo" (servidor de logs)
- **Divergência da spec §4.4:** 3 chamadas ao conferente em vez de uma por projeto (os 4 últimos projetos foram juntos), para gastar menos; cada arquivo foi conferido antes do commit
- **Diagrama do Hub a 360 px:** conferido por captura nos temas claro e escuro; nenhum rótulo cortado (também há e2e)
- **E-018 em `eo.mdx` não-sddkit:** `asistanto` no Fiado derrubou a guarda de termos de IA; revertido

## Scenario 7 — testes e documentação (tarefas 13 e 14, E-014)

- **Executed:** 2026-12-07
- **`grep` do E-014:** só acha `tests/e2e/helpers/real-content.ts` (`"pt-BR" | "en" | "eo"`, que já inclui `eo`). A troca de pt para en em `pages.spec.ts` é de um idioma específico e tem comentário
- **Documentação:** `docs/modelo-de-conteudo.md`, `README.md` e `conferir-conteudo.md` com três idiomas; as linhas sobre `eo` em `curriculo-e-github` e `seo-a11y-desempenho` já estavam no backlog desde a especificação

## Scenario 8 — fechamento (E-001, E-017 e mapa de evidências)

- **Executed:** 2026-12-07
- **E-001:** `npm run verify` sobre o conteúdo final, Node 24.22.3, de `P:\`, código 0: 340 testes de unidade, 57 de build, 136 e2e, `lint:md` sem problema

| Eval | Evidência |
| --- | --- |
| E-002, E-005 | `tests/build/output.test.ts` e `projects.test.ts`; e2e do 404 em `i18n.spec.ts` |
| E-003, E-004 | `i18n.spec.ts`, `layout.spec.ts` e `detect.test.ts` |
| E-006, E-009 | `messages-parity.test.ts`, `eo-untranslated.test.ts` e `eo-orthography.test.ts` (Scenario 4) |
| E-007, E-018 | `content-check.test.ts`, `content-real.test.ts` (Scenarios 5 e 6) |
| E-008 | Scenario 6 |
| E-010, E-019 | Scenarios 1 e 2; e2e das fontes em `i18n.spec.ts` |
| E-011 | `tests/build/pages.test.ts` e `projects.test.ts`; `fixture-conservative.spec.ts` |
| E-012, E-016 | Scenario 3; teste do K Entre Nós em `content-real.test.ts`, que percorre os três idiomas |
| E-013 | `layout.spec.ts`, `pages.spec.ts` e `projects.spec.ts` a 360 px |
| E-014, E-015 | Scenario 7 |
| E-020 | `theme.spec.ts` (registro no `evals.md`) |

- **E-017:** `git branch -vv` na mesclagem: `etapa-006-idioma-esperanto` (`71dae0a`) mesclada em `develop` local, que estava em `3992a73`, igual a `origin/develop`; este registro entra no próprio commit de mesclagem. `main` segue em `358731e`, sem commit desta etapa. Nenhum `git push`, deploy, mudança na Vercel, DNS ou visibilidade de repositório; nenhum host novo em fontes ou scripts (e2e confere requisição a outra origem)

> A contagem de palavras dos `.mdx` já foi medida na especificação (spec §6, tabela "To measure"). Ainda vão para cá: as mutações do E-007 e do E-018, as rodadas A e B do dono (E-012, E-016), o `grep` do E-014 e o `git status` do E-017.
