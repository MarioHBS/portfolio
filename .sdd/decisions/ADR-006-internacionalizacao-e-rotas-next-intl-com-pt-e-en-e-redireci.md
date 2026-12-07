---
id: ADR-006
status: substituída
date: 2026-11-25
stage: 001-fundacao
decision: D-002
supersedes: []
superseded_by: [ADR-008]
implemented_in: 001
reconstructed: false
source:
---

# ADR-006 — Internacionalização e rotas: next-intl com /pt e /en e redirecionamento da raiz no cliente

<!-- The body is immutable once the record is accepted: an adjustment becomes an
     "Amendment N" section at the end of this file; a changed decision becomes a new
     record (`sddkit adr new --supersedes ADR-006`), and this one only changes status. -->

## Context

A navegação bilíngue define URLs, SEO (hreflang) e a estrutura de rotas de todas as etapas; mudar depois quebra links e exige refazer páginas. Com exportação estática não há middleware, então a detecção de idioma na raiz é feita no cliente.

## Decision

[What was decided, in one or two sentences.]

## Alternatives considered

- Idioma só por estado no cliente, sem rota por idioma: URL única, sem hreflang nem indexação por idioma
- Subdomínios por idioma: exige domínio próprio e dois deploys, sem ganho para um site pequeno

## Consequences

[What gets easier, what gets harder, and what must be revisited if the premise stops holding.]

## Amendment 1 — 2026-11-25

Completa as seções `Decision` e `Consequences`, que ficaram em branco na criação do registro, e acrescenta uma escolha feita na auditoria da etapa 001.

**Decisão.** `next-intl` com rotas `/pt/` e `/en/` (prefixo sempre presente); mensagens em `messages/pt-BR.json` e `messages/en.json`; a raiz `/` é uma página cliente que redireciona (escolha salva, depois idioma do navegador, depois pt-BR), pois a exportação estática não tem middleware. **Os caminhos são os mesmos nos dois idiomas** (`/pt/projetos/`, `/en/projetos/`, `/pt/sobre/`, `/en/sobre/`, `/pt/contato/`, `/en/contato/`); caminhos traduzidos (`/en/projects/`) ficam fora, por escolha do dono em 2026-11-25 (risco menor no export estático e nenhuma configuração extra de `pathnames`). Alternativa rejeitada nesta emenda: caminhos traduzidos com `pathnames` do `next-intl`, com URLs mais naturais em inglês e melhor SEO por idioma, ao custo de configuração, de um mapa de rotas por etapa e de um teste no export estático que não foi feito.

**Consequências.**

- Fica mais fácil: trocar de idioma só troca o prefixo, o `LanguageSwitcher` usa o mesmo `pathname`, e `canonical` e `hreflang` (etapa 007) são derivados direto da rota.
- Fica mais difícil: URLs em inglês têm palavras em português; a raiz `/` depende de JavaScript para redirecionar (sem JavaScript o visitante vê dois links); as URLs terminam em barra (`trailingSlash`), e `canonical` e `hreflang` devem seguir isso.
- Rever se: o público em inglês ou o SEO por idioma passarem a pesar mais (então criar um novo registro com `--supersedes ADR-006`), ou se o `next-intl` passar a oferecer detecção sem middleware em export estático.
