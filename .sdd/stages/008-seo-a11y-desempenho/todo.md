# TODO — Stage 008: seo-a11y-desempenho

> Espelha `spec.md`.

## Prerequisites

- [x] Spec está `Status: locked`
- [x] Branch `etapa-008-seo-a11y-desempenho` ativa

## Tasks

- [ ] 1. `site-url.ts`, `.env.example` e variáveis fixas em `build-variant.mjs` (§4.1, §4.5) — *verified by:* E-001
- [ ] 2. `metadata.ts`, `generateMetadata` das páginas, raiz, 404, textos novos e ajuste do teste de terceiros (§4.2) — *verified by:* E-002, E-003, E-008
- [ ] 3. `routes.ts`, `sitemap.ts`, `robots.ts` (§4.3) — *verified by:* E-004
- [ ] 4. `icon.svg`, `gerar-og.mjs` e `og.png` (§4.3) — *verified by:* E-002, E-003
- [ ] 5. Nome acessível dos botões de idioma e testes de acessibilidade (§4.4) — *verified by:* E-005, E-006
- [ ] 6. Analytics, nota no rodapé e testes (§4.5) — *verified by:* E-008
- [ ] 7. `vercel.json` e `csp.spec.ts` (§4.6) — *verified by:* E-007
- [ ] 8. Lighthouse no `verify` e no CI; `README.md` (§4.7, §4.8) — *verified by:* E-009, E-017
- [ ] 9. **Dono:** aprovar textos, `og.png` e ícone; rodar `conferir-conteudo` — *verified by:* E-011
- [ ] 10. `npm run verify` verde — *verified by:* E-010
- [ ] 11. **Dono:** conferir se as variáveis de sistema estão expostas; se não, **ação externa X0** — *verified by:* painel
- [ ] 12. **Ação externa X1** (dono): ligar o Web Analytics — *verified by:* confirmação do dono
- [ ] 13. **Ação externa X2** (dono): Node 24.x — *verified by:* `vercel project inspect`
- [ ] 14. **Ação externa X3** (dono): ligar ao GitHub — *verified by:* Settings → Git, `vercel ls` e `curl` da proteção
- [ ] 15. **Ação externa X4:** push da branch — *verified by:* `git ls-remote`, `vercel ls`, log do build, `curl`, `gh run list` (E-012, E-016)
- [ ] 16. Conferência no preview (§4.10) — *verified by:* E-013
- [ ] 17. **Dono:** conferir o preview no celular e o painel de visitas — *verified by:* E-014, E-015

## Final check (before closing)

- [ ] Todas as avaliações de `evals.md` resolvidas, com evidência
- [ ] Ground truth conferida
- [ ] Nada das etapas anteriores quebrou
