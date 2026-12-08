# TODO — Stage 007: curriculo-e-github

> Mirrors `spec.md`. Check items off as you go.

## Prerequisites

- [x] Spec is `Status: locked` (rodadas do `sdd-audit` em `audit.md`)
- [x] Branch `etapa-007-curriculo-e-github` (já criada a partir de `develop`); commits locais só com autorização do dono — autorizados em 2026-12-07, sem push
- [x] `npm run verify` verde antes de mudar código (de `P:\`, Node 24 via fnm) — 2026-12-07, Node 24.22.3: 340 de unidade, 57 de build, 136 e2e
- [x] Dono: autorizar a ação externa da spec §4.6 (gravar na pasta privada do currículo) — autorizado em 2026-12-07 ("ok")
- [x] Dono: informar o ano do Pac-Man Party, ou ele fica fora da tabela (antes da tarefa 3) — 2026-12-07: 2025, feito para o aniversário do dono

## Tasks

- [x] 1. Anotar aqui a data e o tamanho dos originais; escrever `Curriculo_site_PT.md` e `Resume_site_EN.md` (spec §4.1) e gerar os 4 PDFs com o comando do §4.1; conferir fora do repositório que não sobrou detalhe do K Entre Nós, nem o projeto de cliente sem autorização, nem a integração ligada a esse projeto — *verified by:* os 4 PDFs existem em `dist/`; arquivos criados e datas dos originais (iguais) anotados aqui
  - Originais antes (2026-12-07): `Curriculo_Mario_Henrique_PT.md` 7887 B, 2026-11-24 18:07:40; `Resume_Mario_Henrique_EN.md` 5696 B, 2026-11-24 17:31:13; `resume.css` 937 B, 2026-11-23 23:07:39; os 25 arquivos da pasta anotados fora do repositório.
  - Criados: `Curriculo_site_PT.md`, `Resume_site_EN.md` e, em `dist/`, os 4 PDFs e 4 DOCX. Gerações: 21:46:11 a 21:46:19 e 21:46:48 a 21:46:52 (a segunda tirou a página quase vazia do inglês). Originais alterados depois de cada uma: 0.
- [x] 2. **Rodada A do dono:** ler os 4 PDFs; aplicar correções e gerar de novo, anotando aqui cada geração e a data nova dos 4 PDFs — *verified by:* aprovação no `checklist.md`; datas dos originais iguais
- [x] 3. Linhas da tabela (6) em três idiomas e `Python` na stack de Sobre (spec §4.4), com o ajuste de `content-real.test.ts` e `eo-projects.test.ts` — *verified by:* `npm test` verde; `conferir-conteudo` APTO
- [x] 4. `unpdf`, `content/cv/` com os 4 PDFs aprovados, `cv.test.ts`, `checkContent` e fixture (spec §4.2 e §4.3); ajustar `conferir-conteudo.md` e rodá-lo sobre os PDFs — *verified by:* teste verde; as mutações derrubam o teste (o currículo antigo numa pasta temporária lida por `CV_DIR`, nunca dentro de `content/`; um arquivo faltando numa árvore temporária); `conferir-conteudo` APTO
- [x] 5. `src/content/cv.ts`, rota `src/app/cv/[file]`, botão no Início e mensagem nos três idiomas — *verified by:* `npm run build` gera `out/cv/` com os 2 arquivos
- [x] 6. Ajustar os testes listados na spec §4.5 e escrever os de build e e2e, nos dois modos — *verified by:* `npm run verify` verde
- [x] 7. Documentação (`docs/modelo-de-conteudo.md`: `content/cv/`, como atualizar o currículo), Amendment no ADR-002 e no ADR-007 (modo conservador também no currículo) e linha no backlog de `publicacao` (regenerar os PDFs com o endereço do site) — *verified by:* `npm run lint:md` verde e leitura
- [x] 8. **Rodada B do dono:** tabela nos três idiomas e botão; aplicar correções — *verified by:* aprovação no `checklist.md`

## Final check (before closing)

- [x] All evaluations in `evals.md` resolved, with evidence
- [x] Ground truth confirmed (`out/cv/` e as linhas da tabela no build)
- [x] Nothing delivered by earlier stages was broken (`npm run verify` verde)
- [x] Nenhuma ação externa além da §4.6
