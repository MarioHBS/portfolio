# Evals — Stage 009: publicacao

## Acceptance evaluations

- [x] E-001 — `mariohbs.vercel.app` está no projeto como domínio de produção e, antes de publicar, não responde 200 sem sessão — type: inspection — phase: build — evidence: `vercel inspect` e `curl -sI`
  - 2026-12-10: `302` para o login; `vercel inspect` resolve o domínio para o deployment de produção `dpl_AwKQEZZPbjWR24vT9ta3vEhoXvcs`.
- [x] E-002 — o preview da branch usa `https://mariohbs.vercel.app` em canonical, `og:url`, `og:image` e sitemap — type: inspection — phase: build — evidence: navegador do dono
  - 2026-12-10: no preview de `ad82450`, em `/pt/`, `/en/`, `/eo/`, página da Biló, sitemap e robots, todos os endereços absolutos são de `https://mariohbs.vercel.app`.
- [x] E-003 — os 4 PDFs trazem o link do site (`/pt/` ou `/en/`), têm 2 páginas (testado) e até 300 KB, os originais não mudaram e o dono leu e aprovou — type: test — phase: build — evidence: `npm test`, datas e tamanhos, resposta do dono
  - 2026-12-10: `cv.test.ts` 16/16 (link e 2 páginas); 92 a 106 KB; por hash, os currículos originais não mudaram; o dono leu e aprovou os 4.
- [x] E-004 — `conferir-conteudo` deu APTO e nada fora da lista do §4.4 vai ao ar — type: inspection — phase: build — evidence: saída do agente e lista de `out/`
  - 2026-12-10: veredito APTO; `out/` conferido contra a lista.
- [x] E-005 — todo link externo das páginas e dos PDFs, fora o do próprio site, responde 2xx ou 3xx; o LinkedIn é conferido pelo dono — type: inspection — phase: build — evidence: saída do `curl` e resposta do dono
  - 2026-12-10: GitHub (3 endereços) e editorabilo.com.br com `200`; LinkedIn confirmado pelo dono.
- [x] E-006 — `LH_BASE_URL` mede o endereço dado; sem ela, `npm run test:lighthouse` mede `out/` como antes — type: test — phase: build — evidence: saída dos dois comandos
  - 2026-12-10: com a variável, URLs `http://127.0.0.1:4173/…` e relatórios em `.lighthouseci/producao`; sem ela, `out/` e `.lighthouseci/reports`. Os limites de desempenho falharam nas duas (detalhe no `todo.md`, tarefa 3); eles são cobrados em E-007 e E-011.
- [x] E-007 — `npm run verify` verde em Node 24, de `P:\` — type: test — phase: build — evidence: saída
  - 2026-12-10: `exit 0` sobre `8fca1a3` (números no `todo.md`, tarefa 7).
- [x] E-008 — `origin/main` está no SHA mesclado em X5 (registrado no `todo.md`) e a produção está `Ready` desse commit, com `npm ci` no log — type: inspection — phase: close — evidence: `git ls-remote`, `vercel ls`, log do build
  - 2026-12-10: `git ls-remote` → `0b2012b`; produção `Ready` desse commit; `npm ci` no log do build.
- [x] E-009 — antes de publicar, as 6 conferências do §4.7 passam — type: inspection — phase: close — evidence: anotada no checklist
  - 2026-12-10: as 6 passaram (checklist, cenário 4).
- [x] E-010 — depois de publicar, os itens 1 a 4 do §4.8 passam — type: inspection — phase: close — evidence: saída do `curl` e `vercel ls`
  - 2026-12-10 20:11, sem sessão: `/`, `/pt/`, `/en/`, `/eo/`, sitemap, robots e os 2 PDFs `200`; os 4 cabeçalhos, sem `X-Robots-Tag`; previews, deploys (inclusive o da etapa 001) e apelidos `git-*` e do time `302`; `portfolio-steel-omega-94` → `308` para `mariohbs.vercel.app`.
- [x] E-011 — Lighthouse na produção: mediana ≥ 90 nas quatro categorias nas 6 URLs — type: test — phase: close — evidence: saída e notas no checklist
  - 2026-12-10, 2ª execução (`exit 0`): desempenho 95 a 97, acessibilidade, boas práticas e SEO 100 nas 6 URLs (checklist, cenário 5).
- [x] E-012 — o dono confere no celular, sem login, os 3 idiomas, o currículo, o e-mail, o LinkedIn e a visita no painel — type: inspection — phase: close — evidence: confirmação do dono
  - 2026-12-10: o dono conferiu no celular, sem login, e respondeu "celular ok".
- [x] E-013 — `README.md`, `docs/modelo-de-conteudo.md` e o ADR-004 trazem o que o §4.5 pede — type: inspection — phase: build — evidence: leitura dos arquivos
  - 2026-12-10: README, seção "Publicação"; modelo de conteúdo, "Currículo em PDF"; ADR-004, Amendment 2.
- [x] E-014 (added during implementation) — a página da Biló, nos 3 idiomas, não menciona o trecho retirado, e o dono leu a frase nova, inclusive em Esperanto — type: inspection — phase: build — evidence: `git diff`, `out/` e resposta do dono
  - 2026-12-10: o dono leu as frases novas ("frases ok"); `conferir-conteudo` releu os 3 arquivos e deu APTO. `verify` com `exit 0`; no `out/`, nenhum arquivo traz a expressão antiga nos 3 idiomas.
