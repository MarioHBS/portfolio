---
id: ADR-001
status: implementada
date: 2026-11-25
stage:
decision: D-001
supersedes: []
superseded_by: []
implemented_in: 001
reconstructed: false
source: discovery.json
---

# ADR-001 — Framework do site: Next.js (App Router) com exportação estática e TypeScript estrito, Node 24 (.nvmrc)

<!-- The body is immutable once the record is accepted: an adjustment becomes an
     "Amendment N" section at the end of this file; a changed decision becomes a new
     record (`sddkit adr new --supersedes ADR-001`), and this one only changes status. -->

## Context

O briefing (Q-002) deixava em aberto entre Next.js estático e Astro; a escolha define i18n, testes, estilo e hospedagem de todas as etapas.

## Decision

Next.js (App Router) com exportação estática e TypeScript estrito, Node 24 (.nvmrc)

Rationale: Reaproveita a stack e a configuração de testes do Hub de Gestão de Projetos, sem curva de aprendizado; Lighthouse ≥ 90 é viável com export estático.

## Alternatives considered

- Astro: menos JavaScript no cliente e feito para conteúdo, mas framework novo, com i18n e testes a montar do zero e sem reaproveitamento do Hub

## Consequences

[What gets easier, what gets harder, and what must be revisited if the premise stops holding.]

## Amendment 1 — 2026-11-26

Preenche a seção `Consequences`, que ficou com o texto do modelo na criação do registro. A decisão não muda.

**Consequências.**

- Fica mais fácil: o site é só arquivos estáticos em `out/` (`output: "export"`, `trailingSlash: true`), sem servidor para manter, e a mesma stack, o mesmo ESLint e o mesmo Vitest do Hub de Gestão de Projetos valem aqui; o TypeScript estrito (`strict: true`) pega erro de chave e de rota antes do build.
- Fica mais difícil: não há middleware, rotas de API, imagens otimizadas em tempo de execução nem renderização no servidor, então tudo que for dinâmico (redirecionamento da raiz, tema, filtros da lista de projetos) roda no cliente; cada página exportada traz scripts inline do Next com conteúdo diferente, o que limita a CSP (ver ADR-004); o e2e precisa do site construído e de um servidor próprio (porta 3200), então `npm run verify` é mais lento que um teste de unidade.
- Rever se: a etapa vitrine-dinamica exigir dados em tempo de execução ou renderização no servidor (então reavaliar `output: "export"` com um novo registro `--supersedes ADR-001`), ou se o Next.js mudar o suporte à exportação estática; o Astro continua a alternativa mais barata se o JavaScript no cliente pesar no Lighthouse ≥ 90.
