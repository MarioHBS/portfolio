---
id: ADR-003
status: aceita
date: 2026-11-25
stage:
decision: D-004
supersedes: []
superseded_by: []
implemented_in:
reconstructed: false
source: discovery.json
---

# ADR-003 — Estilo (CSS): CSS Modules, com variáveis CSS (custom properties) para os tokens de tema

<!-- The body is immutable once the record is accepted: an adjustment becomes an
     "Amendment N" section at the end of this file; a changed decision becomes a new
     record (`sddkit adr new --supersedes ADR-003`), and this one only changes status. -->

## Context

O estilo afeta todos os componentes das etapas 003 a 007 e o desempenho no celular; o briefing deixava em aberto entre styled-components, CSS Modules e Tailwind.

## Decision

CSS Modules, com variáveis CSS (custom properties) para os tokens de tema

Rationale: Sem runtime e nativo no App Router com exportação estática, o que ajuda o Lighthouse ≥ 90; os temas claro e escuro ficam como troca de variáveis.

## Alternatives considered

- styled-components: reaproveita o Hub, mas exige runtime e registro de estilos no cliente com App Router, mais JavaScript e mais atrito para desempenho
- Tailwind: produtivo e sem runtime, mas classes longas no JSX, dependência extra e menos parecido com o Hub

## Consequences

[What gets easier, what gets harder, and what must be revisited if the premise stops holding.]
