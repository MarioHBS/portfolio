---
id: ADR-002
status: implementada
date: 2026-11-25
stage:
decision: D-003
supersedes: []
superseded_by: []
implemented_in: 002-modelo-de-conteudo
reconstructed: false
source: discovery.json
---

# ADR-002 — Modelo de conteúdo: Arquivos MDX/JSON em content/: um arquivo por projeto e por idioma (content/projects/<slug>/{pt-BR,en}.mdx) e content/site/{pt-BR,en}.json para Início, Sobre e Contato; adicionar um projeto não mexe em código

<!-- The body is immutable once the record is accepted: an adjustment becomes an
     "Amendment N" section at the end of this file; a changed decision becomes a new
     record (`sddkit adr new --supersedes ADR-002`), and this one only changes status. -->

## Context

O conteúdo dos estudos de caso é o produto do site e precisa ser validável e bilíngue.

## Decision

Arquivos MDX/JSON em content/: um arquivo por projeto e por idioma (content/projects/<slug>/{pt-BR,en}.mdx) e content/site/{pt-BR,en}.json para Início, Sobre e Contato; adicionar um projeto não mexe em código

Rationale: Atende o requisito de manutenção (novo projeto = novos arquivos de dados) e permite validar o conteúdo por teste, sem backend.

## Alternatives considered

- CMS (headless ou próprio): complexidade, dependência de serviço e área privada sem necessidade, e o escopo exclui login e backend

## Consequences

[What gets easier, what gets harder, and what must be revisited if the premise stops holding.]

## Amendment 1 — 2026-11-26

Preenche a seção `Consequences`, que ficou com o texto do modelo na criação do registro. A decisão não muda. Este registro ainda não foi implementado: o diretório `content/` e a leitura de MDX nascem na etapa modelo-de-conteudo.

**Consequências.**

- Fica mais fácil: adicionar um projeto é criar `content/projects/<slug>/pt-BR.mdx` e `en.mdx`, sem mexer em código; o conteúdo é versionado no git e pode ser validado por teste, como as mensagens já são (`tests/unit/messages-parity.test.ts` compara as chaves de `pt-BR.json` e `en.json`); não há backend nem serviço de terceiros.
- Fica mais difícil: cada projeto são dois arquivos que precisam ficar em paridade (campos obrigatórios, seções, idioma), e só um teste garante isso; MDX com exportação estática e i18n exige escolher a biblioteca de leitura (`@next/mdx`, `next-mdx-remote` ou outra), decisão que fica local à etapa modelo-de-conteudo; qualquer mudança de texto exige novo build e deploy; sem interface de edição, quem edita precisa de git e editor de texto.
- Atenção: o conteúdo vive no repositório e no histórico git; capturas e textos de clientes só entram com autorização (Q-003) e depois da checklist de segurança, pois o histórico é varrido antes de o repositório ficar público (D-009).
- Rever se: alguém sem conhecimento técnico precisar editar o conteúdo, ou o volume de projetos crescer a ponto de a paridade manual não escalar (então considerar um CMS com novo registro `--supersedes ADR-002`).

## Amendment 2 — 2026-11-26

A decisão D-003 não muda. Este aditamento registra as escolhas locais da etapa modelo-de-conteudo, que o Amendment 1 deixou em aberto, e corrige a frase do Amendment 1 que dizia que o registro ainda não foi implementado: ele foi implementado nesta etapa.

- **Biblioteca de leitura:** o carregador lê os arquivos com `fs`, separa o front matter com um separador próprio (`src/content/frontmatter.ts`), lê o YAML com `yaml` e valida com `zod`. Sem `gray-matter` (aceita front matter `---js`, que executa código) e sem plugin de MDX no Next. O corpo é validado com `@mdx-js/mdx` (`compile` e a árvore mdast) e, na etapa projetos, será renderizado com `evaluate` do mesmo pacote.
- **Front matter plano em cada `.mdx`:** os campos não traduzíveis (`areas`, `type`, `featured`, `order`, `period`, `stack`, `links` e `src`, `width` e `height` das capturas) ficam duplicados nos dois idiomas e um teste (`checkContent`) confere que são iguais. Alternativa descartada: um `meta.json` por projeto, que contrariaria os dois arquivos por projeto deste ADR.
- **Convenções:** a pasta do projeto é o slug; `featured: true` significa estudo de caso com exatamente 7 seções `##` e ao menos uma captura; `featured: false` significa só linha ou cartão, com corpo vazio; o corpo não tem `import` nem `export`.
- **Projeto de exemplo:** fictício e em `tests/fixtures/content-valid/`, não em `content/`, para que o site não exiba um projeto falso. `content/projects/` começa vazio.
- **Onde está:** `src/content/` (`schema`, `frontmatter`, `load`, `shape`, `check`), `tests/unit/content-*.test.ts` e `docs/modelo-de-conteudo.md`.

## Amendment 3 — 2026-11-26

A decisão D-003 não muda. A etapa paginas-base acrescentou ao modelo de conteúdo, sem quebrar o que existia:

- **`hideWhenConservative`** (campo opcional e booleano do front matter, igual nos dois idiomas): `loadProjects` omite o projeto quando o modo conservador está ligado (D-012, ADR-007). `loadProject` e `listProjectSlugs` não filtram; quem gera páginas e listas descobre os slugs por `loadProjects`.
- **Opções dos carregadores:** `conservative` (padrão: `SITE_CONSERVATIVE_MODE`) e `SITE_CONTENT_DIR` (só para os builds de variante e testes). No modo conservador, `loadSite` também remove `about.method.aiStatement` e retira os slugs ocultos das listas `evidence`.
- **`contact.email`** passa a exigir `user` e `domain` em ASCII (`user` com `[A-Za-z0-9._%+-]`, `domain` com TLD), para a ofuscação por base64 funcionar.
- **Fixture:** ganhou o projeto `exemplo-ia` (oculto no modo conservador) e um segundo grupo em `about.stack`.

## Amendment 4 — 2026-11-27

A decisão D-003 não muda e o esquema do front matter também não. A etapa projetos passou a renderizar o modelo:

- **Corpo do estudo de caso:** é dividido na introdução e nas 7 seções pelos deslocamentos dos `##` da raiz (`src/content/sections.ts`), e cada pedaço é renderizado no build com `evaluate` de `@mdx-js/mdx`, com os componentes `Diagram`, `a` e `pre` (`src/components/Mdx/`). A stack e as capturas entram sozinhas no fim da 6ª seção.
- **Regras novas do `checkContent`**, só para `featured: true`, em toda a árvore: sem imagem no corpo; JSX só de uma lista positiva (`Diagram` e, dentro dele, o desenho SVG); atributos só com texto, sem `href`, `src`, `style`, `on*` nem `url(` externo; sem expressões `{…}`, o que revoga a limitação aceita na etapa modelo-de-conteudo; `import` e `export` recusados em qualquer profundidade; títulos só na raiz; texto do diagrama numa linha; lista positiva de nós Markdown; e links só `https://` ou para páginas do site, com o estudo de caso citado existindo e visível nos dois modos. A garantia é do `npm test`; o `next build` sozinho não a aplica.
- **`AREAS` e `PROJECT_TYPES`** moram em `src/content/taxonomy.ts`, sem `zod`, para o componente de filtros não levá-lo ao navegador; `schema.ts` os reexporta e ganhou `MDX_COMPONENTS` e `SVG_ELEMENTS`.
- **Exportação estática sem estudo de caso:** o `output: "export"` exige ao menos uma rota, então existe a sentinela `/[locale]/projetos/_vazio/` (página de erro `noindex`), que some quando houver um estudo de caso real.
- **Revisão do Amendment 2:** `featured: false` deixa de ser "só linha ou cartão" e passa a ser **só linha de tabela**, sem página.
- **Onde está:** `src/content/` (`sections`, `href`, `links`, `period`, `taxonomy`, `check`), `src/app/[locale]/projetos/` e `docs/modelo-de-conteudo.md`.

## Amendment 5 — 2026-12-04

A decisão D-003 ganha o terceiro idioma, por pedido do dono (Q-010, ADR-008). O esquema do front matter e as regras do `checkContent` não mudam.

- **Arquivos por idioma:** `content/projects/<slug>/{pt-BR,en,eo}.mdx` e `content/site/{pt-BR,en,eo}.json`; a pasta de projeto tem exatamente esses três arquivos.
- **Paridade:** os campos invariantes, as 7 seções e a estrutura de `content/site` valem igual nos três; o pt-BR continua a base da comparação.
- **Sem fallback:** nenhum idioma cai em outro; um arquivo faltando é erro de `checkContent`.
- **Onde:** etapa 006-idioma-esperanto.

## Amendment 6 — 2026-12-07

- **Currículo:** `content/cv/{pt-BR,en}[.conservador].pdf` entra no modelo de conteúdo; `checkContent` exige exatamente esses 4 PDFs, de até 300 KB cada.
- **Por que não `public/cv/`** (previsto no `BRIEFING.md`): em `public/` as duas variantes teriam URL e o modo conservador não esconderia a outra. A rota estática `/cv/<arquivo>` copia só a do modo.
- **Onde:** etapa 007-curriculo-e-github.
