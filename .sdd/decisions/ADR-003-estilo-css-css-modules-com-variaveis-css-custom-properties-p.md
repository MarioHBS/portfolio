---
id: ADR-003
status: implementada
date: 2026-11-25
stage:
decision: D-004
supersedes: []
superseded_by: []
implemented_in: 001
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

## Amendment 1 — 2026-11-26

Preenche a seção `Consequences`, que ficou com o texto do modelo na criação do registro. A decisão não muda.

**Consequências.**

- Fica mais fácil: não há runtime de estilo, e os CSS Modules funcionam no App Router com exportação estática sem registro de estilos no cliente; o tema vira troca de variáveis em `src/styles/tokens.css`, e `tests/unit/css-tokens-only.test.ts` impede cor literal, `font-family` sem token, tamanho de fonte fora de `var(--text-...)` e raio em `px` nos módulos e no `global.css`.
- Fica mais difícil: os tokens de tema escuro existem em dois blocos (`@media (prefers-color-scheme: dark)` e `[data-theme="dark"]`) que precisam ser idênticos, o que só o teste `tokens-contrast` garante; não há classes utilitárias, então todo componente novo precisa do seu `.module.css`; nomes de classe com hash dificultam seletores nos testes e2e, que devem usar papéis e atributos.
- Rever se: o número de componentes e variações crescer a ponto de o custo de escrever CSS à mão superar o de uma biblioteca utilitária, ou se a etapa vitrine-dinamica precisar de temas além de claro e escuro (então reavaliar com novo registro `--supersedes ADR-003`).
