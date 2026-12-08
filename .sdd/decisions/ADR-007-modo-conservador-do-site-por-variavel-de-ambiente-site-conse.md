---
id: ADR-007
status: implementada
date: 2026-11-26
stage: 003-paginas-base
decision: D-012
supersedes: []
superseded_by: []
implemented_in: 003-paginas-base
reconstructed: false
source:
---

# ADR-007 — Modo conservador do site por variável de ambiente (SITE_CONSERVATIVE_MODE)

<!-- The body is immutable once the record is accepted: an adjustment becomes an
     "Amendment N" section at the end of this file; a changed decision becomes a new
     record (`sddkit adr new --supersedes ADR-007`), and this one only changes status. -->

## Context

A Q-006 perguntava se o site teria uma versão conservadora, sem destaque à IA e ao sddkit. O dono preferiu que o padrão seja não conservador e que possa ligar e desligar o modo conservador sem mexer no código.

## Decision

Por padrão o site **não** é conservador: a página Sobre traz a frase sobre o uso de IA e o sddkit aparece em destaque. A variável de ambiente `SITE_CONSERVATIVE_MODE`, definida no painel da Vercel (por ambiente: Production e Preview), liga o modo conservador quando vale `true`; ligado, o site omite a frase sobre IA e deixa de destacar o sddkit, e o resto fica igual. A variável é lida **no build**, nos Server Components, e não tem o prefixo `NEXT_PUBLIC_`. Valor ausente ou diferente de `true` significa desligado.

Rationale: dá ao dono o controle sem mexer em conteúdo nem em código, e mantém o site 100% estático (D-001, D-011).

## Alternatives considered

- Versão conservadora fixa no código: tira o diferencial do método SDD/ADR e não deixa o dono voltar atrás sem editar conteúdo
- Decidir no navegador ou no servidor em tempo de execução: exigiria script ou backend, contra a D-001 (exportação estática) e a D-011
- Variável com prefixo NEXT_PUBLIC_: embute o valor no JavaScript do cliente sem necessidade, pois o conteúdo é montado no build

## Consequences

- Fica mais fácil: trocar entre as duas versões do site é mudar uma variável no painel e refazer o deploy; o conteúdo continua o mesmo nos dois modos, e o modo conservador só omite o que for marcado.
- Fica mais difícil: o site é estático, então a mudança **não é instantânea**: vale a partir do próximo build (redeploy na Vercel). Cada página que mostra algo ligado ao modo precisa tratar os dois casos, e os testes e2e precisam cobrir os dois builds. O mecanismo exato (que campo do conteúdo marca o que é omitido, como `about.method.aiStatement` e o destaque do sddkit) é detalhe da spec da etapa paginas-base.
- Atenção: definir a variável na Vercel é ação externa (constitution §8) e é do dono. No computador, o valor vem de `.env.local`, que o `.gitignore` já ignora; a etapa paginas-base cria um `.env.example` sem valor sensível. Quem tiver a URL do preview ou da produção vê o site no modo que estiver ligado naquele ambiente.
- Rever se: o dono quiser alternar sem redeploy, o que exigiria renderização no servidor ou no cliente e mudaria a D-001.

## Amendment 1 — 2026-12-07

- **Currículo:** o modo conservador vale também para o PDF baixado pelo site. Com a variável ligada, `/cv/` recebe a variante sem os trechos sobre IA.
- **Onde:** etapa 007-curriculo-e-github.
