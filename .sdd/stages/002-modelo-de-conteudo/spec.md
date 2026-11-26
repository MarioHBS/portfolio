<!-- STAGE SPEC — produced by sdd-specify.
     MUST be self-contained: the executor implements from this file alone.
     Write the content in the project language (Settings > Language). -->

# Spec — Stage 002: modelo-de-conteudo

- **Status:** locked
- **Created:** 2026-11-26
- **Locked-by-audit:** round 2 · 2026-11-26 · fixed 1/2 · dismissed 0
- **Origin:** escopo-original
- **Depends on:** 001-fundacao · **Enables:** paginas-base, projetos, conteudo-destaques, curriculo-e-github
- **Touches:**
  - paths: `content/**`, `src/content/**`, `tests/unit/content-*.test.ts`, `tests/fixtures/**`, `docs/modelo-de-conteudo.md`, `README.md`, `package.json`, `package-lock.json`, `.sdd/decisions/ADR-002-*.md` (Amendment 2); **temporário, descartado e nunca versionado:** `src/app/[locale]/smoke-content/**` (§4.12)
  - sequences: nenhuma
  - runtime: `e2e-server` (porta 3200, só dentro do `npm run verify`)
  - stability-sensitive: no (nenhuma página nem componente do site muda)

---

## 1. Embedded context

> Tudo o que o executor precisa sem abrir outro arquivo.

**Relevant locked decisions:**

- **D-003 / ADR-002:** o conteúdo vive em arquivos MDX/JSON em `content/`: um arquivo por projeto e por idioma (`content/projects/<slug>/{pt-BR,en}.mdx`) e `content/site/{pt-BR,en}.json` para Início, Sobre e Contato. Adicionar um projeto não mexe em código. O Amendment 1 do ADR-002 deixa **a biblioteca de leitura do MDX como decisão local desta etapa** (§4.1 a §4.3).
- **D-002 / ADR-006:** os idiomas das rotas são `pt` e `en`; os arquivos de catálogo e de conteúdo se chamam `pt-BR` e `en`. A ponte já existe em `src/i18n/routing.ts`: `Locale` e `MESSAGES_FILE` (`{ pt: "pt-BR", en: "en" }`). **Reusar `MESSAGES_FILE`**, sem criar outro mapa.
- **D-001:** site estático (`output: "export"`), TypeScript estrito, Node 24. O conteúdo é lido **em tempo de build**, no servidor do Next, com `fs`; nada de conteúdo é buscado no navegador.
- **D-010:** Vitest cobre a validação de conteúdo; esta etapa não acrescenta ferramenta de teste.
- **D-009 / D-011 / Q-003:** repositório privado até a etapa publicacao; sem código nem dado de projeto privado; projetos de cliente só entram com autorização (Q-003). **Esta etapa não grava nenhum projeto real**: o único projeto de exemplo é fictício e mora em `tests/fixtures/`.
- **constitution §2:** todo texto visível vem de `messages/` ou `content/`; as duas línguas têm os mesmos projetos e os mesmos campos; o conteúdo é tipado e validado por teste.
- **constitution §8:** esta etapa não faz ação externa (nada de push, deploy nem Vercel). Commits só quando o dono pedir, na branch `etapa-002-modelo-de-conteudo`.

**What already exists (verificado em disco em 2026-11-26):**

- `src/i18n/routing.ts` (`routing`, `Locale`, `HTML_LANG`, `MESSAGES_FILE`), `src/i18n/keys.ts` (`flattenKeys`, `diffKeys`; **tratam array como folha**, então não comparam o conteúdo de arrays, ver §4.6), `tests/unit/messages-parity.test.ts`.
- `vitest.config.mts` (`include: tests/unit/**/*.test.ts`, alias `@` → `src`), `tsconfig.json` (strict, alias `@/*`), `eslint.config.mjs` (`react/jsx-no-literals` só em `src/**/*.tsx`; `.ts` e `tests/**` entram no lint com `--max-warnings 0`), `.markdownlint-cli2.jsonc` (globs `README.md` e `docs/**/*.md`), `.gitattributes` (LF).
- Placeholder `src/app/[locale]/projetos/page.tsx` (a etapa projetos o substitui). `npm run verify` é a única barreira real (o CI do GitHub está bloqueado na conta).
- **Não existem:** diretório `content/`, `docs/`, `tests/fixtures/`, nem as dependências `zod`, `yaml` e `@mdx-js/mdx` em `package.json`.

**Logical links:**

- Consumes from other stages: `MESSAGES_FILE`/`Locale` e a configuração de testes da 001.
- Delivers to future stages: `src/content/` (tipos `Project`, `SiteContent` e as funções `loadProject`, `loadProjects`, `listProjectSlugs`, `loadSite`); o esquema do front matter dos projetos e de `content/site`; `checkContent` (a validação que roda nos testes); `docs/modelo-de-conteudo.md` (como adicionar um projeto). **paginas-base** monta Início, Sobre e Contato sobre `loadSite` e pode estender o esquema do site (§6). **projetos** monta a lista e o estudo de caso sobre `loadProjects`/`loadProject` e renderiza o corpo MDX (§4.4, nota de renderização). **conteudo-destaques** e **curriculo-e-github** só acrescentam pastas em `content/projects/` e imagens em `public/projects/<slug>/`.

---

## 2. Stage goal

Definir e validar o modelo de conteúdo do site: o esquema tipado dos arquivos de projeto (`content/projects/<slug>/{pt-BR,en}.mdx`) e de `content/site/{pt-BR,en}.json`, o carregamento tipado por idioma e os testes que garantem que pt-BR e en têm os mesmos projetos e os mesmos campos, de modo que **adicionar um projeto exija só arquivos de conteúdo**. Um projeto fictício de exemplo (em fixtures) prova o fluxo de ponta a ponta.

---

## 3. Scope

**Included:**

1. Dependências `zod`, `yaml` e `@mdx-js/mdx` (§4.1).
2. `src/content/`: `schema.ts`, `frontmatter.ts`, `load.ts`, `shape.ts` e `check.ts` (§4.3 a §4.6).
3. `content/site/pt-BR.json` e `content/site/en.json` com um conteúdo inicial mínimo e verdadeiro (§4.7), e `content/projects/.gitkeep` (nenhum projeto real ainda).
4. Fixtures fictícias em `tests/fixtures/content-valid/` (§4.8).
5. Testes de unidade `tests/unit/content-*.test.ts` (§4.9).
6. `docs/modelo-de-conteudo.md` e um link a partir do `README.md` (§4.10).
7. Amendment 2 do ADR-002 com as escolhas locais desta etapa (§4.11).
8. Prova de que o carregador funciona dentro do `next build`, com uma página **temporária** que é descartada (§4.12).

**Frozen-scope gate:** once the spec is `locked`, implementation may not add work
outside this section. Anything new becomes a new stage, or a recorded amendment
with its own `Origin` — never a silent expansion.

**Explicitly out of scope (do not do in this stage):**

- Qualquer página, componente, rota, estilo ou chave nova em `messages/`: a lista e o estudo de caso são da etapa projetos; Início, Sobre, Contato e a Ficha são da paginas-base. **No resultado final, nenhum arquivo de `src/app/**`, `src/components/**`, `messages/**`, `public/**` muda**; a única exceção é a página temporária `smoke-content` da tarefa 12, que é criada, medida e apagada antes de fechar.
- Renderizar MDX em produção (a função que transforma o corpo em React). §4.4 registra o caminho verificado, mas quem o implementa é a etapa projetos.
- Qualquer projeto real, captura real ou texto de estudo de caso (etapas conteudo-destaques e curriculo-e-github); texto final de Início, Sobre e Contato (paginas-base); ofuscação do e-mail (paginas-base).
- Filtros da lista, ordenação na interface, SVG inline, `next/image` (etapa projetos); metadados, `sitemap` e SEO (seo-a11y-desempenho).
- Biblioteca de CMS, interface de edição, banco de dados ou qualquer chamada de rede.

---

## 4. Technical detail (already decided)

> Premissas verificadas em 2026-11-26, em Node 24.22.3 (fnm), num projeto descartável fora do repositório e numa cópia descartável do site (Next 16.4.6):
>
> - `zod@4.6.7`, `yaml@2.9.1` e `@mdx-js/mdx@3.1.1` instalam sem scripts de instalação novos e rodam **dentro do Vitest 5.1.2** (import ESM, `safeParse`, `parse`, `compile`, `createProcessor`).
> - `createProcessor({ format: "mdx" }).parse(corpo)` devolve a árvore mdast: os `heading` de `depth: 2` na raiz são as seções, e o `##` dentro de um bloco de código **não** conta. `compile()` rejeita MDX malformado (ex.: `<Unclosed` dá "Unexpected end of file in name…").
> - `yaml.parse` rejeita chave duplicada ("Map keys must be unique") e lê `no` como string e `~` como `null` (YAML 1.2). `z.url({ protocol: /^https$/ })` rejeita `http://` ("Invalid URL") e `z.strictObject` rejeita chave desconhecida (`unrecognized_keys`).
> - Na cópia do site: uma página temporária com `generateStaticParams`, `fs.readFile`, `yaml`, `zod` e `evaluate` de `@mdx-js/mdx` (com `react/jsx-runtime`) passou em `npm run build` (`output: "export"`), gerou `out/pt/.../index.html` e `out/en/.../index.html` com o título do front matter e o corpo renderizado (negrito, expressão `{1 + 1}`, bloco de código), e passou em `npm run lint` e `npm run typecheck`.
>
> **Não verificado (fica para o executor):** o código real de `src/content/`, os arquivos de teste, a execução em CRLF (o `.gitattributes` força LF), e o carregador chamado com um `contentDir` diferente de `process.cwd()/content` dentro do `next build` (a tarefa 12 mede).

### 4.1 Dependências

| Pacote | Versão | Onde | Para quê |
|---|---|---|---|
| `zod` | `^4.6.7` | `dependencies` | esquema e tipos (`z.infer`) do front matter e de `content/site` |
| `yaml` | `^2.9.1` | `dependencies` | ler o front matter (YAML 1.2, sem execução de código) |
| `@mdx-js/mdx` | `^3.1.1` | `dependencies` | validar o corpo MDX (`check.ts`) e, na etapa projetos, renderizá-lo |

O executor confere com `npm view <pacote> version` antes de instalar e anota diferenças no relatório. **Não** aprovar scripts de instalação (o npm 11 avisa de `@parcel/watcher` e `@swc/core`; nada precisa deles). **Não** instalar `gray-matter` (aceita front matter `---js` que executa código), `next-mdx-remote`, `@next/mdx` nem `remark-*` extras.

**Decisão local (biblioteca de leitura):** o carregador lê o arquivo com `fs`, separa o front matter YAML com um separador próprio de ~15 linhas (`frontmatter.ts`) e valida com `zod`. **Renderização do MDX (etapa projetos):** `evaluate` de `@mdx-js/mdx` com `react/jsx-runtime` num Server Component, caminho verificado no protótipo; não exige plugin do Next nem alteração em `next.config.ts`.

### 4.2 Estrutura de arquivos

```text
content/
  projects/.gitkeep                 # nenhum projeto real nesta etapa
  site/pt-BR.json
  site/en.json
docs/modelo-de-conteudo.md          # como adicionar um projeto (pt-BR)
src/content/
  schema.ts                         # zod: projeto, site, tipos e constantes
  frontmatter.ts                    # splitFrontmatter, parseProjectFile, ContentError
  load.ts                           # listProjectSlugs, loadProject, loadProjects, loadSite
  shape.ts                          # diffShape (compara estrutura, inclusive arrays)
  check.ts                          # checkContent (validação cruzada, usada pelos testes)
tests/fixtures/content-valid/
  content/projects/exemplo-destaque/{pt-BR,en}.mdx
  content/projects/exemplo-secundario/{pt-BR,en}.mdx
  content/site/{pt-BR,en}.json
  public/projects/exemplo-destaque/captura.svg
tests/unit/
  content-schema.test.ts
  content-frontmatter.test.ts
  content-shape.test.ts
  content-load.test.ts
  content-check.test.ts
```

Nenhum outro arquivo é criado ou alterado, além de `package.json`, `package-lock.json`, `README.md` e do ADR-002.

### 4.3 Arquivo de projeto: `content/projects/<slug>/<pt-BR|en>.mdx`

O **slug** é o nome da pasta: `^[a-z0-9]+(-[a-z0-9]+)*$`, igual nos dois idiomas por construção (não há campo `slug`). Cada pasta tem **exatamente** `pt-BR.mdx` e `en.mdx`. O arquivo começa com front matter YAML entre duas linhas `---`, seguido do corpo MDX. Exemplo completo:

```mdx
---
title: Projeto de Exemplo
summary: Frase curta para o cartão da lista.
areas: [web, backend-dados]
type: produto
featured: true
order: 1
period:
  start: 2024
  end: 2025
stack: [TypeScript, PostgreSQL]
links:
  code: https://example.com/codigo
screenshots:
  - src: /projects/exemplo-destaque/captura.svg
    width: 1280
    height: 720
    alt: Descrição da captura para leitor de tela.
---

## Contexto e problema

Texto…
```

**Campos (todos obrigatórios, salvo onde dito). Chave desconhecida é erro em qualquer nível: o objeto de topo, `period`, `links` e cada item de `screenshots` são `z.strictObject`:**

| Campo | Tipo e regra | Traduzido? |
|---|---|---|
| `title` | texto, 1 a 80 caracteres após `trim` | **sim** |
| `summary` | texto, 1 a 280 caracteres | **sim** |
| `areas` | lista de 1 a 4 itens únicos, cada um `backend-dados` \| `web` \| `mobile` \| `dados-ia` | não |
| `type` | `produto` \| `cliente` \| `estudo` | não |
| `featured` | `true` = estudo de caso completo (tem página); `false` = só linha ou cartão na lista, sem página | não |
| `order` | inteiro ≥ 1 (menor aparece antes; empate se resolve pelo slug) | não |
| `period` | `{ start, end? }`: `start` inteiro de 2000 em diante; `end` opcional, inteiro ≥ `start`; sem `end` = em andamento | não |
| `stack` | lista de 1 ou mais textos não vazios | não |
| `links` | objeto com `code?`, `demo?` e `store?`, cada um URL `https://`; pode ser `{}` (projeto privado não tem `code`) | não |
| `screenshots` | lista (pode ser vazia, salvo `featured`) de `{ src, width, height, alt }` | só `alt` |

- `screenshots[].src` casa `^/projects/[a-z0-9-]+/[A-Za-z0-9._-]+\.(png|jpe?g|webp|avif|svg)$`; `width` e `height` são inteiros positivos (o layout reserva o espaço e evita deslocamento); `alt` é texto de 1 a 250 caracteres.
- **Regra cruzada:** `featured: true` exige `screenshots` com ao menos 1 item (critério de aceite do projeto, `BRIEFING.md` §12).
- Rótulos de área e de tipo para a tela (ex.: "Backend/dados", "Produto") **não** ficam no conteúdo: são chaves de `messages/`, criadas pela etapa projetos.

**Corpo MDX.** `featured: true`: o corpo tem **exatamente 7 títulos `##`** na raiz, nesta ordem fixa (a N-ésima seção é a N-ésima, e a etapa projetos pode ancorar por índice): contexto e problema; meu papel; decisões técnicas e o porquê (com alternativas descartadas); como foi testado; resultado e status; stack, links e capturas; o que faria diferente hoje. O texto de cada título é livre (a validação conta, não compara texto); `docs/modelo-de-conteudo.md` traz os títulos recomendados em pt-BR e en. O corpo **não** tem título `#` (o `h1` da página vem de `title`) e **não** tem `import` nem `export` (conteúdo é dado, não código). `featured: false`: o corpo é **vazio** (só espaço em branco). O corpo precisa compilar com `@mdx-js/mdx`.

**Invariantes entre idiomas.** Todos os campos marcados "não" acima, incluindo `screenshots[].src`, `width` e `height` e a ordem das listas, são **iguais** em `pt-BR.mdx` e `en.mdx`. A paridade é verificada por teste (§4.5).

### 4.4 Contratos de `src/content/`

```ts
// schema.ts
export const AREAS = ["backend-dados", "web", "mobile", "dados-ia"] as const;
export const PROJECT_TYPES = ["produto", "cliente", "estudo"] as const;
export const SECTION_COUNT = 7;
export const projectFrontmatterSchema;           // z.strictObject + regra cruzada de featured
export type ProjectFrontmatter = z.infer<typeof projectFrontmatterSchema>;
export const siteSchema;                          // §4.7
export type SiteContent = z.infer<typeof siteSchema>;
export type Project = ProjectFrontmatter & { slug: string; locale: Locale; body: string };

// frontmatter.ts
export class ContentError extends Error { file: string }   // mensagem: "<file>: <detalhe>"
export function splitFrontmatter(raw: string, file: string): { data: unknown; body: string };
export function parseProjectFile(raw: string, file: string, slug: string, locale: Locale): Project;

// load.ts   (contentDir padrão: path.join(process.cwd(), "content"))
export type ContentOptions = { contentDir?: string };
export function listProjectSlugs(opts?: ContentOptions): Promise<string[]>;                   // pastas, ordem alfabética
export function loadProject(slug: string, locale: Locale, opts?: ContentOptions): Promise<Project>;
export function loadProjects(locale: Locale, opts?: ContentOptions): Promise<Project[]>;     // ordenado por order, depois slug
export function loadSite(locale: Locale, opts?: ContentOptions): Promise<SiteContent>;

// shape.ts
export function diffShape(a: unknown, b: unknown): string[];   // caminhos onde a estrutura difere

// check.ts
export type CheckOptions = { contentDir: string; publicDir: string };
export function checkContent(opts: CheckOptions): Promise<string[]>;   // lista de problemas; vazia = ok
```

Regras do carregamento:

- **Base do caminho `file`** (em `ContentError`, em `parseProjectFile` e nas mensagens do `checkContent`): caminho relativo ao **diretório pai de `contentDir`**, com `/` como separador (também no Windows) e começando pelo nome da pasta de conteúdo, ex.: `content/projects/exemplo-destaque/en.mdx` e `content/site/en.json`. `load.ts` calcula o `file` assim; nas fixtures e nas cópias temporárias o nome da pasta continua `content`. Os testes procuram a parte estável com `toContain("projects/exemplo-destaque/en.mdx")`.
- `listProjectSlugs`: se `content/projects/` não existe, devolve `[]`; entradas que não são pasta ou cujo nome não é um slug válido (e as iniciadas por `.`) são ignoradas aqui (quem as acusa é o `checkContent`).
- `splitFrontmatter` remove BOM, troca `\r\n` por `\n`, exige que a primeira linha seja `---` e que exista uma linha `---` de fechamento; o texto entre elas passa por `yaml.parse` (erro de sintaxe, chave duplicada e resultado que não seja objeto viram `ContentError`). O corpo é o que vem depois do fechamento, sem a linha em branco inicial.
- `parseProjectFile` valida `data` com `projectFrontmatterSchema`; os erros do `zod` viram **um** `ContentError` com uma linha por problema no formato `<caminho do campo>: <mensagem>`.
- Arquivo ausente vira `ContentError` ("arquivo não existe"); `loadProjects` falha se **qualquer** projeto não carregar (falha rápida no build, nunca um projeto pela metade).
- O nome do arquivo de cada idioma é `${MESSAGES_FILE[locale]}.mdx` (projetos) ou `.json` (site).

**Nota de renderização (etapa projetos, não implementar aqui):**

```ts
const { default: Content } = await evaluate(project.body, { ...runtime, baseUrl: import.meta.url });
// runtime = import * as runtime from "react/jsx-runtime"
```

### 4.5 `checkContent`: o que valida

Devolve uma lista de textos, cada um começando com o `file` (base definida no §4.4) do arquivo ou da pasta; **não lança** por problema de conteúdo. Uma pasta de projeto que falha nos passos 1 ou 2 **não entra** nos passos 3 a 5 (sem erro em cascata). Verifica, nesta ordem:

1. `content/projects/`: só pastas com nome de slug válido (arquivos soltos e nomes iniciados por `.` são ignorados; pasta com nome inválido é problema); em cada pasta, exatamente os dois arquivos `pt-BR.mdx` e `en.mdx`: falta é problema e **qualquer outra entrada** (arquivo, subpasta, `.DS_Store`, `Thumbs.db`) é "sobra" e também é problema.
2. Cada arquivo passa por `parseProjectFile` (erros de front matter e de esquema entram um a um).
3. Os **invariantes** do §4.3 são iguais nos dois idiomas (compara a projeção sem `title`, `summary` e `screenshots[].alt`, com chaves ordenadas).
4. Corpo: `createProcessor({ format: "mdx" }).parse` e `compile` sem erro; `featured` com exatamente 7 `heading` de `depth: 2` na raiz; nenhum `depth: 1`; nenhum nó `mdxjsEsm`; `featured: false` com corpo vazio.
5. Capturas: o segundo segmento de `src` é o slug da pasta, e o arquivo existe em `publicDir` (`path.join(publicDir, src)`).
6. `content/site/`: exatamente `pt-BR.json` e `en.json`, ambos válidos por `siteSchema`; `diffShape(pt, en)` vazio; os campos não traduzíveis do site (`contact.github`, `contact.linkedin`, `contact.email`, e em `about.stack` cada `area`, `items[].name` e `items[].evidence`) são iguais nos dois; todo `evidence` aponta para um slug que existe em `content/projects/`, onde "existe" significa pasta com nome de slug válido (o mesmo conjunto de `listProjectSlugs`), mesmo que ela tenha falhado nos passos 1 ou 2. Se `contentDir`, `content/projects/` ou `content/site/` não existir, isso entra na lista como problema (com o `file` da pasta) e a função não lança.

As mensagens usam `/` como separador de caminho, também no Windows.

### 4.6 `diffShape`

`diffShape(a, b)` compara a **estrutura**, não os valores: em objetos, as chaves; em arrays, o **comprimento** e, recursivamente, cada posição; nas folhas, só o tipo (`string`, `number`, `boolean`, `null`). Devolve caminhos no estilo `about.timeline[1].title` com o motivo (`só em A`, `só em B`, `tipos diferentes`, `comprimento 2 ≠ 3`). Existe porque `flattenKeys` da 001 trata array como folha e **não deve ser alterado** (a 001 está fechada).

### 4.7 `content/site/<pt-BR|en>.json` (esquema `siteSchema`, `z.strictObject`)

```json
{
  "home": {
    "name": "…", "title": "…", "positioning": "…", "availability": "…",
    "facts": [{ "label": "…", "value": "…" }]
  },
  "about": {
    "summary": "…",
    "timeline": [{ "period": "…", "title": "…", "description": "…" }],
    "method": { "text": "…", "aiStatement": "…" },
    "stack": [{ "area": "web", "items": [{ "name": "…", "evidence": ["slug-do-projeto"] }] }]
  },
  "contact": {
    "availability": "…",
    "github": "https://github.com/MarioHBS",
    "linkedin": "https://…",
    "email": { "user": "…", "domain": "…" }
  }
}
```

- Obrigatórios (texto de 1 caractere ou mais após `trim`): `home.name`, `home.title`, `home.positioning`, `home.availability`, `about.summary`, `about.method.text`, `contact.availability`, `contact.github` (URL `https://`). Listas (`home.facts`, `about.timeline`, `about.stack`, `items`, `evidence`) podem ser vazias, exceto que cada `item` de `facts`, `timeline` e `stack` tem os campos mostrados, todos obrigatórios.
- **Opcionais:** `about.method.aiStatement` (a frase sobre IA; depende da Q-006), `contact.linkedin` (URL `https://`) e `contact.email`. O e-mail fica **dividido** em `user` e `domain` para que o endereço completo não apareça em um arquivo de conteúdo; a ofuscação e o `mailto:` são da paginas-base. A paridade é estrutural: se uma chave opcional existe em um idioma, existe no outro.
- `about.stack[].area` usa os mesmos valores de `AREAS`; `evidence` é lista de slugs.
- Este é o **mínimo para as três páginas** conforme `BRIEFING.md` §4.1, §4.3 e §4.4 e a Ficha da D-007 (rótulo e valor). A paginas-base pode estendê-lo (§6).

**Conteúdo inicial dos arquivos reais** (só fatos do `BRIEFING.md` §2, §4.1 e §4.4; é rascunho que a paginas-base revisa; dados não confirmados ficam de fora, regra "item sem data certa fica fora"):

| Campo | pt-BR | en |
|---|---|---|
| `home.name` | Mário Henrique Braga Santos | Mário Henrique Braga Santos |
| `home.title` | Desenvolvedor Full-Stack / Backend | Full-Stack / Backend Developer |
| `home.positioning` | Desenvolvedor Full-Stack / Backend júnior com TypeScript e PostgreSQL e mobile (Flutter/Android) como segundo eixo. | Junior Full-Stack / Backend developer with TypeScript and PostgreSQL, and mobile (Flutter/Android) as a second axis. |
| `home.availability` | Remoto, São Luís (MA), aberto a vagas júnior. | Remote, São Luís (MA), open to junior roles. |
| `home.facts` | `[]` | `[]` |
| `about.summary` | Desenvolvedor Full-Stack / Backend júnior, formado em Ciência da Computação pela UFMA em 2018. | Junior Full-Stack / Backend developer with a Computer Science degree from UFMA (2018). |
| `about.timeline` | `[]` | `[]` |
| `about.method.text` | Trabalho com especificação (SDD), registros de decisão (ADR) e testes. | I work with specifications (SDD), decision records (ADR) and tests. |
| `about.stack` | `[]` | `[]` |
| `contact.availability` | Remoto (Brasil ou exterior) e presencial em São Luís (MA); aberto a vagas de desenvolvedor júnior. | Remote (Brazil or abroad) and on-site in São Luís (MA); open to junior developer roles. |
| `contact.github` | `https://github.com/MarioHBS` | `https://github.com/MarioHBS` |

Sem `aiStatement`, `linkedin` nem `email` nos arquivos reais (o LinkedIn e o e-mail públicos não estão no repositório; o dono informa na paginas-base). **Não** copiar o e-mail da conta do git nem de nenhum outro lugar.

### 4.8 Fixtures (`tests/fixtures/content-valid/`)

Tudo fictício: nomes, textos e URLs (`https://example.com/...`); nenhum dado de cliente.

- `exemplo-destaque`: `featured: true`, `areas: [web, backend-dados]`, `type: produto`, `order: 1`, `period: { start: 2024, end: 2025 }`, `stack` com 2 itens, `links.code` e `links.demo`, 1 captura (`/projects/exemplo-destaque/captura.svg`, 1280×720, `alt` nos dois idiomas) e corpo com os 7 `##` (títulos recomendados do §4.3 em pt-BR e en), com um bloco de código contendo uma linha `## não conta` e um trecho em **negrito**.
- `exemplo-secundario`: `featured: false`, `areas: [mobile]`, `type: estudo`, `order: 2`, `period: { start: 2023 }`, `stack` com 1 item, `links: {}`, `screenshots: []`, corpo vazio.
- `content/site/{pt-BR,en}.json`: os valores do §4.7 **mais** os campos opcionais (`linkedin`, `email` com `domain: example.com`, `aiStatement`), 1 item em `facts`, 1 em `timeline` e 1 em `stack` com `evidence: ["exemplo-destaque"]`.
- `public/projects/exemplo-destaque/captura.svg`: um SVG de texto, válido, de poucas linhas.

### 4.9 Testes (`tests/unit/content-*.test.ts`)

Os testes que mudam arquivos copiam a fixture para um diretório temporário (`fs.mkdtempSync` em `os.tmpdir()` + `fs.cpSync`) e o removem no `afterEach`; **nunca** alteram a fixture nem `content/`. Asserções sobre mensagens de erro procuram o **caminho do campo e o arquivo** (substring), não o texto exato do `zod`.

- `content-schema`: o front matter da fixture passa; falham, cada um com o campo certo no erro: chave desconhecida no topo e dentro de `links` e de `screenshots[]` (ex.: `live:` em `links`); `areas` com valor fora do enum; `type` fora do enum; `areas` vazia ou repetida; URL `http://`; `featured: true` sem capturas; `period.end < start`; chave desconhecida em `period`; `src` fora do padrão; `title` vazio e `summary` com mais de 280 caracteres; `order: 0`. O `siteSchema` aceita a fixture e rejeita: sem `home.name`, `github` com `http://`, chave desconhecida no topo e dentro de `contact` e de um item de `timeline` (todos os objetos do site são `z.strictObject`).
- `content-frontmatter`: CRLF e BOM funcionam; arquivo sem `---` inicial, sem fechamento, YAML inválido, chave duplicada e front matter que não é objeto dão `ContentError` com o caminho do arquivo; `no` fica string.
- `content-shape`: estruturas iguais com valores diferentes dão `[]`; chave só de um lado, tipos diferentes e arrays de comprimento diferente (inclusive objetos dentro de arrays) dão o caminho certo.
- `content-load`: sobre a fixture (`contentDir` apontando para ela), `listProjectSlugs` = `["exemplo-destaque","exemplo-secundario"]`; `loadProject` devolve `Project` com `slug`, `locale` e `body` (sem o front matter) e `title` diferente por idioma; `loadProjects` vem ordenado por `order`; `loadSite` devolve os campos tipados; arquivo ausente e arquivo inválido dão `ContentError`; `loadProjects` rejeita se um projeto estiver quebrado; numa cópia temporária, sem a pasta `projects/` `listProjectSlugs` devolve `[]`, e um arquivo solto, um `.gitkeep` e uma pasta de nome inválido não aparecem no resultado.
- `content-check`: a fixture dá `[]`. **Casos negativos**, cada um sobre uma cópia temporária e cada um acusando o arquivo certo: falta `en.mdx`; arquivo extra na pasta (`fr.mdx`); slug de pasta inválido; `areas` diferente entre idiomas; `screenshots[].width` diferente; `alt` ausente num idioma; corpo com 6 e com 8 `##`; corpo com `#`; corpo com `import`; corpo com `export`; MDX malformado; `featured: false` com corpo; captura que não existe em `public/`; `src` com slug de outra pasta; `en.json` com chave a menos; `timeline` com comprimentos diferentes; `contact.github` diferente; `evidence` para slug inexistente. **Prova de que acrescentar um projeto não mexe em código:** copiar a fixture, criar uma terceira pasta só com os dois arquivos `.mdx` e verificar que `checkContent` continua `[]` e que `loadProjects` devolve 3 projetos.
- **Conteúdo real:** `checkContent({ contentDir: "content", publicDir: "public" })` devolve `[]` (com `content/projects/` vazio ele só protege o site; os negativos acima impedem que o teste seja vazio). Este teste passa a proteger cada projeto que as próximas etapas acrescentarem.

### 4.10 Documentação

`docs/modelo-de-conteudo.md` (pt-BR, passa em `npm run lint:md`; sem linha de código solta fora de bloco com linguagem): (1) onde ficam os arquivos; (2) passo a passo para adicionar um projeto (criar a pasta com os dois `.mdx`, copiar capturas para `public/projects/<slug>/`, rodar `npm test`); (3) a tabela de campos do §4.3 e quais são traduzidos; (4) os 7 títulos recomendados em pt-BR e en; (5) o que `npm test` acusa e como ler; (6) o aviso de segurança: capturas e textos de cliente só entram com autorização (Q-003) e sem dado pessoal, porque o histórico git é varrido antes de o repositório abrir (D-009); (7) `content/site`: campos e a regra de e-mail dividido. O `README.md` ganha **uma** linha que aponta para esse arquivo. **Não** criar `.sdd/documentation.json` nem outros documentos (o plano de documentação do kit ainda não foi feito; fica como nota no relatório).

### 4.11 ADR-002, Amendment 2

Acrescentar ao fim do `.sdd/decisions/ADR-002-*.md` a seção `## Amendment 2 — <data>` (a decisão D-003 **não muda**), registrando: leitura com `fs` + `yaml` + `zod`, sem `gray-matter` e sem plugin de MDX; front matter plano em cada `.mdx`, com os campos não traduzíveis duplicados e **verificados como iguais** por teste (alternativa descartada: um `meta.json` por projeto, que contrariaria os dois arquivos por projeto do ADR); `featured` = estudo de caso com 7 seções; a pasta é o slug; fixtures de teste em vez de um projeto de exemplo em `content/`; e que o registro **deixou de estar "não implementado"** (o Amendment 1 diz o contrário) e aponta para esta etapa. O `sdd-close` altera depois, no cabeçalho do ADR, `status` (`aceita` → `implementada`) e `implemented_in:`; isso é esperado e não conta como mudança do corpo.

### 4.12 Prova dentro do `next build` (descartável)

Com o carregador real pronto: criar `src/app/[locale]/smoke-content/page.tsx` (temporária; **não** usar prefixo `_`, que o Next trata como pasta privada) com `generateStaticParams` para `pt` e `en`, que chama `loadProject("exemplo-destaque", locale, { contentDir: "tests/fixtures/content-valid/content" })` e `loadSite(locale, { contentDir: ... })` e mostra `title` e o primeiro `<h2>` do corpo (via `evaluate`). Rodar `npm run build` (código 0), conferir que `out/pt/smoke-content/index.html` e `out/en/smoke-content/index.html` trazem o título de cada idioma, **apagar a pasta `smoke-content`** e rodar `npm run build` de novo. A página **não** é commitada: `git status --short` não pode mostrar `smoke-content`. A evidência vai para o `checklist.md`.

---

## 5. Acceptance criteria

See evals.md.

---

## 6. Risks / watch points

- **Esquema do site pode crescer.** A paginas-base é a dona das páginas e pode precisar de campos que o §4.7 não prevê. Ela pode **estender** `siteSchema`, os dois JSON e o teste na própria spec (campo novo obrigatório nos dois idiomas), sem anti-regressão, desde que `checkContent` continue verde. Remover ou renomear um campo já usado por uma página, sim, é mudança de contrato.
- **Campos não traduzíveis duplicados.** É o preço dos dois arquivos por projeto (ADR-002); o teste de invariantes é a única proteção. Se a duplicação virar dor com muitos projetos, o ADR-002 manda reavaliar.
- **`checkContent` passa vazio com `content/projects/` sem projeto.** Mitigado pelos casos negativos sobre a fixture (§4.9); não retirar esses testes.
- **MDX é código.** O corpo é avaliado no build: `import`/`export` são proibidos por teste, mas expressões `{...}` e HTML inline passam. O conteúdo é do próprio repositório e do dono (sem entrada de usuário), então é aceito; qualquer fonte de conteúdo externa exigiria reabrir isso.
- **Windows.** Caminhos nos testes com `path.join`; mensagens normalizadas com `/`; `.gitattributes` força LF, e `splitFrontmatter` tolera CRLF mesmo assim.
- **`process.cwd()`.** O `contentDir` padrão pressupõe `next build` e `vitest` rodando na raiz do projeto (como os scripts do `package.json` fazem); por isso `ContentOptions.contentDir` existe.
- **Dependências novas no build.** `zod`, `yaml` e `@mdx-js/mdx` entram no caminho do `next build`; o protótipo passou, e o `verify` completo é a prova final. Se `npm ci` mostrar scripts de instalação novos, **não** aprová-los e relatar.
- **`zod` já está no `package-lock.json` como dependência transitiva de desenvolvimento** (`"dev": true`, 4.6.7). `npm install zod` o promove a `dependencies` e remove essa marca: o diff do lock é esperado.
- **Herança para a paginas-base (não decidido aqui):** o Início mostra 3 destaques (`BRIEFING.md` §4.1) e existem 5 `featured`. A regra sugerida é "os 3 primeiros `featured` por `order`", e a capa do cartão é `screenshots[0]`; a paginas-base confirma.
- **Local dos testes.** O backlog previa `tests/content/**`; o `vitest.config.mts` só inclui `tests/unit/**`, então os testes ficam em `tests/unit/content-*.test.ts` (desvio deliberado).
- **Conteúdo sensível.** Nenhum dado real entra nesta etapa; as fixtures usam `example.com` e nomes fictícios.
