---
id: ADR-005
status: aceita
date: 2026-11-25
stage:
decision: D-007
supersedes: []
superseded_by: []
implemented_in:
reconstructed: false
source: discovery.json
---

# ADR-005 — Direção visual do MVP (design system): Direção C, Faixa azul: faixa azul cheia no topo do Início (#1f3a5f no claro, #16294A no escuro) com a frase de posicionamento, botões em pílula e a Ficha resumida ao lado (Foco, Stack, Mobile, Método, Local, Vaga); resto da página neutro, com cantos arredondados de 12 px nos cartões e capturas. Tipografia: Space Grotesk nos títulos e Inter no texto, autohospedadas no build (next/font), sem requisição ao Google Fonts em tempo de execução. Paleta clara: fundo #FFFFFF, cartão #F1F4F8, texto #0F1B2D, texto secundário #475569, acento #1F3A5F, linha #D5DCE6. Paleta escura: fundo #0A1220, cartão #111C2E, texto #E7ECF4, texto secundário #9DB0C8, acento #7FA3DB, linha #223049. Protótipo de referência: https://claude.ai/artifact/91YZbrNo7Qrvs38C8BDstt (artboard C)

<!-- The body is immutable once the record is accepted: an adjustment becomes an
     "Amendment N" section at the end of this file; a changed decision becomes a new
     record (`sddkit adr new --supersedes ADR-005`), and this one only changes status. -->

## Context

O design system afeta todas as páginas e os tokens de tema nascem na etapa 001; o dono quis escolher tema, cores e UX antes do código.

## Decision

Direção C, Faixa azul: faixa azul cheia no topo do Início (#1f3a5f no claro, #16294A no escuro) com a frase de posicionamento, botões em pílula e a Ficha resumida ao lado (Foco, Stack, Mobile, Método, Local, Vaga); resto da página neutro, com cantos arredondados de 12 px nos cartões e capturas. Tipografia: Space Grotesk nos títulos e Inter no texto, autohospedadas no build (next/font), sem requisição ao Google Fonts em tempo de execução. Paleta clara: fundo #FFFFFF, cartão #F1F4F8, texto #0F1B2D, texto secundário #475569, acento #1F3A5F, linha #D5DCE6. Paleta escura: fundo #0A1220, cartão #111C2E, texto #E7ECF4, texto secundário #9DB0C8, acento #7FA3DB, linha #223049. Protótipo de referência: https://claude.ai/artifact/91YZbrNo7Qrvs38C8BDstt (artboard C)

Rationale: Escolhida pelo dono entre três direções prototipadas no Claude Design; mantém o azul do currículo, é sóbria o bastante para o público de recrutamento e a Ficha dá a leitura em 10 segundos exigida no critério de aceite. Contrastes conferidos em AA nos dois temas.

## Alternatives considered

- Direção A, Sóbrio azul: fiel ao briefing, mas sem um elemento de destaque no topo
- Direção B, Ficha técnica: tom de documento de engenharia, com a ficha ao lado do nome e um segundo tom verde-água, mais densa e com menos presença no topo

## Consequences

[What gets easier, what gets harder, and what must be revisited if the premise stops holding.]

## Amendment 1 — 2026-11-26

Preenche a seção `Consequences`, que ficou com o texto do modelo na criação do registro. A decisão não muda.

**Consequências.**

- Fica mais fácil: paletas e tipografia estão em `src/styles/tokens.css`, e dois testes protegem a direção: `tokens-contrast` (todos os pares com contraste ≥ 4,5 nos dois temas) e `css-tokens-only` (nenhum valor visual fora dos tokens); as fontes são autohospedadas pelo `next/font` no build, e o teste do `out/` falha se houver referência a `fonts.googleapis.com` ou `fonts.gstatic.com`.
- Fica mais difícil: duas famílias de fonte somam peso de carregamento e entram na conta do Lighthouse ≥ 90; os valores hexadecimais estão duplicados neste registro e em `tokens.css`, e qualquer ajuste de cor exige mudar os dois lugares (este por emenda, já que o corpo é imutável) e passar pelo teste de contraste; a faixa azul cheia no topo do Início é o elemento de destaque, então páginas novas que a ignorarem destoam; o protótipo de referência fica numa URL externa que pode sair do ar, e a fonte de verdade passa a ser o código.
- Rever se: a etapa vitrine-dinamica pedir um visual mais chamativo (previsto na D-011), o que provavelmente vira um novo registro `--supersedes ADR-005`, ou se o contraste de uma cor nova não passar em AA nos dois temas.
