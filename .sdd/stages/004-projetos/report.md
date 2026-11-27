# Report — Stage 004: projetos

- **Started:** 2026-11-26 · **Closed:** 2026-11-27
- **Spec:** `spec.md` · **Final status:** done, com divergências menores (§7)
- **Locked-by-audit:** round 4 · 2026-11-26 · fixed 1/6 · dismissed 0. Foram 4 rodadas e 33 achados (1 BLOCKER, 6 MAJOR e 26 MINOR), todos corrigidos antes de travar. O que a auditoria deixou passar e só a implementação mostrou: a regra de CSS do §4.8 (`overflow-wrap: anywhere` em todas as células) quebrava palavras no meio a 360 px, e o SVG de exemplo do §4.9 cortava o próprio rótulo (§7). Nenhum dos dois apareceria nos testes automáticos; os dois saíram da revisão visual (E-019). A galeria que rolava 944 px foi defeito da implementação, achado na medição que a spec pedia na tarefa 6.

---

## 1. What was delivered

A área **Projetos**, nos dois idiomas e nos dois modos. A lista `/[locale]/projetos/` filtra por área e por tipo sem recarregar a página, com os estudos de caso em cartões, os projetos secundários em tabela, contador de resultados e "Limpar filtros"; sem JavaScript todos os itens aparecem e os controles ficam desabilitados. A página `/[locale]/projetos/<slug>/` é gerada do arquivo de conteúdo: cabeçalho (título, resumo, período, tipo, áreas e links), introdução opcional, as 7 seções do corpo MDX e, no fim da 6ª, a stack e as capturas. O corpo aceita diagramas em SVG inline (`Diagram`).

O `checkContent` ganhou regras que limitam o corpo a Markdown simples, `Diagram` com SVG e links para `https://` ou para páginas do site.

**O conteúdo real continua sem projeto.** O site publicado mostra "Os estudos de caso estão sendo preparados" e gera só a rota sentinela `_vazio`. A lista, os filtros e o estudo de caso estão provados sobre a fixture, nos builds de variante.

## 2. Ground-truth verification

| Claimed artifact | How it was verified | OK? |
|------------------|---------------------|-----|
| 33 arquivos novos ou alterados: páginas, componentes, `src/content/*`, testes novos e a segunda captura | `git ls-files --error-unmatch` em cada um, 2026-11-27; commits `ee38b16`, `55c0181`, `c71f797` | yes |
| `npm run verify` verde em Node 24 | execução completa no fechamento, v24.22.3, código 0 sobre `658e7d0`: 283 testes de unidade, 35 de build, 84 e2e | yes |
| Os três builds exportam sem erro | o mesmo `verify`; `ls out/pt/projetos` mostra só a lista, as entradas do Next e `_vazio` | yes |
| Escopo: um `"use client"` novo, nenhum `dangerouslySetInnerHTML`, nenhuma dependência nova, 404 e raiz intocados | `grep` em `src` (6 arquivos com `"use client"`, 0 `dangerouslySetInnerHTML`, 3 `eslint-disable`); `git diff 63b5eb3` de `package.json`, `package-lock.json`, `not-found.tsx` e `(root)`: vazio | yes |
| Conteúdo real sem projeto | `ls -a content/projects`: só `.gitkeep` | yes |
| Documentação | `docs/modelo-de-conteudo.md` e `README.md` (commit `62bf2c1`); `lint:md` no `verify` | yes |
| ADR-002 com o Amendment 4 e backlog atualizado | leitura dos arquivos; `sddkit adr index` sem mudança no índice | yes |
| Layout nos dois temas, em 360 e 1280 px | 12 capturas do Playwright lidas pelo executor (pasta temporária, não versionada) | yes |
| Nenhuma ação externa | nada de Vercel, deploy nem push | yes |

## 3. Artifacts created/changed

- Rotas: `src/app/[locale]/projetos/page.tsx` (substitui o placeholder) e `[slug]/page.tsx` (+ CSS Modules)
- Componentes: `src/components/ProjectsExplorer/` (`ProjectsExplorer.tsx`, o único cliente novo, e `filter.ts`), `ProjectRow`, `ProjectLinks`, `ProjectGallery`, `Diagram` e `Mdx/` (`MdxContent.tsx`, `components.tsx`)
- Conteúdo: `src/content/sections.ts` (`splitBody`), `href.ts` (`classifyHref`, `projectSlugOf`), `links.ts` (`projectLinks`), `period.ts` (`describePeriod`), `taxonomy.ts` (`AREAS`, `PROJECT_TYPES`); `schema.ts` (reexporta a taxonomia; `MDX_COMPONENTS`, `SVG_ELEMENTS`) e `check.ts` (regras do corpo e segunda passada dos links)
- `messages/{pt-BR,en}.json`: chaves `Projects.*`, `Project.*` e `Types.*`; `Projects.status` removida
- Testes: `tests/unit/content-{sections,href,links,period}.test.ts` e `projects-filter.test.ts` (novos), `content-{check,load,schema}.test.ts` (ampliados ou ajustados); `tests/build/projects.test.ts` (novo) e `output.test.ts` (URL externa); `tests/e2e/projects.spec.ts` (novo) e `tests/e2e/variants/*.spec.ts`
- Fixture: introdução, link, `Diagram`, bloco de código largo e segunda captura em `exemplo-destaque`; link interno em `exemplo-ia`; `links.code` em `exemplo-secundario`
- `docs/modelo-de-conteudo.md`, `README.md`, ADR-002 (Amendment 4), `.sdd/backlog.md`

## 4. Acceptance criteria vs evidence

- [x] E-001 a E-021 — *evidence:* `checklist.md`, cenários 1 a 5; E-018 e E-021 reverificados no fechamento

## 5. Local decisions made during implementation

- Texto direto num `Diagram`, fora do `<svg>`, é recusado mesmo escrito numa linha só (leitura estrita da regra 11).
- Na tabela, só a coluna do nome quebra em qualquer ponto; período, links e cabeçalhos usam `break-word`, e abaixo de 48rem o `padding` é `--space-2`.
- O `checkContent` junta mensagens iguais de um mesmo arquivo numa só.
- A checagem dos alvos de link usa o primeiro idioma legível do projeto citado; `featured` e `hideWhenConservative` já precisam ser iguais nos dois.

## 6. What this stage exposes to the future

- **conteudo-destaques:** escreve os estudos de caso seguindo `docs/modelo-de-conteudo.md` (seções "Como o estudo de caso aparece", "Diagramas", "O que o corpo não pode ter" e "Links no corpo"). Ao entrar o primeiro destaque real, caem as asserções do estado vazio em `tests/build/projects.test.ts` e `tests/e2e/projects.spec.ts`, e o caso do Início em `tests/e2e/pages.spec.ts` que supõe não haver destaques (tarefas no backlog). A sentinela `_vazio` some sozinha.
- Quem desenha um diagrama precisa deixar o rótulo caber no `viewBox` e legível a 360 px; nenhum teste confere isso.
- Um projeto visível não pode linkar para um projeto com `hideWhenConservative: true`.
- **curriculo-e-github:** os projetos secundários (`featured: false`, corpo vazio) já aparecem na tabela, com os links de `ProjectLinks`.
- **seo-a11y-desempenho:** cada página só tem `<title>`; excluir `_vazio` do `sitemap` enquanto existir (backlog); o diagrama usa atributos de apresentação, sem `style`, por causa da CSP futura.
- Os testes rodam pelo PowerShell a partir de `P:\` (maiúsculo): com `p:\` o Vitest falha em todos os arquivos.

## 7. Divergences from the spec

1. **§4.8, tabela.** A spec pedia `overflow-wrap: anywhere` em `th` e `td` e `padding: var(--space-3)`. A 360 px isso cortava "Período", "Links" e "Código" no meio. Ficou como no §5 acima. Classe: observable reality (a premissa "a tabela cabe a 360 px" estava marcada como não medida).
2. **§4.9, fixture.** O SVG de exemplo passou de `viewBox="0 0 120 40"` e `width="120"` para 140, nos dois idiomas, porque o rótulo saía cortado. Classe: observable reality.
3. Fora essas duas, nenhuma. A galeria que rolava na horizontal foi corrigida antes de fechar e não muda a spec.

## 8. Known debt

- A área Projetos só tem prova sobre a fixture; a prova com conteúdo real vem com a conteudo-destaques.
- A página sentinela `/[locale]/projetos/_vazio/` fica acessível (200, `noindex`) enquanto não houver estudo de caso.
- Lighthouse não foi medido (fora do escopo; seo-a11y-desempenho).
- As capturas de um projeto oculto continuam em `public/` no modo conservador (limitação já registrada na 003).
- A regra de atributos barra `url(` externo, mas não outras funções de CSS que aceitam um endereço em texto, como `image-set()`. Não foi medido se algum atributo de apresentação do SVG as aplica; o conteúdo é só do dono. Vale conferir junto da CSP.
- Filtro na URL, busca, ordenação, navegação entre estudos de caso, sumário e ampliação de captura ficaram fora, sem etapa (spec §6).
- `sddkit doctor` segue com dois avisos anteriores a esta etapa (`accent-loss` no spec da 002 e `abs_file_links` na constitution), descritos em `improvement-proposals.md`.
