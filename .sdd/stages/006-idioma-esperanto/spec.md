# Spec — Stage 006: idioma-esperanto

- **Status:** locked
- **Created:** 2026-12-04
- **Origin:** mudanca-do-cliente
- **Locked-by-audit:** round 2 · 2026-12-05 · fixed 1/6 · dismissed 0
- **Depends on:** 001, 002, 003, 004, 005 · **Enables:** curriculo-e-github, seo-a11y-desempenho, publicacao
- **Touches:**
  - paths: `src/i18n/**`, `src/app/not-found.tsx`, `src/app/(root)/page.tsx`, `src/app/[locale]/layout.tsx` (só se a medição da tarefa 2 mandar acrescentar `latin-ext` aos `subsets`), `src/components/LanguageSwitcher/**` e `src/components/Header/**` (só se o E-013 exigir ajuste de CSS), `src/content/check.ts` e `src/content/schema.ts` (só comentários e textos de mensagem que digam "dois idiomas"), `messages/**`, `content/**`, `tests/**`, `docs/modelo-de-conteudo.md`, `README.md`, `.claude/agents/conferir-conteudo.md`, `.sdd/backlog.md`
  - sequences: nenhuma
  - runtime: `dev-server`, portas 3200 a 3202 (e2e)
  - stability-sensitive: no
- **Supersedes (partially):** ADR-006 e D-002 (lista de idiomas `/pt` e `/en` passa a `/pt`, `/en` e `/eo`), D-003 e ADR-002 (arquivos por idioma ganham `eo`) e D-010 ("dois idiomas" passa a "todos os idiomas do site"). Já registrado em `CHANGELOG.md` e no ADR-008. O resto das etapas 001 a 005 não muda: o que elas entregaram continua valendo e só ganha o 3º idioma.

> Q-010 respondida pelo dono em 2026-12-04 (ver §1). A pergunta e o ADR-008 já estão na constitution.

---

## 1. Embedded context

### Relevant locked decisions

- **D-002 (emendada, ADR-008):** `next-intl` com rotas `/pt/`, `/en/` e `/eo/`, prefixo sempre presente, `pt` como padrão; caminhos iguais nos três idiomas (`/eo/projetos/`, `/eo/sobre/`, `/eo/contato/`); `trailingSlash: true`; a raiz `/` é uma página cliente que redireciona (escolha salva, depois idioma do navegador, depois pt), sem middleware.
- **D-003 (emendada):** um arquivo por projeto e por idioma, `content/projects/<slug>/{pt-BR,en,eo}.mdx`, e `content/site/{pt-BR,en,eo}.json`. Os mesmos campos invariantes entre idiomas e as mesmas 7 seções.
- **D-004, D-007:** CSS Modules só com tokens; fontes Inter e Space Grotesk autohospedadas por `next/font/google` (nenhum pedido ao Google em tempo de execução).
- **D-008, D-009, D-011:** sem scripts ou fontes de terceiros; repositório privado até `publicacao`; nada de dado pessoal novo.
- **D-010 (emendada):** Vitest, Playwright, ESLint, TypeScript estrito e markdownlint cobrem todos os idiomas do site.
- **D-012:** `SITE_CONSERVATIVE_MODE=true` omite a frase sobre IA e os projetos com `hideWhenConservative: true`; vale igual em `eo`.
- **Q-003 (limite do K Entre Nós):** o cargo de CTO só aparece na linha do tempo, com o texto que o dono declarou ter mostrado à empresa em pt e en.

### Decisões do dono (Q-010, 2026-12-04)

- **Revisão:** o dono revisa a tradução (estuda a língua). O executor escreve o rascunho e roda as checagens automáticas. A etapa só fecha com a aprovação do dono registrada.
- **Escopo:** tudo vira Esperanto (interface, Início, Sobre, Contato e os 5 estudos de caso), sem fallback para outro idioma.
- **Seletor:** botão `EO`, nome acessível "Esperanto", `lang="eo"`.
- **Detecção:** a raiz `/` reconhece `eo` entre os idiomas do navegador, pela mesma regra de hoje.
- **Letras:** letras reais ĉ ĝ ĥ ĵ ŝ ŭ; nunca o sistema x (cx, gx, hx, jx, sx, ux).

### What already exists (verificado no disco em 2026-12-04)

- `src/i18n/routing.ts`: `routing = defineRouting({ locales: ["pt", "en"], defaultLocale: "pt", localePrefix: "always" })`; `type Locale`; `HTML_LANG: Record<Locale, string>` (`pt-BR`, `en`); `MESSAGES_FILE: Record<Locale, string>` (`pt-BR`, `en`).
- `src/i18n/languages.ts`: `LANGUAGE_NAMES = { pt: "Português", en: "English" }`, sem imports, porque a raiz (cliente) não pode puxar o `next-intl`.
- `src/i18n/detect.ts`: `resolveInitialLocale({ saved, languages })` usa `routing.locales` e o subtag primário; `LOCALE_STORAGE_KEY = "locale"`. Não tem código fixo em pt/en.
- `src/i18n/request.ts`: importa `messages/${MESSAGES_FILE[locale]}.json`.
- `src/components/LanguageSwitcher/LanguageSwitcher.tsx`: percorre `routing.locales`; cada `Link` tem `lang={locale}`, `aria-label={LANGUAGE_NAMES[locale]}`, `aria-current` e o texto `locale.toUpperCase()`; `.link` tem `min-width` e `min-height` de 44 px; o Header tem `flex-wrap`.
- `src/app/[locale]/layout.tsx`, `contato`, `projetos`, `projetos/[slug]`, `sobre` e `page.tsx`: já derivam de `routing.locales` e `hasLocale`; o layout usa `HTML_LANG[locale]`.
- `src/app/(root)/page.tsx`: redireciona no cliente e, sem JavaScript, mostra **dois** links fixos (`LANGUAGE_NAMES.pt`, `LANGUAGE_NAMES.en`). `src/app/(root)/layout.tsx` e `src/app/not-found.tsx` têm `<html lang="pt-BR">`.
- `src/app/not-found.tsx`: lê `messages/pt-BR.json` e `messages/en.json` e mostra **dois** blocos `BLOCKS`, cada um com `lang`, título, texto e link `/<locale>/`.
- `src/content/check.ts`: `checkContent` deriva os arquivos esperados de `routing.locales` e `MESSAGES_FILE` (pasta de projeto só pode ter esses arquivos; o primeiro idioma, `pt`, é a base da comparação de campos invariantes, de `about.stack` e da estrutura de `content/site`). `src/content/load.ts` usa `MESSAGES_FILE[locale]` para achar os arquivos.
- Conteúdo real: 5 destaques em `content/projects/{antologias-bilo,app-60-conexao-babacu,fiado,hub-gestao-projetos,sddkit}/{pt-BR,en}.mdx`, cada um com 7 seções `##`, capturas com `alt` e, no Hub, um `Diagram` com `title`, `caption` e rótulos no SVG; `content/site/{pt-BR,en}.json` (`home`, `about` com `summary`, `timeline`, `method`, `stack`, e `contact`); `messages/{pt-BR,en}.json` (126 linhas cada).
- Fixture de teste: `tests/fixtures/content-valid/content/{projects/{exemplo-destaque,exemplo-ia,exemplo-secundario}/{pt-BR,en}.mdx,site/{pt-BR,en}.json}`.
- Testes que citam os dois idiomas: `tests/unit/messages-parity.test.ts`, `detect.test.ts`, `content-*.test.ts`, `tests/build/{output,pages,projects}.test.ts`, `tests/e2e/{i18n,layout,pages,projects,theme}.spec.ts`, `tests/e2e/variants/*.spec.ts` e `tests/e2e/helpers/real-content.ts` (o tipo `"pt-BR" | "en"`).
- Fontes (medido em `out/`, 2026-12-04): o CSS gerado contém os `@font-face` de todos os subconjuntos, inclusive `latin-ext` (`U+100-2BA`, que cobre ĉ U+109, ĝ U+11D, ĥ U+125, ĵ U+135, ŝ U+15D e ŭ U+16D), com arquivos `woff2` em `/_next/static/media/` (autohospedados). Só o subconjunto `latin` é pré-carregado (`preload`); o `latin-ext` é baixado sob demanda, quando a página usa um desses caracteres. `Intl` em Node 25.2 (ICU 77.1) reconhece `eo` (`DateTimeFormat`, `NumberFormat`, `PluralRules`); `Intl.ListFormat` não.
- Modo conservador: `scripts/build-variant.mjs` gera `out-fixture/`, `out-fixture-conservative/` e `out-conservative/`; os testes de build varrem `html`, `txt` e `js` por `sddkit`, `Protocolo-SDD` e a frase sobre IA.
- Subagente `conferir-conteudo` (`.claude/agents/conferir-conteudo.md`), só de leitura; a seção 1 dele ("Paridade entre os idiomas") compara o par pt-BR e en.

### Logical links

- Consome: o modelo de conteúdo (002), as páginas (003), os projetos (004) e o conteúdo final conferido (005), que é o que se traduz.
- Entrega: o idioma `eo` completo e testado. `curriculo-e-github` (PDF do currículo) e `seo-a11y-desempenho` (`hreflang`, `canonical`, sitemap, Open Graph) passam a incluir `eo` (§4.6, tarefa 14).

---

## 2. Stage goal

Entregar o Esperanto como 3º idioma completo do site (`/eo/`): interface, Início, Sobre, Contato e os 5 estudos de caso, com as mesmas chaves, campos e seções de pt-BR e en, provado nos modos normal e conservador, e revisado e aprovado pelo dono.

---

## 3. Scope

### Included

- `eo` em `routing.locales`, `HTML_LANG`, `MESSAGES_FILE` e `LANGUAGE_NAMES`; raiz `/`, 404 estático e seletor com três idiomas.
- `messages/eo.json`, `content/site/eo.json` e `content/projects/<slug>/eo.mdx` dos 5 destaques.
- Fixture de teste e testes (unitários, build e e2e) estendidos a `eo`, derivando os idiomas de `routing.locales` sempre que possível.
- Três testes novos: cópia sem tradução, ortografia (sem sistema x) e fonte com as letras do Esperanto.
- Glossário (§4.3), `docs/modelo-de-conteudo.md`, `README.md` e `conferir-conteudo` com três idiomas.
- Linhas "incluir `eo`" nas seções de `curriculo-e-github` e `seo-a11y-desempenho` do `.sdd/backlog.md`.
- Revisão do dono em duas rodadas (A: glossário, interface e site; B: os 5 estudos de caso).

**Frozen-scope gate:** com a spec travada, trabalho novo vira outra etapa ou emenda registrada.

### Emenda 1 (2026-12-07)

- **Origin:** defeito relatado pelo dono durante a implementação (aviso "Encountered a script tag" no console, ao abrir `/eo/` antes de a rota existir).
- **Motivo:** a mesma causa (o `theme-init.js` não roda quando o React recria o `<html>` no navegador) fazia a troca de idioma apagar o tema escolhido, também no site gerado. Afeta o que esta etapa testa, a troca entre os três idiomas.
- **Incluído:** componente `ThemeScript` usado pelos dois layouts e pelo 404; `ThemeToggle` reaplica a escolha salva ao montar; um caso e2e em `theme.spec.ts` (E-020).
- **Touches a mais:** `src/components/ThemeScript/**`, `src/components/ThemeToggle/**`, `src/app/(root)/layout.tsx`.
- Sem nova rodada do `sdd-audit`: correção de defeito, sem mudança no desenho do Esperanto.

### Explicitly out of scope (do not do in this stage)

- PDF do currículo em `eo`, `hreflang`, `canonical`, sitemap e Open Graph em `eo`: etapas `curriculo-e-github` e `seo-a11y-desempenho` (só se registra a tarefa no backlog delas).
- Caminhos traduzidos (`/eo/projektoj/`): fora, como no ADR-006.
- Fallback entre idiomas, seletor com bandeira ou símbolo, mudança de fonte, de tokens ou de leiaute além do que o seletor com três botões exigir.
- Qualquer ação externa do §8 da constitution: nenhum push, deploy, mudança na Vercel, DNS ou visibilidade de repositório. O que for para `develop` é local; promover a `main` só quando o dono pedir.
- Conteúdo novo: o `eo` traduz o texto já conferido da 005, sem acrescentar fato, número, data ou projeto.

---

## 4. Technical detail (already decided)

### 4.1 Núcleo de idioma

Mudanças de código, todas pequenas (o tipo `Locale` derivado de `routing.locales` faz o `tsc` apontar o que faltar):

| Arquivo | Mudança |
|---|---|
| `src/i18n/routing.ts` | `locales: ["pt", "en", "eo"]` (a ordem importa: `pt` continua o primeiro, base das comparações do `checkContent`); `HTML_LANG.eo = "eo"`; `MESSAGES_FILE.eo = "eo"` |
| `src/i18n/languages.ts` | `LANGUAGE_NAMES = { pt: "Português", en: "English", eo: "Esperanto" }` |
| `src/i18n/detect.ts` | nenhuma mudança de código (já usa `routing.locales`); só testes |
| `src/i18n/request.ts` | nenhuma mudança (`messages/${MESSAGES_FILE[locale]}.json`) |
| `src/app/(root)/page.tsx` | terceiro link `/eo/` com `LANGUAGE_NAMES.eo`, separado por `·`; o redirecionamento não muda |
| `src/app/not-found.tsx` | (depende do `messages/eo.json` da tarefa 3) importa `messages/eo.json` e acrescenta o bloco `{ locale: "eo", messages: eo.NotFound }`; o comentário passa de "os dois idiomas" a "os idiomas do site"; `<html lang="pt-BR">` não muda |
| `LanguageSwitcher` | nenhuma mudança de código: três `Link`, texto `EO`, `aria-label="Esperanto"`, `lang="eo"`. O CSS não muda se o Header ainda quebrar linha a 360 px (E-013) |
| `src/content/check.ts`, `load.ts` | sem mudança de lógica; revisar só textos de mensagem que digam "os dois" (`grep` "dois" em `src/`) |

Antes de escrever código, o executor lê o que o Next 16 diz sobre as APIs usadas (`generateStaticParams`, `not-found`, `next/font`) em `node_modules/next/dist/docs/`, como o `AGENTS.md` manda; nenhuma API nova entra, mas a leitura confirma que nada mudou.

### 4.2 Letras e fonte

- O texto em `eo` usa as letras reais ĉ ĝ ĥ ĵ ŝ ŭ (e as maiúsculas). Proibido o sistema x (`cx`, `gx`, `hx`, `jx`, `sx`, `ux`) e o sistema h.
- `next/font` não muda (`subsets: ["latin"]` em Inter e Space Grotesk). Medido: os `@font-face` do `latin-ext` já estão no CSS, autohospedados. Consequência: na primeira vez que uma página `eo` usa uma dessas letras, o navegador baixa o `woff2` do `latin-ext` (mesma origem), sem `preload`. Isso pode causar uma troca de fonte visível por instantes; a tarefa 2 mede e decide. Método: em `out/` servido, abrir uma página `pt` já existente, inserir num `h1` (Space Grotesk) e num `p` (Inter) o texto "ĉ ĝ ĥ ĵ ŝ ŭ Ĉ Ĝ Ĥ Ĵ Ŝ Ŭ" (em NFC, ver §4.5), esperar `document.fonts.ready` e conferir (a) quais `FontFace` carregaram e de que URL e (b) a cobertura de cada um dos 12 caracteres, por `FontFace.load(texto)` ou por medição em `canvas` contra a fonte de fallback. Resultado:
  - se o glifo sai da fonte própria e sem pedido a terceiros, não muda nada e a medição vai para `checklist.md`;
  - se sai de fonte de fallback, acrescentar `"latin-ext"` aos `subsets` do layout e registrar a mudança no `report.md`.
- Os testes de contraste e de tokens não mudam.

### 4.3 Glossário proposto (o dono corrige na rodada A)

Termos que se repetem na interface e nos textos; o executor usa estes e, para o resto, propõe e o dono revisa.

| Português | Esperanto proposto | Observação |
|---|---|---|
| Início | Hejmo | página inicial |
| Projetos | Projektoj | |
| Sobre | Pri mi | página Sobre |
| Contato | Kontakto | |
| estudo de caso | kazesplorado | |
| currículo | vivresumo | |
| idioma | lingvo | rótulo do seletor |
| tema (claro, escuro, sistema) | aspekto (hela, malhela, laŭ la sistemo) | |
| pular para o conteúdo | salti al la enhavo | |
| linha do tempo | kronologio | |
| stack, tecnologias | teknologioj | |
| desenvolvedor | programisto | |
| código-fonte | fontkodo | |
| demonstração | demonstraĵo | |
| produto, cliente, estudo | produkto, kliento, studo | rótulos de `Types.*` |
| inteligência artificial, IA | artefarita inteligento, AI | só na frase sobre IA (D-012); entra nos termos proibidos do modo conservador (§4.5) |
| assistente (de IA) | asistanto | idem |

Nomes próprios (Mário Henrique Braga Santos, projetos, empresas, tecnologias como Flutter, Next.js, PostgreSQL) e siglas (RLS, CTO) não se traduzem. Citações literais de código ou de interface de terceiros ficam como no original.

### 4.4 Catálogos e conteúdo

- `messages/eo.json`: as mesmas chaves de `messages/pt-BR.json`, nenhuma a mais, nenhuma vazia. A fonte da tradução é o pt-BR, conferido com o en.
- `content/site/eo.json`: mesma estrutura de `content/site/pt-BR.json`. Invariantes iguais nos três: `contact.github`, `contact.linkedin`, `contact.email`, `about.stack` (nome de cada item e evidência).
- `content/projects/<slug>/eo.mdx` (5 destaques): front matter com os mesmos campos invariantes de pt-BR (`areas`, `type`, `featured`, `order`, `period`, `stack`, `links`, `hideWhenConservative` e `src`, `width`, `height` das capturas); `title`, `summary` e `alt` traduzidos (o nome do projeto não); corpo com exatamente 7 `##`, de 250 a 600 palavras, contadas como o `content-real.test.ts:42` conta (corpo sem o `<Diagram>` e sem `alt`; medido em 2026-12-04, pt / en: Biló 549 / 560, Fiado 501 / 507, sddkit 454 / 437, App 60+ 443 / 449, Hub 425 / 399, então **o Biló é o que mais arrisca estourar em `eo`**); limites do esquema que `eo` também obedece (`src/content/schema.ts:56-90`): `title` até 80 caracteres, `summary` até 280 e cada `alt` até 250 (o maior `alt` do Biló em en tem 220); `Diagram` do Hub com `title`, `caption` e rótulos do SVG em `eo`.
- A ordem de tradução dos 5 projetos é a da `todo.md` (o Biló primeiro, por ser o que mais arrisca o teto de palavras); cada um passa por `conferir-conteudo` antes de seguir.
- A entrada do cargo de CTO existe já na tarefa 5, porque `checkContent` exige a mesma quantidade de itens da linha do tempo nos três idiomas; por isso o dono a vê na rodada A.
- A entrada do cargo de CTO do K Entre Nós na linha do tempo em `eo` diz exatamente o mesmo que o texto que o dono mostrou à empresa em pt e en, sem nada além (E-012).
- A frase sobre IA da página Sobre existe em `eo` e some no modo conservador, como nos outros idiomas.

### 4.5 Testes

Princípio: nenhum teste fixa o par pt/en; onde for possível, itera `routing.locales`. Os testes que falharem ao mudar `routing.locales` (rodar `npm test` logo após a tarefa 4) são o mapa do que atualizar.

- **Guardas vermelhas de propósito.** Assim que `eo` entra em `routing.locales`, ficam vermelhos até existirem os 5 `eo.mdx` (ao fim da tarefa 12): `checkContent` sobre o `content/` real (`content-check.test.ts:358`), `content-real.test.ts`, `loadProjects("eo")` e `npm run build` (`generateStaticParams` por idioma). Por isso as tarefas 9 a 12 se verificam por arquivo de teste (`npx vitest run tests/unit/eo-*.test.ts` e os testes de fixture) e por um teste filtrado de contagem e de limites que usa `loadProject(slug, "eo")` do projeto da tarefa (`npx vitest run tests/unit/content-real.test.ts -t <slug>`, ou um teste novo equivalente se o filtro não alcançar), não por `npm test` inteiro; o `npm test` inteiro e o `verify` só valem ao fim da tarefa 12.
- `tests/unit/messages-parity.test.ts`: os três catálogos têm as mesmas chaves e nenhum valor vazio.
- `tests/unit/detect.test.ts`: `eo` salvo vence o navegador; `eo` e `eo-XX` do navegador viram `eo`; primeiro idioma suportado da lista; idioma sem suporte continua caindo em `pt`.
- **Novo** `tests/unit/eo-untranslated.test.ts` (os dois testes novos leem só os arquivos `eo` que já existem; a presença de todos é exigida por `checkContent` e `content-real`): nenhum valor de `messages/eo.json` nem de `content/site/eo.json` é igual ao mesmo valor de pt-BR ou de en, exceto: (a) os caminhos invariantes de `siteInvariants` (`check.ts`, `contact.*` e `about.stack`), pulados por regra; (b) a lista explícita de exceções do próprio arquivo, só de termos técnicos e placeholders (por exemplo `Web`, `Mobile`, `GitHub`, `LinkedIn`, `© {year} {name}`, `{start}–{end}`), cada uma com um comentário com o motivo. A lista nasce do que o teste acusar na tarefa 3 e é a menor possível.
- **Novo** `tests/unit/eo-orthography.test.ts`: em `messages/eo.json`, `content/site/eo.json` e no corpo e nos campos de texto dos `eo.mdx` (sem blocos de código, URLs nem nomes de tecnologia), nenhuma palavra contém `cx`, `gx`, `hx`, `jx`, `sx` ou `ux`, salvo a lista de exceções do arquivo (por exemplo `UX`, `Linux`), cada uma com o motivo. O mesmo teste exige que cada arquivo `eo` esteja em Unicode NFC (`texto === texto.normalize("NFC")`), porque ĉ digitado como `c` + U+0302 cai fora das faixas de fonte medidas. O sistema h (`ch`, `gh`…) não se mecaniza sem falso positivo e fica por conta da revisão do dono, como a gramática.
- `tests/unit/content-*.test.ts` e a fixture: `exemplo-destaque`, `exemplo-ia` e `exemplo-secundario` ganham `eo.mdx` e `content/site/eo.json` ganha a fixture; `helpers/content-tree.ts` (`makeTree`) só copia a fixture, então os laços de dois arquivos que montam árvores estão nos próprios testes e passam a iterar `routing.locales`: `content-check.test.ts:153,165,326`, `content-load.test.ts:97` e `content-schema.test.ts:29,87`. Cobrir: faltar o `eo.mdx` de um projeto, `eo` com campo invariante diferente e `eo.json` com estrutura diferente, cada um acusado por `checkContent`.
- `tests/unit/content-real.test.ts`: exige os 5 `eo.mdx` e o `eo.json`, a contagem de palavras e a varredura do K Entre Nós em `eo` também. **Termos de IA em `eo`:** as expressões de termos proibidos (`content-real.test.ts:164`, `/\b(IA|AI)\b|Claude|assistente|assistant/`, e a varredura de `messages/` logo abaixo; `tests/build/projects.test.ts:47-51`) são só de pt e en; a varredura de `content/` (site e projetos que não são o sddkit) ganha os termos do glossário (`artefarita inteligento`, `AI`, `asistanto`, `Claude`), e a de `messages/` ganha só `asistanto` e `Claude`, porque `messages/` guarda o rótulo legítimo da área "Dados/IA" ("Data/AI" em en), que `AI` derrubaria; assim um `eo.mdx` dos projetos que não são o sddkit, ou o `eo.json`, não fale de IA sem que o teste acuse; provar com uma mutação (E-018).
- `tests/build/*.test.ts`: os casos fixados em pt/en ganham `eo`: `pages.test.ts:10-11` (`REAL_AI`, `FIXTURE_AI` com a frase de IA em `eo`) e `:40,51,98` (Sobre, Contato e `mailto:` sem e-mail em claro), `projects.test.ts:8-11,47-51` e `output.test.ts:37-38` (`lang`). `out/eo/` tem Início, Projetos, os 5 estudos de caso, Sobre e Contato, com `lang="eo"`; `out-conservative/eo/` e `out-fixture-conservative/eo/` não citam `sddkit`, `Protocolo-SDD` nem a frase sobre IA (a de `eo` inclusive); o `404.html` (único, na raiz de cada saída) lista os três idiomas.
- `tests/e2e/*.spec.ts`: `tests/e2e/helpers/real-content.ts` passa a aceitar `"eo"`; os rótulos de `eo` esperados pelos testes (por exemplo o `h1` de Projetos) são lidos de `messages/eo.json`, não escritos no teste, porque o dono pode mudar o glossário na rodada A; casos novos em `i18n.spec.ts` (abaixo) e onde o par estiver fixo: `layout.spec.ts:3-15`, `pages.spec.ts:143-152`, `projects.spec.ts:6-7,77-88`, `i18n.spec.ts:83` e `variants/*.spec.ts`.

Casos e2e novos (`tests/e2e/i18n.spec.ts`):

- raiz com navegador `eo` termina em `/eo/`; escolha salva `eo` vence o navegador pt-BR (se o `locale: "eo"` do Playwright não reproduzir `navigator.languages`, usar `addInitScript` para fixar `navigator.languages`);
- trocar de pt para eo preserva a rota (`/pt/projetos/` → `/eo/projetos/`) e salva `eo`; o `h1` fica "Projektoj";
- `<html lang="eo">` em `/eo/`; o link "Esperanto" do Header tem `lang="eo"`, `aria-current="true"` e o texto `EO`;
- o alvo de cada um dos três links do seletor tem ao menos 44 × 44 px;
- `/xx/` (404) mostra links para `/pt/`, `/en/` e `/eo/`;
- a raiz sem JavaScript traz os três links (verificar no HTML estático de `out/index.html`, teste de build);
- fonte (E-010): em `/eo/` com um texto que contém ĉĝĥĵŝŭ, depois de `document.fonts.ready`, existe uma `FontFace` carregada de Inter (texto do corpo) e uma de Space Grotesk (num `h1`/`h2`, onde ela é usada) cuja faixa inclui `U+100-2BA`, e nenhuma requisição saiu para outra origem; a cobertura de cada um dos 6 glifos é a da medição da tarefa 2;
- a 360 px, sem rolagem horizontal em Início, Projetos, os 5 estudos de caso, Sobre e Contato em `eo` (estender os blocos que já fazem isso em `layout.spec.ts`, `pages.spec.ts` e `projects.spec.ts`), e as caixas (`boundingBox`) dos links de navegação, dos três idiomas e do botão de tema do Header não se cruzam;
- em `/eo/projetos/` a contagem de projetos (`Projects.count`, plural ICU renderizado no cliente) aparece certa no Chromium, para fechar o `Intl.PluralRules("eo")`, que só foi conferido no Node.

### 4.6 Documentação e backlog

- `docs/modelo-de-conteudo.md`: estrutura de pastas e "exatamente os dois arquivos" passam a três (`pt-BR.mdx`, `en.mdx`, `eo.mdx`); a tabela das 7 seções ganha a coluna `eo`; as mensagens citam `messages/eo.json`; o aviso de problemas fala de três idiomas; seção nova curta "Esperanto": letras reais, glossário (link para esta spec ou cópia do §4.3) e a regra de revisão pelo dono.
- Frases que ficam erradas e entram na mesma tarefa: `docs/modelo-de-conteudo.md:20` ("copiar os dois arquivos"), `:43` ("iguais nos dois arquivos") e `:63` (cita só `/en/projetos/`); `.claude/agents/conferir-conteudo.md:58`; o comentário de `src/content/schema.ts:40`; `src/app/(root)/page.tsx:22`.
- Constitution e lentes (já feitas na especificação): §1 (visão e definição de pronto), §2, Rationale do D-010 e `.sdd/audit-lenses.md` passam a falar de todos os idiomas do site; o ADR-002 ganha o Amendment 5.
- `README.md`: "bilíngue (pt-BR e en)" passa a "em três idiomas (pt-BR, en e Esperanto)".
- `.claude/agents/conferir-conteudo.md`: a seção 1 compara pt-BR, en e eo (cada `eo` contra o pt-BR e contra o en), e a descrição cita os três; o agente continua só de leitura. A alteração é só de texto e acontece **antes** de o agente ser usado como gate (tarefa 8). Se a definição só valer depois de recarregar a sessão do Claude Code, o executor pede isso ao dono.
- `.sdd/backlog.md`: em `curriculo-e-github` entra "PDF do currículo também em `eo` (decidir com o dono se há versão em Esperanto)"; em `seo-a11y-desempenho` entra "`hreflang`, `canonical`, Open Graph e sitemap incluem `eo`". A seção `idioma-esperanto` do backlog é **removida** quando a spec for travada, para não ser implementada duas vezes.

### 4.7 Revisão do dono

- **Glossário primeiro:** o dono aprova ou corrige o §4.3 antes de qualquer tradução (pré-requisito do todo).
- **Rodada A** (antes de traduzir os estudos de caso): `messages/eo.json` e `content/site/eo.json`, incluindo a entrada do K Entre Nós da linha do tempo (o dono confirma que é a tradução fiel do texto aprovado, E-012). O executor entrega os arquivos e uma lista curta das escolhas duvidosas; o dono corrige ou diz "ok".
- **Rodada B** (fim): os 5 `eo.mdx`. Mesmo formato.
- A aprovação do dono, com a data e os arquivos cobertos, é registrada em `checklist.md` (E-016). O executor aplica as correções do dono e roda de novo `npm test` e `conferir-conteudo`.
- Sem a rodada B aprovada a etapa não fecha. Até `publicacao` o repositório é privado e nada vai ao ar, então o Esperanto sem revisão nunca fica público por esta etapa.
- O que o executor **não** garante: que o Esperanto está correto. As checagens automáticas pegam chave faltando, cópia sem tradução e sistema x; elas não pegam gramática. Quem decide a qualidade é o dono.

### Contracts / interfaces

- Rotas: `/pt/…`, `/en/…`, `/eo/…`, todas com barra final; mesmos caminhos nos três idiomas; `/` redireciona no cliente.
- `Locale = "pt" | "en" | "eo"`; `HTML_LANG.eo = "eo"`; `MESSAGES_FILE.eo = "eo"`; `LANGUAGE_NAMES.eo = "Esperanto"`.
- Chave do `localStorage`: `locale`, com valor `pt`, `en` ou `eo` (valor desconhecido é ignorado, como hoje).
- Arquivos: `messages/eo.json`, `content/site/eo.json`, `content/projects/<slug>/eo.mdx`.

---

## 5. Acceptance criteria

See evals.md.

---

## 6. Risks / watch points

- **Qualidade da tradução.** O executor não substitui um falante. Mitigação: duas rodadas de revisão do dono, glossário antes de traduzir, testes de cópia sem tradução e de ortografia; o conferente `conferir-conteudo` cobre sentido, sigilo e veracidade, não gramática.
- **Fonte do `latin-ext` sem `preload`.** O glifo vem da fonte própria, mas só depois de um pedido extra; pode haver troca de fonte visível e um pequeno custo no Lighthouse de `seo-a11y-desempenho`. A tarefa 2 mede; se a medição mostrar fallback, usar `subsets: ["latin", "latin-ext"]` (isso pré-carrega mais um arquivo em todos os idiomas, custo que só se paga se a medição obrigar).
- **Limite de 250 a 600 palavras e de `alt`, `summary` e `title`.** O Esperanto costuma sair um pouco mais longo que o inglês, e o Biló (en: 560 palavras, `alt` de 220 caracteres) é o que arrisca. Se um `eo.mdx` passar do limite, encurtar o texto em `eo` sem perder sentido (nunca subir o limite sem registro no `report.md`).
- **K Entre Nós.** O dono mostrou à empresa o texto em pt e en, não em `eo`. A versão em `eo` só pode ser a tradução fiel dessa entrada; o dono confirma na rodada A (E-012).
- **Nome acessível do botão (WCAG 2.5.3, Label in Name).** O texto visível `EO` não está contido no nome acessível "Esperanto" (o mesmo já vale para `PT` e "Português"; `EN` está em "English"). O dono escolheu "Esperanto" em 2026-12-04. Fica registrado como exceção conhecida no `report.md`; a alternativa, se o dono preferir, é `aria-label` "Esperanto (EO)" (muda `LANGUAGE_NAMES.eo` e o teste que procura o link pelo nome).
- **Leitores de tela e `lang="eo"`.** Nem todo leitor de tela tem voz em Esperanto; o atributo `lang` correto continua a prática recomendada e não é mudado por isso. Fica registrado como limitação, sem ação.
- **Etapas futuras.** `hreflang`, `canonical`, sitemap, Open Graph e PDF do currículo deixam de ser "dois idiomas": as linhas do backlog (§4.6) garantem que `eo` não seja esquecido.
- **Testes pelo par pt/en.** Os que fixam o par falham de propósito quando `eo` entra em `routing.locales`: isso é o mapa do trabalho, não regressão.
- **Ambiente.** O `npm run verify` deve rodar em Node 24 (fnm) e de `P:\` maiúsculo; a 005 rodou em Node 25.2 e registrou a divergência. Se de novo não houver Node 24, registrar de novo.

### To measure before implementing

| Measurement | Owner | When | Outcome |
|-------------|-------|------|---------|
| ĉ ĝ ĥ ĵ ŝ ŭ saem de Inter e Space Grotesk (arquivo `latin-ext` da mesma origem), não de fonte de fallback, e sem pedido a terceiros; se saírem de fallback, o design muda para `subsets: ["latin", "latin-ext"]` | executor | tarefa 2, antes de traduzir | 2026-12-07: os 12 caracteres saem de Inter e Space Grotesk, mesma origem; `subsets` não muda (`checklist.md`, Scenario 1) |
| Como `content-real.test.ts` conta as palavras de cada `.mdx` e quanto cada projeto está do teto de 600 | auditor, 2026-12-04 | feito na especificação | corpo sem `<Diagram>` e sem `alt` (`content-real.test.ts:42`); pt / en: Biló 549 / 560, Fiado 501 / 507, sddkit 454 / 437, App 60+ 443 / 449, Hub 425 / 399; o risco é o Biló |
| O `locale: "eo"` do Playwright reproduz `navigator.languages = ["eo"]` no Chromium do projeto, e `Intl.PluralRules("eo")` funciona nele | executor | tarefa 4 | a preencher |
