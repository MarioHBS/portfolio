---
id: ADR-002
status: aceita
date: 2026-11-25
stage:
decision: D-003
supersedes: []
superseded_by: []
implemented_in:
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
