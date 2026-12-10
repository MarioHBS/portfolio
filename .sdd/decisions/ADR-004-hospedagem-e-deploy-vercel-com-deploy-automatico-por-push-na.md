---
id: ADR-004
status: implementada
date: 2026-11-25
stage:
decision: D-005
supersedes: []
superseded_by: []
implemented_in: 008-seo-a11y-desempenho
reconstructed: false
source: discovery.json
---

# ADR-004 — Hospedagem e deploy: Vercel, com deploy automático por push na branch principal, preview por branch e cabeçalhos de segurança (CSP, X-Content-Type-Options, Referrer-Policy) em vercel.json

<!-- The body is immutable once the record is accepted: an adjustment becomes an
     "Amendment N" section at the end of this file; a changed decision becomes a new
     record (`sddkit adr new --supersedes ADR-004`), and this one only changes status. -->

## Context

Os requisitos de segurança exigem cabeçalhos HTTP, e o repositório fica privado até a publicação final.

## Decision

Vercel, com deploy automático por push na branch principal, preview por branch e cabeçalhos de segurança (CSP, X-Content-Type-Options, Referrer-Policy) em vercel.json

Rationale: Gratuito, permite configurar de verdade os cabeçalhos HTTP exigidos nos requisitos de segurança, faz preview por branch e aceita repositório privado até a etapa 008; é o mesmo provedor do Hub.

## Alternatives considered

- GitHub Pages: gratuito e simples, mas não permite cabeçalhos HTTP (só meta tags, que cobrem menos) e exige plano pago para repositório privado
- Netlify e Cloudflare Pages: também atenderiam (cabeçalhos HTTP e repositório privado), mas não foram avaliados porque o dono já opera a Vercel no Hub; reavaliar se o plano gratuito da Vercel deixar de servir

## Consequences

[What gets easier, what gets harder, and what must be revisited if the premise stops holding.]

## Amendment 1 — 2026-11-26

Preenche a seção `Consequences`, que ficou com o texto do modelo na criação do registro. A decisão não muda. Este registro ainda não foi implementado por completo: em 2026-11-26 não existe `vercel.json`, o projeto na Vercel não está ligado ao repositório GitHub e o primeiro deploy, feito pela CLI, virou produção (divergência registrada na etapa 001).

**Consequências.**

- Fica mais fácil: o deploy de um site estático é publicar `out/`; `vercel.json` permite cabeçalhos HTTP de verdade (CSP, `X-Content-Type-Options`, `Referrer-Policy`), o que o GitHub Pages não permite; deploy por push e preview por branch dispensam publicar à mão, depois que o projeto for ligado ao repositório.
- Fica mais difícil: a CSP precisa conviver com os scripts inline que o Next.js gera por página, com conteúdo diferente em cada uma, então hash não serve e a etapa seo-a11y-desempenho decide entre `script-src 'self' 'unsafe-inline'` (com as demais diretivas rígidas) e um passo de build que gere os cabeçalhos; o primeiro deploy de um projeto na Vercel vira produção, então um preview exige o projeto ligado ao Git antes de qualquer deploy; a versão do Node do projeto na Vercel precisa ser fixada em 24.x (o `engines` do `package.json` já pede 24.x).
- Fica dependente de um serviço de terceiros: preview, domínio e cabeçalhos vivem na configuração da Vercel, fora do repositório; a configuração do projeto precisa ser conferida, não presumida.
- Rever se: o plano gratuito da Vercel deixar de servir ou mudar as regras para repositório privado e uso pessoal (reavaliar Netlify e Cloudflare Pages, que não foram avaliados), ou se o domínio próprio (Q-002) pedir outro provedor de DNS.

## Amendment 2 — 2026-12-10

Registra o endereço e a proteção da publicação (spec 009, §4.5). A decisão não muda.

- O endereço público é `mariohbs.vercel.app`, domínio de produção do projeto, com `SITE_URL` apontando para ele em Production e Preview. Um domínio próprio fica para a etapa `dominio-proprio`.
- Publicar o site é passar a Deployment Protection de "All Deployments" para "Standard Protection", depois das conferências da spec 009: o domínio de produção fica público e os previews continuam pedindo login. Para tirar o site do ar, volta-se a "All Deployments".
