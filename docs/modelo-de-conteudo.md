# Modelo de conteúdo

O conteúdo do site vive em arquivos, não em código. Adicionar um projeto é criar arquivos em `content/` e copiar as capturas para `public/`; nenhuma linha de código muda. O que não passa pelo modelo é barrado por `npm test`.

## Onde ficam os arquivos

```text
content/
  projects/<slug>/pt-BR.mdx     # estudo de caso (ou só o cartão) em português
  projects/<slug>/en.mdx        # o mesmo projeto em inglês
  site/pt-BR.json               # textos de Início, Sobre e Contato
  site/en.json
public/projects/<slug>/         # capturas e diagramas do projeto
```

O **slug** é o nome da pasta: minúsculas, números e hífen (`k-entre-nos`). Cada pasta de projeto tem **exatamente** os dois arquivos `pt-BR.mdx` e `en.mdx`.

## Como adicionar um projeto

1. Crie `content/projects/<slug>/` com `pt-BR.mdx` e `en.mdx`. O mais fácil é copiar os dois arquivos de `tests/fixtures/content-valid/content/projects/exemplo-destaque/` e trocar o texto.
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
| `featured` | `true` = estudo de caso completo, com página; `false` = só linha ou cartão na lista | não |
| `order` | inteiro a partir de 1; o menor aparece antes | não |
| `period` | `start` (ano, de 2000 em diante) e `end` opcional; sem `end` = em andamento | não |
| `stack` | lista de tecnologias | não |
| `links` | `code`, `demo`, `store` (só `https://`); `{}` para projeto privado | não |
| `screenshots` | lista de `src`, `width`, `height` e `alt` | só `alt` |

Os campos "não traduzidos" precisam ser **iguais** nos dois arquivos; o teste acusa a diferença. Um `featured: true` exige ao menos uma captura. O `src` de cada captura é `/projects/<slug>/<arquivo>` (png, jpg, webp, avif ou svg) e o arquivo precisa existir em `public/`.

## Corpo do estudo de caso

Em `featured: true`, o corpo tem **exatamente 7 títulos `##`**, nesta ordem, sem título `#` e sem `import` nem `export`. Em `featured: false`, o corpo fica vazio. Os títulos recomendados:

| # | pt-BR | en |
| --- | --- | --- |
| 1 | Contexto e problema | Context and problem |
| 2 | Meu papel | My role |
| 3 | Decisões técnicas e o porquê | Technical decisions and why |
| 4 | Como foi testado | How it was tested |
| 5 | Resultado e status | Result and status |
| 6 | Stack, links e capturas | Stack, links and screenshots |
| 7 | O que faria diferente hoje | What I would do differently today |

O texto dos títulos é livre; a validação conta os títulos, não compara o texto.

## O que o `npm test` acusa

Cada problema começa com o arquivo, por exemplo `content/projects/x/en.mdx: o campo "areas" difere de pt-BR.mdx`. Os casos mais comuns: falta um dos dois idiomas, campo fora do modelo, número de seções diferente de 7, captura inexistente, e estrutura diferente entre `pt-BR.json` e `en.json`.

## Arquivos de `content/site`

`home` (nome, título, posicionamento, disponibilidade e a ficha resumida em pares `label`/`value`), `about` (resumo, linha do tempo, método e stack por área, com `evidence` apontando para slugs de projetos que existem) e `contact` (disponibilidade, `github`, `linkedin` opcional e `email` opcional).

O e-mail fica **dividido** em `user` e `domain`, para que o endereço completo não apareça num arquivo de conteúdo; quem monta o `mailto:` ofuscado é a página de Contato. As duas línguas precisam ter a mesma estrutura: as mesmas chaves e o mesmo número de itens em cada lista.

## Segurança

O histórico do git é varrido antes de o repositório ficar público. Por isso, capturas e textos de projeto de cliente só entram **com autorização do cliente** e sem dado pessoal de terceiros (e-mail, nome de usuário, valor de contrato). Use dados fictícios ou desfocados nas capturas. Não coloque telefone, endereço residencial nem chave de serviço em nenhum arquivo de `content/`.
