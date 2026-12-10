# TODO — Stage 009: publicacao

> Espelha `spec.md`.

## Prerequisites

- [x] Spec está `Status: locked`
- [x] Branch `etapa-009-publicacao` ativa
- [x] Etapa 008 mesclada na `develop` (`34c3939`)

## Tasks

- [x] 1. **Dono, ação externa X1:** adicionar `mariohbs.vercel.app` (§4.6) — *verified by:* E-001
  - 2026-12-10 14:13: o dono adicionou o domínio. `curl -sI https://mariohbs.vercel.app/` → `302` para o login da Vercel; `vercel inspect mariohbs.vercel.app` → deployment de produção `dpl_AwKQEZZPbjWR24vT9ta3vEhoXvcs` (25/11, etapa 001), `Ready`.
- [x] 2. **Dono, ação externa X2:** `SITE_URL` na Vercel (§4.6) — *verified by:* nomes das variáveis no painel; efeito medido na tarefa 8 (E-002)
  - 2026-12-10: o dono criou a variável. `vercel env ls --project portfolio` → uma única variável, `SITE_URL`, em Preview e Production.
- [x] 3. `LH_BASE_URL` em `lighthouserc.cjs`, provado contra um servidor local (§4.3) — *verified by:* E-006
  - 2026-12-10: com `LH_BASE_URL=http://127.0.0.1:4173/` (barra final de propósito; `python -m http.server` sobre `out/`) mediu `http://127.0.0.1:4173/…` nas 6 URLs e gravou em `.lighthouseci/producao`; sem a variável mediu `out/` e gravou em `.lighthouseci/reports`.
  - As duas execuções terminaram com `exit 1` por desempenho abaixo de 90. Sem a variável: 80, 74, 84 e 87 em 4 URLs, com `benchmarkIndex` mediano 776 (08/12–09/12 e a execução seguinte: 1221 a 1524), ou seja, máquina lenta no momento. Com a variável: só `/pt/projetos/` (66), em servidor sem compressão. A tarefa 7 precisa do desempenho verde.
  - `node_modules` não existia na máquina; reinstalado com `npm ci --offline`.
- [x] 4. **Ação externa X3**, PDFs em `content/cv/`, teste do link e leitura do dono (§4.2) — *verified by:* E-003
  - 2026-12-10 15:03: X3 autorizada pelo dono. Link inserido na linha 11 de `Curriculo_site_PT.md` e `Resume_site_EN.md`; `build.ps1` com `exit 0`. Por hash, só mudaram esses 2 arquivos e os 8 de `dist/` dos currículos do site. Cópias de antes no scratchpad (`cv-antes/`).
  - 4 PDFs copiados para `content/cv/` (105715, 93904, 103609 e 91971 bytes). `cv.test.ts`: 16/16; contra os PDFs antigos (`HEAD`), 4 falham. `typecheck` limpo.
  - 2026-12-10: o dono leu e aprovou os 4 PDFs ("aprovo os quatro, pode commitar").
- [x] 5. `npm run build`, conferência de conteúdo, lista do que vai ao ar e links externos (§4.4) — *verified by:* E-004, E-005
  - 2026-12-10: `conferir-conteudo` **APTO**, sem achado que bloqueie ou peça correção; duas observações (um trecho da página da Biló; capturas do sddkit acessíveis por URL no modo conservador, limitação já registrada).
  - `out/` só tem o que o §4.4 lista; em `cv/`, os 2 PDFs do modo normal, iguais aos de `content/cv/`.
  - Links externos das páginas e dos PDFs: 4 com `200` (GitHub ×3, editorabilo.com.br); LinkedIn `999` para cliente automático; o dono abriu no navegador e confirmou ("linkedin ok").
- [x] 6. `README.md`, `docs/modelo-de-conteudo.md` e ADR-004 Amendment 1 (§4.5) — *verified by:* E-013
  - 2026-12-10: os três atualizados. No ADR-004 a emenda saiu como **Amendment 2**, porque a Amendment 1 já existia (2026-11-26).
- [x] 7. `npm run verify` verde — *verified by:* E-007
  - 2026-12-10, sobre `8fca1a3`, Node 24, de `P:\`: `exit 0` — 383 testes de unidade, 84 de build, 272 e2e; Lighthouse (medianas de desempenho) `/pt/` 99, `/en/` 99, `/eo/sobre/` 94, `/pt/projetos/` 91, fiado 97, contato 96; acessibilidade 100, boas práticas 96, SEO 100.
- [x] 7a. Emenda 1: tirar da página da Biló a menção a esse ponto, repetir o `verify` e a conferência dos 3 arquivos — *verified by:* E-014, E-007, E-004
  - 2026-12-10: expressão retirada nos 3 idiomas; o dono leu as frases ("frases ok"); `conferir-conteudo` APTO nos 3 arquivos; `verify` `exit 0` (383 unidade, 84 build, 272 e2e; desempenho mínimo 91 no Lighthouse).
- [x] 8. **Ação externa X4:** push da branch e conferência do preview (canonical, `og:url`, sitemap) — *verified by:* E-002
  - 2026-12-10: o dono informou o push e o preview. `git ls-remote` → `ad82450` na branch; `main` remota sem mudança (`aa20933`). Preview `https://portfolio-kg5dmik6c-mariohbs-projects.vercel.app` (`dpl_EQBmf7qXq9t2ToCZ9QE5FgJL4FVr`), `Ready`, `302` sem login.
  - No navegador do dono: canonical, `og:url`, `og:image`, hreflang, sitemap (27 URLs) e robots em `https://mariohbs.vercel.app`; PDF novo (105715 bytes) baixa; a página da Biló traz a frase nova.
- [x] 9. **Dono:** confirmar que a única variável é `SITE_URL`; mesclar na `develop`; **ação externa X5:** atualizar e enviar a `main` — *verified by:* E-008
  - 2026-12-10: o dono autorizou ("sim, pode atualizar a main e fazer o push"), com a única variável `SITE_URL` (conferida por `vercel env ls`). Mesclada na `develop` e `main` por fast-forward: **SHA enviado `0b2012b9af0121896a268425b7bfa775fdf64b64`** (antes `aa20933`).
  - Produção `dpl_FFnJQasfr3UxDDGS6pyABUosQVPC`, `Ready`, commit `0b2012b`, com `npm ci` no log. `mariohbs.vercel.app` e `portfolio-mariohbs-projects.vercel.app` → `302` sem login.
  - Divergência: `portfolio-steel-omega-94.vercel.app` responde `404 DEPLOYMENT_NOT_FOUND` e não está mais entre os domínios do deployment.
- [x] 10. Conferência da produção ainda protegida (§4.7) — *verified by:* E-009
  - 2026-12-10: as 6 passaram, no navegador do dono (checklist, cenário 4).
- [x] 11. **Dono, ação externa X6:** redirecionar o domínio antigo — *verified by:* `curl -sI` no domínio antigo (E-010)
  - 2026-12-10: como o domínio antigo tinha saído do projeto, o dono o adicionou de novo com redirecionamento 308 para `mariohbs.vercel.app` (print do painel). Medido: `302` para o login enquanto protegido, como o §4.8 prevê; o `308` é conferido depois da X7.
- [x] 12. **Dono, ação externa X7:** responder `publicar` e mudar para "Standard Protection" — *verified by:* E-010
  - 2026-12-10: o dono autorizou ("pode publicar") e mudou para "Standard Protection" ("salvei a alteração"). Medido às 20:11, sem sessão: o site está público.
- [x] 13. Conferência pública e Lighthouse na produção (§4.8) — *verified by:* E-010, E-011
  - 2026-12-10: itens 1 a 4 do §4.8 passaram (E-010). Lighthouse: a 1ª execução reprovou no desempenho (`/pt/` 89, `/eo/sobre/` 75, Fiado 88; `benchmarkIndex` mediano 972, máquina lenta); repetida uma vez, como manda o §6, passou (E-011).
- [x] 14. **Dono:** conferir no celular, sem login, e o painel de visitas; dizer se o sobrenome na 2ª linha de `og.png` incomoda — *verified by:* E-012
  - 2026-12-10: o dono respondeu "celular ok". Não pediu mudança em `og.png`.

## Final check (before closing)

- [x] Todas as avaliações de `evals.md` resolvidas, com evidência
- [x] Ground truth conferida
- [x] Nada das etapas anteriores quebrou
