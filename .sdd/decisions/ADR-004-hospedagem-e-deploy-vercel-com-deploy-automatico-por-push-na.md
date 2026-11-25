---
id: ADR-004
status: aceita
date: 2026-11-25
stage:
decision: D-005
supersedes: []
superseded_by: []
implemented_in:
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
