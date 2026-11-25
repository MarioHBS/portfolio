---
id: ADR-001
status: aceita
date: 2026-11-25
stage:
decision: D-001
supersedes: []
superseded_by: []
implemented_in:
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
