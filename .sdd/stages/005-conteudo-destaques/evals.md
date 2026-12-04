# Evals — Stage 005: conteudo-destaques

## Acceptance evaluations

- [!] E-001 — `npm run verify` verde em Node 24 — type: test — phase: close — evidence: saída do comando (2026-12-04: verde, mas no Node v25.2.0 e não no 24; divergência no `report.md` §7)
- [x] E-002 — os 5 slugs da spec §4.1 existem nos dois idiomas, com `order`, `type`, `areas`, `period`, `links` e `hideWhenConservative` conforme a tabela — type: test — phase: build — evidence: `content-real.test.ts`
- [x] E-003 — cada estudo de caso tem 7 seções, de 250 a 600 palavras por idioma, ao menos uma captura e uma decisão técnica com motivo — type: test e inspection — phase: close — evidence: testes e leitura das 10 páginas
- [x] E-004 — nenhuma afirmação sem fonte: cada número, data e status dos textos está ligado a uma ficha ou resposta do dono — type: inspection — phase: close — evidence: tabela afirmação–fonte no `checklist.md`
- [x] E-005 — pt-BR e en com o mesmo sentido, inclusive `alt`, diagrama e linha do tempo — type: inspection — phase: close — evidence: relatório do `conferir-conteudo`
- [x] E-006 — o Hub tem o diagrama de RLS com `title` e `caption` nos dois idiomas, legível a 360 px nos dois temas — type: test e inspection — phase: close — evidence: teste de build e capturas de revisão
- [x] E-007 — nenhuma captura tem dado pessoal, segredo, caminho local ou dado real; todas conferidas uma a uma antes do commit — type: inspection — phase: close — evidence: lista de capturas com veredito
- [x] E-008 — imagens de `public/projects/` sem EXIF, XMP ou texto embutido e com até 300 KB — type: test — phase: build — evidence: `content-real.test.ts`
- [x] E-009 — o Início mostra Biló, App 60+ e Fiado, nesta ordem — type: test — phase: build — evidence: teste de build
- [x] E-010 — modo conservador sobre o conteúdo real: 4 páginas de projeto, Início com Biló, App 60+ e Fiado, sem `sddkit`, `Protocolo-SDD` nem frase sobre IA em `.html`, `.txt` e `.js` — type: test — phase: build — evidence: teste de build sobre `out-conservative/`
- [x] E-011 — Sobre mostra a linha do tempo em ordem crescente e a stack, cada item com evidência que o cita, nos dois modos — type: test e inspection — phase: close — evidence: testes e leitura
- [x] E-012 — o K Entre Nós aparece, no máximo, na entrada 5 da linha do tempo, e ela existe porque o dono declarou em 2026-12-03 que a empresa viu o texto, e a frase do honeypot (T-02) só entra com a confirmação do dono; o teste varre `content/`, `messages/` e `public/` — type: test e inspection — phase: close — evidence: teste e declaração registrada no `checklist.md`
- [x] E-013 — links de demonstração e de código corretos, em nova aba com `rel="noopener noreferrer"`; projetos privados sem link — type: test — phase: build — evidence: testes de build
- [x] E-014 — capa com proporção limitada e galeria em retrato em grade, sem afetar galeria em paisagem — type: test — phase: build — evidence: e2e
- [x] E-015 — a 360 px, sem rolagem horizontal no Início, na lista, em Sobre e nas 5 páginas, nos dois idiomas — type: test — phase: build — evidence: e2e
- [x] E-016 — `conferir-conteudo` rodado antes de cada commit de conteúdo e no fim, com veredito `APTO` e a checklist da seção 10 sem pendência que seja desta etapa — type: inspection — phase: close — evidence: vereditos no `checklist.md`
- [x] E-017 — o dono aprovou os 5 estudos de caso e a página Sobre nos dois idiomas — type: inspection — phase: close — evidence: declaração registrada
- [x] E-018 — nenhum repositório de origem foi alterado e nenhuma ação externa foi feita; a única exceção é a pasta `portfolio-prints/` que as sessões dos prompts criam fora do Git, em `.git/info/exclude` — type: inspection — phase: close — evidence: `git status` dos repositórios de origem registrado na tarefa 1 e de novo na 13
