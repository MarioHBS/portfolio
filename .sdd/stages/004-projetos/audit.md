# Audit — Stage 004: projetos

## Round 1 — 2026-11-26

- **Mode:** full
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 1 · MAJOR 3 · MINOR 11

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-01 | BLOCKER | 2 | spec.md §4.3 (Diagram), §4.9 build, E-008 | fixed | `role="img"` e `aria-label` ficam no `div` (dito no §4.3); teste de build e E-008 passam a exigir o `div`; `svg` da fixture sem `role` |
| F-02 | MAJOR | 14 | spec.md §4.3 (`ProjectsExplorer`, `filter.ts`) | fixed | `AREAS` e `PROJECT_TYPES` movidos para `src/content/taxonomy.ts` (sem `zod`), reexportados por `schema.ts`; o cliente só importa de lá; teste de build procura `invalid_type` nos chunks |
| F-03 | MAJOR | 7 | spec.md §4.4 (`classifyHref`, regras 5 e 6), docs | fixed | links internos restritos a `/projetos`, `/sobre`, `/contato`, `/projetos/<slug>`; `checkContent` confere slug existente, destaque e projeto oculto; fixture com link interno e e2e do href |
| F-04 | MAJOR | 9 | spec.md §4.3 (`Diagram`, `pre`) | fixed | `Diagram` encolhe (não rola); `pre` com `tabIndex={0}`; fixture com linha larga e e2e de foco e rolagem por teclado |
| F-05 | MINOR | 2 | spec.md §4.6, §4.9, E-015 | fixed | `_vazio`: status 200, `noindex`, sem `h1` "Projetos" nem filtros |
| F-06 | MINOR | 11 | spec.md §4.9, E-010 | fixed | o caso de URL externa varre as três saídas |
| F-07 | MINOR | 3 | spec.md §4.9 (fixture) | fixed | caminho `tests/fixtures/content-valid/public/projects/exemplo-destaque/captura-2.svg` |
| F-08 | MINOR | 13 | todo.md tarefas 1, 3 e 5; `content-load.test.ts:53` | fixed | `filter.ts` na tarefa 1; ajuste do `startsWith("## Contexto…")` listado |
| F-09 | MINOR | 3 | spec.md §4.4 (regra 4) | fixed | `definition`, `linkReference` e notas de rodapé proibidos no corpo |
| F-10 | MINOR | 3 | spec.md §4.4 (`#âncora`) | fixed | formato de âncora removido |
| F-11 | MINOR | 10 | spec.md §4.9; E-011, E-012, E-015, E-016 | fixed | lista a 360 px, `/en/`, 44 px dos `label`, sem JavaScript e `locator("img")` descritos |
| F-12 | MINOR | 3 | spec.md §4.5 | fixed | estado vazio sem `Projects.intro` |
| F-13 | MINOR | 4 | spec.md §4.3 | fixed | foco vai para `p[role=status]` depois de "Limpar filtros"; as duas linhas `Supersedes (partially)` ficam (precedente da 003) |
| F-14 | MINOR | 12 | spec.md §6, §4.10; docs | fixed | ideias fora do escopo registradas em §6; testes do estado vazio a reescrever pela conteudo-destaques; docs: `featured: false`, `Diagram` sozinho, `style` x CSP |
| F-15 | MINOR | 13 | E-018, todo, Final check | fixed | commit-base `63b5eb3`; o Amendment 4 fica no fechamento |

## Round 2 — 2026-11-26

- **Mode:** delta
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 1 · MINOR 6

Além do delta, cada lente de `.sdd/audit-lenses.md` (criado depois da rodada 1) foi aplicada à etapa inteira. Custo: 5 min 14 s, 33 chamadas de ferramenta. F-02 a F-15 confirmados; F-01 voltou como parcial (resíduo F-17).

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-01 | BLOCKER | 2 | spec.md §4.9 (fixture) | fixed | `role="presentation"` removido do `svg` do trecho (F-17) |
| F-16 | MAJOR | 7 | spec.md §4.4, §6, E-004 | fixed | lista positiva de elementos (regra 2), atributos (regra 7) e expressões proibidas (regra 8; o autor acrescentou, porque `{<a />}` contornaria 2 e 7, e restringiu o SVG a dentro de `Diagram`) |
| F-17 | MINOR | 3 | spec.md §4.9 | fixed | trecho da fixture sem `role` |
| F-18 | MINOR | 2 | spec.md §4.9, E-011, E-012 | fixed | asserções em inglês nomeadas |
| F-19 | MINOR | 9 | spec.md §3 | fixed | Lighthouse fora do escopo, medido na seo-a11y-desempenho |
| F-20 | MINOR | 9 | spec.md §3, §4.9, E-011, E-019 | fixed | teclado, papel e nome, foco visível, contraste; sem animação nova |
| F-21 | MINOR | 3 | spec.md §4.1, §4.3, §4.6 | fixed | galeria na coluna de 44rem; `components.module.css` listado |
| F-22 | MINOR | 1 | E-020 | fixed | linha do backlog de `conteudo-destaques` exigida |

## Round 3 — 2026-11-26

- **Mode:** delta
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 2 · MINOR 2

Custo: 2 min 56 s, 18 chamadas de ferramenta. F-01 e F-16 a F-22 confirmados.

Uma segunda sessão (`portfolio-00`) auditou em paralelo a versão anterior às correções (rodada própria: 6 min 6 s, 37 chamadas, NOT READY TO LOCK, 0 BLOCKER, 2 MAJOR, 7 MINOR) e enviou seis pontos, aqui numerados F-27 a F-31; o ponto sobre rótulo de SVG foi unido ao F-24.

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-23 | MAJOR | 7 | spec.md §4.4 | fixed | regra 9: `mdxjsEsm` em qualquer profundidade |
| F-24 | MAJOR | 4 | spec.md §4.4, §4.9 | fixed | regra 11 (conteúdo do `Diagram`), regra 12 (lista positiva de nós), rótulo na fixture e no E-008 |
| F-25 | MINOR | 7 | spec.md §4.4 regra 7 | fixed | `xlink:href`, sem diferenciar maiúsculas, barra invertida |
| F-26 | MINOR | 11 | spec.md §4.10, E-020 | fixed | Amendment 4 registra a revisão do Amendment 2 |
| F-27 | MINOR | 3 | spec.md §4.4 regra 3 | fixed | parágrafo só de JSX é aceito (o `compile` desembrulha) |
| F-28 | MINOR | 4 | spec.md §4.4 | fixed | regra 10: título só na raiz |
| F-29 | MINOR | 2 | spec.md §4.9, E-007 | fixed | texto visível sem `<script>`; entradas `__next*` incluem pastas |
| F-30 | MINOR | 11 | spec.md §4.10 | fixed | linhas 9 e 13 da documentação |
| F-31 | MINOR | 3 | spec.md §4.9, E-004 | fixed | taxonomia em `content-schema.test.ts` |

## Round 4 — 2026-11-26

- **Mode:** delta
- **Verdict:** READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 0 · MINOR 2

Custo: 2 min 26 s, 25 chamadas de ferramenta. F-23 a F-31 confirmados. Os dois MINOR foram corrigidos pelo autor depois do veredito, sem nova rodada.

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-32 | MINOR | 4 | spec.md §4.4 regra 3, §4.9, E-004 | fixed | `<Diagram>` dentro de `heading` recusado |
| F-33 | MINOR | 3 | spec.md §4.9 | fixed | vírgula entre os casos das regras 8 e 9 |

## Premises

| Premise | State | Evidence or owner |
|---------|-------|-------------------|
| As regras cobrem todo o corpo | refutada nas rodadas 2 (F-16) e 3 (F-23, F-24); lista positiva de nós, elementos e atributos, ensaiada em memória sobre 3 casos aceitos e 20 recusados (Node 25.2.0) | `node_modules/@mdx-js/mdx` 3.1.1; executor em Node 24, E-004 |
| `generateStaticParams` vazio quebra o export; a sentinela `_vazio` resolve | verified | `node_modules/next/dist/build/static-paths/app.js:458`; `out/404.html` tem `noindex` |
| Divisão por offset + `evaluate` por pedaço mantém a semântica do corpo inteiro | verified para o caso comum (protótipo do autor); definições entre seções proibidas (F-09) | executor, tarefa 6 |
| `ProjectCard` assíncrono passado como `node` a um componente cliente hidrata sem erro | untested | executor, tarefas 6 e 8 (E-016) |
| `AREAS` no componente cliente não leva o `zod` | refutada como risco: resolvida por `taxonomy.ts` (F-02) | teste de build (`invalid_type`) |
| A tabela de 3 colunas cabe a 360 px sem `nowrap` | untested | executor, tarefa 6 e E-015 |
| `{start}` numérico não ganha separador de milhar | untested | executor, e2e (E-012) |
