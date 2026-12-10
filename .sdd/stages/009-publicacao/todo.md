# TODO — Stage 009: publicacao

> Espelha `spec.md`.

## Prerequisites

- [ ] Spec está `Status: locked`
- [ ] Branch `etapa-009-publicacao` ativa
- [ ] Etapa 008 mesclada na `develop`

## Tasks

- [ ] 1. **Dono, ação externa X1:** adicionar `mariohbs.vercel.app` (§4.6) — *verified by:* E-001
- [ ] 2. **Dono, ação externa X2:** `SITE_URL` na Vercel (§4.6) — *verified by:* nomes das variáveis no painel; efeito medido na tarefa 8 (E-002)
- [ ] 3. `LH_BASE_URL` em `lighthouserc.cjs`, provado contra um servidor local (§4.3) — *verified by:* E-006
- [ ] 4. **Ação externa X3**, PDFs em `content/cv/`, teste do link e leitura do dono (§4.2) — *verified by:* E-003
- [ ] 5. `npm run build`, conferência de conteúdo, lista do que vai ao ar e links externos (§4.4) — *verified by:* E-004, E-005
- [ ] 6. `README.md`, `docs/modelo-de-conteudo.md` e ADR-004 Amendment 1 (§4.5) — *verified by:* E-013
- [ ] 7. `npm run verify` verde — *verified by:* E-007
- [ ] 8. **Ação externa X4:** push da branch e conferência do preview (canonical, `og:url`, sitemap) — *verified by:* E-002
- [ ] 9. **Dono:** confirmar que a única variável é `SITE_URL`; mesclar na `develop`; **ação externa X5:** atualizar e enviar a `main` — *verified by:* E-008
- [ ] 10. Conferência da produção ainda protegida (§4.7) — *verified by:* E-009
- [ ] 11. **Dono, ação externa X6:** redirecionar o domínio antigo — *verified by:* `curl -sI` no domínio antigo (E-010)
- [ ] 12. **Dono, ação externa X7:** responder `publicar` e mudar para "Standard Protection" — *verified by:* E-010
- [ ] 13. Conferência pública e Lighthouse na produção (§4.8) — *verified by:* E-010, E-011
- [ ] 14. **Dono:** conferir no celular, sem login, e o painel de visitas; dizer se o sobrenome na 2ª linha de `og.png` incomoda — *verified by:* E-012

## Final check (before closing)

- [ ] Todas as avaliações de `evals.md` resolvidas, com evidência
- [ ] Ground truth conferida
- [ ] Nada das etapas anteriores quebrou
