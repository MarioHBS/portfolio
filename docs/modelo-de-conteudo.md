# Modelo de conteúdo

O conteúdo do site vive em arquivos, não em código. Adicionar um projeto é criar arquivos em `content/` e copiar as capturas para `public/`; nenhuma linha de código muda. O que não passa pelo modelo é barrado por `npm test`.

## Onde ficam os arquivos

```text
content/
  projects/<slug>/pt-BR.mdx     # estudo de caso em português
  projects/<slug>/en.mdx        # o mesmo projeto em inglês
  projects/<slug>/eo.mdx        # o mesmo projeto em Esperanto
  site/pt-BR.json               # textos de Início, Sobre e Contato
  site/en.json
  site/eo.json
  cv/pt-BR.pdf                  # currículo para download
  cv/pt-BR.conservador.pdf
  cv/en.pdf
  cv/en.conservador.pdf
public/projects/<slug>/         # capturas do projeto
```

O **slug** é o nome da pasta: minúsculas, números e hífen (`meu-projeto`). Cada pasta de projeto tem **exatamente** os três arquivos `pt-BR.mdx`, `en.mdx` e `eo.mdx`.

## Como adicionar um projeto

1. Crie `content/projects/<slug>/` com `pt-BR.mdx`, `en.mdx` e `eo.mdx`. O mais fácil é copiar os três arquivos de `tests/fixtures/content-valid/content/projects/exemplo-destaque/` e trocar o texto.
2. Copie as capturas para `public/projects/<slug>/` e liste cada uma em `screenshots`.
3. Rode `npm test`. Se algo estiver fora do modelo, o teste `conteúdo real` aponta o arquivo e o campo.
4. Antes de qualquer commit, confira a seção de segurança abaixo.

## Campos do projeto (front matter)

Cada arquivo começa com um bloco YAML entre duas linhas `---`, seguido do corpo em MDX. Chave desconhecida é erro, em qualquer nível.

| Campo | O que é | Traduzido? |
| --- | --- | --- |
| `title` | nome do projeto, até 80 caracteres | sim |
| `summary` | frase curta do cartão, até 280 caracteres | sim |
| `areas` | de 1 a 4 entre `backend-dados`, `web`, `mobile`, `dados-ia` | não |
| `type` | `produto`, `cliente` ou `estudo` | não |
| `featured` | `true` = estudo de caso completo, com página; `false` = só linha de tabela na lista, sem página | não |
| `order` | inteiro a partir de 1; o menor aparece antes | não |
| `period` | `start` (ano, de 2000 em diante) e `end` opcional; sem `end` = em andamento | não |
| `stack` | lista de tecnologias | não |
| `links` | `code`, `demo`, `store` (só `https://`); `{}` para projeto privado | não |
| `screenshots` | lista de `src`, `width`, `height` e `alt` | só `alt` |
| `hideWhenConservative` | opcional; `true` omite o projeto do site no modo conservador (use no sddkit e no que destaca IA); veja "Modo conservador" | não |

Os campos "não traduzidos" precisam ser **iguais** nos três arquivos; o teste acusa a diferença. Um `featured: true` exige ao menos uma captura. O `src` de cada captura é `/projects/<slug>/<arquivo>` (png, jpg, webp, avif ou svg) e o arquivo precisa existir em `public/`.

## Corpo do estudo de caso

Em `featured: true`, o corpo tem **exatamente 7 títulos `##`**, nesta ordem, sem título `#` e sem `import` nem `export`. Antes do primeiro `##` pode haver uma introdução. Em `featured: false`, o corpo fica vazio. Os títulos recomendados:

| # | pt-BR | en | eo |
| --- | --- | --- | --- |
| 1 | Contexto e problema | Context and problem | Kunteksto kaj problemo |
| 2 | Meu papel | My role | Mia rolo |
| 3 | Decisões técnicas e o porquê | Technical decisions and why | Teknikaj decidoj kaj iliaj kialoj |
| 4 | Como foi testado | How it was tested | Kiel ĝi estis testita |
| 5 | Resultado e status | Result and status | Rezulto kaj stato |
| 6 | Stack, links e capturas | Stack, links and screenshots | Teknologioj, ligiloj kaj ekrankopioj |
| 7 | O que faria diferente hoje | What I would do differently today | Kion mi farus alie hodiaŭ |

O texto dos títulos é livre; a validação conta os títulos, não compara o texto.

## Como o estudo de caso aparece

Um projeto com `featured: true` ganha a página `/pt/projetos/<slug>/` (e `/en/projetos/<slug>/` e `/eo/projetos/<slug>/`) e um cartão na lista. A página mostra, nesta ordem:

1. o cabeçalho: título, resumo, período, tipo, áreas e os botões dos links (`code`, `demo`, `store`);
2. a introdução (o texto antes do primeiro `##`, se houver) e as 7 seções do corpo;
3. a stack e as capturas, que entram sozinhas no fim da 6ª seção.

Por isso o texto da 6ª seção **não** repete a stack nem os links.

### Capa e galeria

- **Capa do cartão:** é a **primeira** captura do projeto, recortada em proporção 16:10 e alinhada ao topo (`object-fit: cover`). Uma captura em retrato aparece só na parte de cima; escolha como primeira a tela que melhor se reconhece assim.
- **Galeria:** com todas as capturas em paisagem (ou mistas), cada uma ocupa a largura da coluna. Quando **todas** têm `height > width` (capturas de celular), a galeria passa a ter o leiaute em retrato: várias por linha, cada uma com no máximo 20 rem de largura. Não há ampliação ao clicar, carrossel nem animação.
- Cada captura em `public/projects/<slug>/` tem até 300 KB e nenhum metadado (EXIF, XMP ou bloco de texto); o `npm test` confere.

Um projeto com `featured: false` não tem página: aparece só como linha da tabela "Outros projetos", com título, resumo, stack, período e links.

## Diagramas (SVG inline)

O diagrama vai escrito no corpo, com `<Diagram title="…" caption="…">` em volta do `<svg>`:

```mdx
<Diagram title="Fluxo do pedido: o app envia à API, que grava no banco" caption="Fluxo do pedido.">
  <svg viewBox="0 0 120 40" width="120" height="40" fill="none" stroke="currentColor" strokeWidth="2">
    <rect x="2" y="2" width="50" height="30" fill="var(--accent)" />
    <text x="60" y="20" fill="currentColor" stroke="none">API</text>
  </svg>
</Diagram>
```

- O `Diagram` fica **sozinho num bloco, com linha em branco antes e depois**; no meio de um parágrafo ou de um título ele é recusado.
- `title` é obrigatório e é o nome acessível do desenho inteiro; o detalhe do diagrama deve estar também no texto da seção. `caption` é opcional.
- Atributos em camelCase, como em JSX (`viewBox`, `strokeWidth`, `className`), **sempre com texto entre aspas** (`strokeWidth="2"`, nunca entre chaves).
- Pinte com atributos de apresentação e os tokens do site: `currentColor`, `fill="var(--accent)"` e os demais acompanham o tema claro e o escuro. `style` não é permitido (a política de segurança de conteúdo da publicação poderia barrá-lo).
- Só estes elementos de desenho, e sempre dentro de um `<svg>`: `svg`, `g`, `path`, `rect`, `circle`, `ellipse`, `line`, `polyline`, `polygon`, `text`, `tspan`, `defs`, `marker`, `linearGradient`, `stop`, `title` e `desc`. O filho direto do `Diagram` é o `<svg>`.
- O texto do SVG fica numa linha (`<text x="1" y="2">Rótulo</text>`) e não há Markdown dentro do `Diagram`.
- Referência interna só como `url(#nome)` (por exemplo `markerEnd="url(#seta)"`).
- O diagrama **encolhe** para caber na largura (use `viewBox`) e precisa continuar legível a 360 px.

## O que o corpo não pode ter

- `import` ou `export`.
- Imagens (`![]()` e `<img>`): elas vão em `screenshots`, no front matter, onde o texto alternativo e o tamanho são obrigatórios.
- Elementos JSX além de `Diagram` e do desenho SVG dentro dele: nem `<a>`, `<h2>`, `<video>` ou `<script>`.
- Atributos `href`, `xlinkHref`, `src`, `style`, `dangerouslySetInnerHTML` e qualquer um começado por `on`; `url(` que não aponte para `#`; barra invertida no valor.
- Expressões `{…}`, inclusive comentários `{/* … */}`. Chaves dentro de código em linha ou em bloco são livres.
- Títulos dentro de citação, lista ou diagrama (só na raiz do corpo).
- Tabelas do GitHub (a barra vertical sairia como texto).
- Definições de link (`[x]: url`), links de referência e notas de rodapé: use `[texto](url)`.

Blocos de código largos rolam sozinhos e recebem foco pelo teclado.

## Links no corpo

- `https://…`: abre em nova aba, com o aviso para leitor de tela.
- Páginas do site, sem o prefixo de idioma: `/projetos`, `/sobre`, `/contato` e `/projetos/<slug>`. O slug precisa existir e ser destaque (`featured: true`); um projeto visível não pode linkar para um com `hideWhenConservative: true`.
- Não há link de âncora (`#x`), `mailto:`, `http://` nem caminho relativo.

## Textos da interface

Os textos que não são do conteúdo ficam em `messages/pt-BR.json`, `messages/en.json` e `messages/eo.json`, com as mesmas chaves: os rótulos dos tipos em `Types.*` (`produto`, `cliente`, `estudo`), os das áreas em `Areas.*`, os da lista (filtros, contador, tabela, período e links) em `Projects.*` e os da página do estudo de caso em `Project.*`.

## O que o `npm test` acusa

Cada problema começa com o arquivo, por exemplo `content/projects/x/en.mdx: o campo "areas" difere de pt-BR.mdx`. Os casos mais comuns: falta um dos três idiomas, campo fora do modelo, número de seções diferente de 7, construção não permitida no corpo, link para um projeto sem página, captura inexistente, e estrutura diferente entre `pt-BR.json` e os outros dois.

## Arquivos de `content/site`

`home` (nome, título, posicionamento, disponibilidade e a ficha resumida em pares `label`/`value`), `about` (resumo, linha do tempo, método e stack por área, com `evidence` apontando para slugs de projetos que existem) e `contact` (disponibilidade, `github`, `linkedin` opcional e `email` opcional).

O e-mail fica **dividido** em `user` (letras, números e `._%+-`) e `domain` (ASCII, com TLD), para que o endereço completo não apareça num arquivo de conteúdo; a página de Contato o codifica no build (`encodeEmail`) e só o navegador monta o `mailto:`. Isso protege contra coleta ingênua, não contra quem decodifica. Em exemplos de documentação use `usuario@dominio`, sem TLD. Os três idiomas precisam ter a mesma estrutura: as mesmas chaves e o mesmo número de itens em cada lista.

## Currículo em PDF

O botão do Início baixa o currículo do idioma: português em `/pt/`, inglês em `/en/` e em `/eo/`. Os PDFs ficam em `content/cv/`, e não em `public/`: o build copia para `/cv/` só a variante do modo (normal ou conservador), então a outra não tem URL.

Para atualizar:

1. Edite o texto público em `cv/Curriculo_site_PT.md` e `cv/Resume_site_EN.md`, nunca um PDF direto.
2. Gere os 4 PDFs com `npm run cv:build` (precisa de `pwsh`, `pandoc` e Chrome). O script confere os 4 e só então os copia para `content/cv/` (`_conservador` vira `.conservador`); se algo falhar, `content/cv/` não muda.
3. Rode `npm test`.
4. Leia os PDFs inteiros antes de commitar: o que entra no histórico do git fica.

A linha de contato de cada currículo leva o endereço do site no idioma dele: `https://mariohbs.vercel.app/pt/` em `Curriculo_site_PT.md` e `https://mariohbs.vercel.app/en/` em `Resume_site_EN.md`. O `npm test` exige esse link e 2 páginas em cada PDF. Se o endereço mudar, atualize os dois textos, gere os PDFs de novo e ajuste `SITE_LINKS` em `tests/unit/cv.test.ts`.

O `npm test` acusa telefone, e-mail, link `mailto:` ou `tel:`, menção a IA nas variantes conservadoras e cargo diferente do publicado no site. Ele **não** substitui a leitura. Marque com `.ia`, no texto de origem, o que a variante conservadora deve omitir.

## Esperanto

- Use as letras reais ĉ ĝ ĥ ĵ ŝ ŭ, em Unicode NFC. O sistema x (`cx`, `gx`…) e o sistema h não são aceitos.
- O `npm test` acusa valor copiado do pt-BR ou do en (em `messages/eo.json` e `content/site/eo.json`), sistema x e letra decomposta. Ele **não** confere gramática.
- Texto novo ou alterado em Esperanto passa pela revisão do dono antes de ser publicado.
- Nomes próprios, tecnologias e siglas não se traduzem. Glossário aprovado pelo dono em 2026-12-07:

| Português | Esperanto |
| --- | --- |
| Início, Projetos | Hejmo, Projektoj |
| Sobre, Contato | Pri mi, Kontakto |
| estudo de caso | kazesplorado |
| currículo | vivresumo |
| idioma | lingvo |
| tema (claro, escuro, sistema) | aspekto (hela, malhela, laŭ la sistemo) |
| pular para o conteúdo | salti al la enhavo |
| linha do tempo | kronologio |
| stack, tecnologias | teknologioj |
| desenvolvedor | programisto |
| código-fonte | fontkodo |
| demonstração | demonstraĵo |
| produto, cliente, estudo | produkto, kliento, studo |
| inteligência artificial, IA | artefarita inteligento, AI |
| assistente (de IA) | asistanto |

## Segurança

O histórico do git é varrido antes de o repositório ficar público. Por isso, capturas e textos de projeto de cliente só entram **com autorização do cliente** e sem dado pessoal de terceiros (e-mail, nome de usuário, valor de contrato). Use dados fictícios ou desfocados nas capturas. Não coloque telefone, endereço residencial nem chave de serviço em nenhum arquivo de `content/`.

## Modo conservador

O site **não** é conservador por padrão: a página Sobre traz a frase sobre o uso de IA (`about.method.aiStatement`) e os projetos aparecem normalmente. A variável de ambiente `SITE_CONSERVATIVE_MODE` liga o modo conservador quando vale `true` (depois de `trim` e minúsculas; qualquer outro valor, ou ausente, deixa desligado). Ligado, o site omite:

1. a frase sobre IA da página Sobre;
2. os projetos com `hideWhenConservative: true` (somem do Início, da lista, das páginas e das evidências da stack em Sobre).

O resto fica igual. A variável é lida **no build** (o site é estático), então mudar o valor exige novo build: na Vercel, defina `SITE_CONSERVATIVE_MODE` no painel do projeto (por ambiente) e refaça o deploy.

Para testar no computador: copie `.env.example` para `.env.local` (o git ignora esse arquivo), ajuste o valor e reinicie o `npm run dev` ou refaça o `npm run build`. Um valor definido no terminal vence o do `.env.local`. O `npm run verify` assume o modo desligado.

As capturas de um projeto oculto continuam em `public/projects/<slug>/` e acessíveis por URL, só não há link para elas; se isso importar, não as coloque em `public/`.

`SITE_CONTENT_DIR` (pasta de conteúdo alternativa) existe só para os builds de variante e para testes; não a defina na Vercel nem no `.env.local`.

## Builds de variante

O conteúdo real não exercita todos os campos opcionais (e-mail, projeto fora dos destaques, projeto de IA), então `npm run build:variants` gera três saídas além de `out/`:

- `out-fixture/` (modo normal) e `out-fixture-conservative/` (modo conservador), com o conteúdo de `tests/fixtures/content-valid/`;
- `out-conservative/`: o **conteúdo real** em modo conservador. É essa saída que prova que o site sem o sddkit e sem a frase sobre IA não cita nenhum dos dois.

Cada variante fixa a sua pasta de conteúdo (`SITE_CONTENT_DIR`) e não herda a do terminal. Os testes de build e o e2e usam essas saídas. Rode `npm run build && npm run build:variants` antes de `npm run test:e2e`.
