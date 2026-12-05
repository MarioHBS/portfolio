# TODO — Stage 005: conteudo-destaques

> Mirrors `spec.md`. Check items off as you go.

## Prerequisites

- [x] Perguntas de `perguntas.md` respondidas e incorporadas à spec (27 de 27, em 2026-12-03; H-04 e B-01 viram o texto fixo da 7ª seção, §4.2)
- [x] Spec is `Status: locked` (2026-12-03, rodada 3 do `sdd-audit`)
- [x] 002, 003 e 004 com `report.md` no disco e `npm run verify` verde antes de começar (2026-12-04: 84 e2e e demais testes verdes; o shell estava em Node v25.2.0, não 24 — registrar no relatório)
- [x] Dono: rodar `prompt-bilo.md` em uma sessão do Antologias Biló (2026-12-04: ficha e 6 capturas em `portfolio-prints/`)
- [x] Dono: rodar `prompt-app60.md` em uma sessão do App 60+ (2026-12-04: ficha e 5 capturas em `portfolio-prints/`)

## Tasks

- [x] 1. (2026-12-04, commit `f2079aa`; dono autorizou) Criar a branch `etapa-005-conteudo-destaques` a partir de `develop`, registrar no `checklist.md` o `git status` inicial dos repositórios de origem (Hub, Fiado, sddkit, App 60+ e Biló; E-018) e, com autorização do dono, commitar as mudanças de SDD e documentação já pendentes — *verified by:* `git status` limpo na branch
- [x] 2. (2026-12-04: verify verde, 87 e2e; a captura da fixture `exemplo-ia` virou retrato 720 × 1605) Capa e galeria em retrato (§4.6) — *verified by:* `npm test` e e2e da fixture verdes
- [x] 3. (2026-12-04: `build:variants` gera `out-fixture`, `out-fixture-conservative` e `out-conservative`; lint e tsc verdes) Variante `real-conservative` (§4.9), com `SITE_CONTENT_DIR` fixado por variante e `out-conservative` no `exclude` do `tsconfig.json` — *verified by:* `npm run build:variants` gera as três saídas
- [x] 4. (2026-12-04: `npm test` 283 verdes, `conferir-conteudo` APTO na 2ª rodada) Fiado: copiar as 5 capturas e escrever `pt-BR.mdx` e `en.mdx` — *verified by:* `npm test` verde, `conferir-conteudo` APTO
- [x] 5. (2026-12-04: `npm test` verde, `conferir-conteudo` APTO na 2ª rodada, diagrama conferido a 360 px nos dois temas) Hub: copiar as 5 capturas, desenhar o diagrama e escrever os dois textos — *verified by:* idem, diagrama conferido a 360 px nos dois temas
- [x] 6. (2026-12-04: 847 testes na 2ª execução, commit e52cca8; `conferir-conteudo` APTO na 3ª rodada) sddkit: medir os testes no clone, gerar as 2 capturas e escrever os textos — *verified by:* contagem registrada no `checklist.md`, `conferir-conteudo` APTO
- [x] 7. (2026-12-04) App 60+: resumir a ficha na spec (emenda), copiar as capturas e escrever os textos; antes da 7ª seção, o dono confirma que o `TODO.md` é o backlog (A-05), senão vale o texto fixo de §4.2 — *verified by:* `conferir-conteudo` APTO
- [x] 8. (2026-12-04) Biló: resumir a ficha na spec (emenda), copiar as capturas e escrever os textos — *verified by:* `conferir-conteudo` APTO
- [x] 9. (2026-12-04: `npm test` verde, `conferir-conteudo` APTO; T-02 e T-03 registrados no checklist e em perguntas.md; Flutter só com `fiado` até a tarefa 7) Linha do tempo e stack por evidência (§4.7, §4.8), com a entrada 5 (o dono declarou em 2026-12-03, T-03, que a empresa viu o texto; registrar no `checklist.md` a declaração, a versão mostrada e se o inglês também foi visto) e a frase atribuída do honeypot na entrada 1 (T-02), que fica de fora sem a confirmação do dono de que o honeypot é o HoneypotLabsac da dissertação — *verified by:* `npm test` verde, `conferir-conteudo` APTO
- [x] 10. (2026-12-04: 20 testes verdes; 4 mutações derrubaram o teste e foram revertidas; `PENDING_SLUGS` lista os 2 projetos sem ficha) `tests/unit/content-real.test.ts`, com a contagem de 250 a 600 palavras por idioma e a varredura do K Entre Nós em `content/`, `messages/` e `public/` — *verified by:* verde; falha quando se introduz de propósito uma menção proibida (reverter depois)
- [x] 11. (2026-12-04: `npm run verify` verde — 303 unitários, 47 de build, 104 e2e; os testes derivam os destaques existentes de `content/projects/`, e `content-real.test.ts` exige os 5) Reescrever os testes de build e e2e do conteúdo real (§4.9) — *verified by:* `npm run verify` verde
- [x] 12. (2026-12-04: `lint:md` verde; capa, galeria e variantes documentadas) Atualizar `docs/modelo-de-conteudo.md` (capa, galeria, variantes) e `README.md` — *verified by:* `npm run lint:md` verde
- [x] 13. (2026-12-04; veredito da reconferência delta no `checklist.md`) Conferência final com `conferir-conteudo` sobre todo o conteúdo e registro das evidências no `checklist.md`: tabela afirmação–fonte (E-004), lista de capturas com veredito (E-007), `git status` dos repositórios de origem antes e depois (E-018), declaração do dono sobre o texto do CTO e a confirmação do honeypot (T-02, T-03) — *verified by:* veredito e checklist da seção 10 no `checklist.md`
- [x] 14. (2026-12-04; dono declarou "aprovado"; registro nos cenários 3 e 4 do `checklist.md`) Revisão visual (2 temas, 360 e 1280 px) e aprovação do dono — *verified by:* registro no `checklist.md`

## Final check (before closing)

- [x] All evaluations in `evals.md` resolved, with evidence (E-002 a E-018 `[x]`, evidência nos cenários 1 a 5 do `checklist.md`; E-001 `[!]`, Node 25 em vez de 24)
- [x] Ground truth confirmed (claimed artifacts actually exist) (2026-12-04: `npm run verify` refeito, código 0, 108 e2e; 5 pares de MDX e 23 capturas em disco)
- [x] Nothing delivered by earlier stages was broken (os testes das etapas 001 a 004 estão no mesmo `verify` verde)
