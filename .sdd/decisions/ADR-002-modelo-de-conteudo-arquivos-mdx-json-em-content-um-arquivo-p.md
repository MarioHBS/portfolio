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
