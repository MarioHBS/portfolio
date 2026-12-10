# TODO — Stage 008: seo-a11y-desempenho

> Espelha `spec.md`.

## Prerequisites

- [x] Spec está `Status: locked`
- [x] Branch `etapa-008-seo-a11y-desempenho` ativa

## Tasks

- [x] 1. `site-url.ts`, `.env.example` e variáveis fixas em `build-variant.mjs` (§4.1, §4.5) — *verified by:* E-001
- [x] 2. `metadata.ts`, `generateMetadata` das páginas, raiz, 404, textos novos e ajuste do teste de terceiros (§4.2) — *verified by:* E-002, E-003, E-008
- [x] 3. `routes.ts`, `sitemap.ts`, `robots.ts` (§4.3) — *verified by:* E-004
- [x] 4. `icon.svg`, `gerar-og.mjs` e `og.png` (§4.3) — *verified by:* E-002, E-003
- [x] 5. Nome acessível dos botões de idioma e testes de acessibilidade (§4.4) — *verified by:* E-005, E-006
- [x] 6. Analytics, nota no rodapé e testes (§4.5) — *verified by:* E-008
- [x] 7. `vercel.json` e `csp.spec.ts` (§4.6) — *verified by:* E-007
- [x] 8. Lighthouse no `verify` e no CI; `README.md` (§4.7, §4.8) — *verified by:* E-009, E-017
- [x] 9. **Dono:** aprovar textos, `og.png` e ícone; rodar `conferir-conteudo` — *verified by:* E-011
- [x] 10. `npm run verify` verde — *verified by:* E-010
- [x] 11. **Dono:** conferir se as variáveis de sistema estão expostas; se não, **ação externa X0** — *verified by:* painel
  - Conferido em 2026-12-09 por print do dono: "Enable access to System Environment Variables" já marcada. X0 não foi necessária; nenhuma variável de ambiente cadastrada no projeto
- [x] 12. **Ação externa X1** (dono): ligar o Web Analytics — *verified by:* confirmação do dono
  - Ação externa (2026-12-09): painel → Analytics → Enable · executada pelo dono · evidência: resposta "ativei". A coleta só é medida no preview (§4.10)
- [x] 13. **Ação externa X2** (dono): Node 24.x — *verified by:* `vercel project inspect`
  - Ação externa (2026-12-09): painel → Node.js Version → 24.x · executada pelo dono · evidência: `vercel project inspect portfolio` mostra `Node.js Version 24.x` (antes, 26.x)
- [x] 14. **Ação externa X3** (dono): ligar ao GitHub — *verified by:* Settings → Git, `vercel ls` e `curl` da proteção
  - Ação externa (2026-12-09): painel → Settings → Git → Connect `MarioHBS/portfolio` · executada pelo dono · evidência: API do projeto (só leitura) mostra `type github`, `MarioHBS/portfolio`, `productionBranch main`, `ssoProtection all`, Node 24.x, Web Analytics ligado; `vercel ls` sem deploy novo; os 3 endereços de produção respondem 302 sem sessão
- [x] 15. **Ação externa X4:** push da branch — *verified by:* `git ls-remote`, `vercel ls`, log do build, `curl`, `gh run list` (E-012, E-016)
  - Ação externa (2026-12-10): `git push -u origin etapa-008-seo-a11y-desempenho` · pedida ao dono; o push não foi executado pelo executor, o dono informou o preview gerado · evidência: `git ls-remote` igual ao local (`1c43587`); preview `https://portfolio-idr77awhs-mariohbs-projects.vercel.app` Ready; log com `npm ci`; preview e produção 302 sem sessão; `gh run list` vazio. A linha `Co-Authored-By` não bloqueou o deploy
- [x] 16. Conferência no preview (§4.10) — *verified by:* E-013
  - 2026-12-10, pelo navegador do dono (Brave): ver cenário 4 do checklist
- [x] 17. **Dono:** conferir o preview no celular e o painel de visitas — *verified by:* E-014, E-015
  - Confirmado pelo dono em 2026-12-10 ("ok")

## Final check (before closing)

- [x] Todas as avaliações de `evals.md` resolvidas, com evidência
- [x] Ground truth conferida
- [x] Nada das etapas anteriores quebrou
