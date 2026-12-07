# TODO — Stage 006: idioma-esperanto

> Mirrors `spec.md`. Check items off as you go.

## Prerequisites

- [x] Spec is `Status: locked` (rodadas do `sdd-audit` em `audit.md`)
- [x] Branch `etapa-006-idioma-esperanto` (já criada a partir de `develop`) com as mudanças de SDD desta especificação commitadas pelo dono ou com a autorização dele (ADR-008, constitution, CHANGELOG, spec, todo, evals, ADR-002) — autorizado pelo dono em 2026-12-07
- [x] 001 a 005 com `report.md` no disco e `npm run verify` verde na branch antes de mudar código (rodar de `P:\`, Node 24 via fnm, que tem a v24.22.1; registrar o Node usado) — 2026-12-07, Node 24.22.3, 108 testes e2e verdes
- [x] Dono: aprovar ou corrigir o glossário da spec §4.3, antes de qualquer tradução — aprovado sem mudanças em 2026-12-07

## Tasks

- [x] 1. (2026-12-05, feito ao travar a spec) Remover a seção `idioma-esperanto` do `.sdd/backlog.md` (a spec a incorporou) — *verified by:* a seção não existe mais
- [x] 2. Medições da spec §4.2 e §6 (letras do Esperanto nas fontes, com o método descrito) — *verified by:* resultado no Scenario 1 do `checklist.md` e na tabela da spec §6; decisão sobre `subsets` registrada (E-019)
- [x] 3. `messages/eo.json` (rascunho a partir do pt-BR, conferido com o en), com `eo-untranslated.test.ts`, `eo-orthography.test.ts` (inclui NFC) e a paridade de três catálogos — *verified by:* `npx vitest run tests/unit/messages-parity.test.ts tests/unit/eo-*.test.ts` verde; os dois testes novos falham de propósito com uma cópia sem tradução, com `cx` e com um `ĉ` decomposto (reverter depois)
- [x] 4. Núcleo i18n (spec §4.1): `routing.ts`, `languages.ts`, raiz, 404 (agora com `messages/eo.json` existente); depois `npm test` e `npm run typecheck` para listar o que quebra; conferir `locale: "eo"` do Playwright e `Intl.PluralRules("eo")` no Chromium (spec §6) — *verified by:* `tsc` verde; lista de testes quebrados e resultado das duas medições no `checklist.md`
- [x] 5. `content/site/eo.json`, com a entrada do K Entre Nós como tradução fiel do texto aprovado — *verified by:* `npx vitest run tests/unit/eo-*.test.ts` verde; as 3 mutações de estrutura e invariantes do E-007 sobre a fixture (tarefa 7) ficam para lá
- [x] 6. **Rodada A do dono:** entregar `messages/eo.json`, `content/site/eo.json` e a lista curta de escolhas duvidosas; incluir a confirmação do dono sobre a entrada do K Entre Nós em `eo`; aplicar as correções — *verified by:* aprovação do dono registrada no `checklist.md` (E-016 parte A, E-012)
- [x] 7. Fixture e testes de unidade (spec §4.5): `eo.mdx` das 3 fixtures, `eo.json` da fixture, laços de dois arquivos em `content-check`, `content-load` e `content-schema`, `detect.test.ts` e os termos de IA em `eo` nas guardas — *verified by:* testes de fixture e de detecção verdes (por arquivo, não o `npm test` inteiro); as 3 mutações do E-007 (sobre a fixture) e a do E-018 em `messages/eo.json` derrubam o teste e são revertidas; a mutação do E-018 sobre um `eo.mdx` de projeto que não é o sddkit fica para a tarefa 12
- [x] 8. Atualizar `.claude/agents/conferir-conteudo.md` (seção 1 e linha 58, três idiomas) antes de usá-lo como gate; se a definição só valer depois de recarregar a sessão, pedir isso ao dono — *verified by:* leitura do arquivo; o próximo relatório do conferente compara `eo` com pt-BR e en
- [x] 9. `eo.mdx` do Antologias Biló (o que mais arrisca o teto de palavras) — *verified by:* teste filtrado de contagem e de limites de `alt`, `summary` e `title` do projeto (spec §4.5), `eo-*.test.ts` e `conferir-conteudo` APTO
- [x] 10. `eo.mdx` do Fiado — *verified by:* idem
- [x] 11. `eo.mdx` do Hub de Gestão de Projetos, com o diagrama de RLS — *verified by:* idem, diagrama conferido a 360 px nos dois temas
- [x] 12. `eo.mdx` do sddkit e do App 60+ Conexão Babaçu — *verified by:* idem, mais a mutação do E-018 sobre um `eo.mdx` não-sddkit (reverter depois); daqui em diante `npm test` inteiro e `npm run build` voltam a valer (os 5 `eo.mdx` existem)
- [x] 13. Testes de build e e2e (spec §4.5), inclusive modo conservador, 360 px, seletor, 404, raiz, fonte, plural e Header — *verified by:* `npm run verify` verde
- [x] 14. Documentação e backlog (spec §4.6), com as frases listadas — *verified by:* `npm run lint:md` verde; leitura do backlog (`curriculo-e-github` e `seo-a11y-desempenho` com a linha sobre `eo`)
- [x] 15. Conferência final: `conferir-conteudo` sobre todo o `eo`, `grep` do E-014, com evidências no `checklist.md` — *verified by:* veredito APTO e saída do `grep`
- [ ] 16. **Rodada B do dono:** entregar os 5 `eo.mdx` e as escolhas duvidosas; aplicar as correções; rodar de novo os testes e o `conferir-conteudo` sobre o que mudou — *verified by:* aprovação registrada no `checklist.md` (E-016 parte B)

## Final check (before closing)

- [ ] All evaluations in `evals.md` resolved, with evidence
- [ ] Ground truth confirmed (os arquivos `eo` existem; `out/eo/` existe no build)
- [ ] Nothing delivered by earlier stages was broken (`npm run verify` verde, com pelo menos os mesmos testes de pt/en)
- [ ] Nenhuma ação externa feita (E-017); o ADR-008 passa de `proposta` a `aceita` no travamento e a `implementada` no fechamento
