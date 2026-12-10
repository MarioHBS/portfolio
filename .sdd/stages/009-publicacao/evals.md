# Evals — Stage 009: publicacao

## Acceptance evaluations

- [ ] E-001 — `mariohbs.vercel.app` está no projeto como domínio de produção e, antes de publicar, não responde 200 sem sessão — type: inspection — phase: build — evidence: `vercel inspect` e `curl -sI`
- [ ] E-002 — o preview da branch usa `https://mariohbs.vercel.app` em canonical, `og:url`, `og:image` e sitemap — type: inspection — phase: build — evidence: navegador do dono
- [ ] E-003 — os 4 PDFs trazem o link do site (`/pt/` ou `/en/`), têm 2 páginas (testado) e até 300 KB, os originais não mudaram e o dono leu e aprovou — type: test — phase: build — evidence: `npm test`, datas e tamanhos, resposta do dono
- [ ] E-004 — `conferir-conteudo` deu APTO e nada fora da lista do §4.4 vai ao ar — type: inspection — phase: build — evidence: saída do agente e lista de `out/`
- [ ] E-005 — todo link externo das páginas e dos PDFs, fora o do próprio site, responde 2xx ou 3xx; o LinkedIn é conferido pelo dono — type: inspection — phase: build — evidence: saída do `curl` e resposta do dono
- [ ] E-006 — `LH_BASE_URL` mede o endereço dado; sem ela, `npm run test:lighthouse` mede `out/` como antes — type: test — phase: build — evidence: saída dos dois comandos
- [ ] E-007 — `npm run verify` verde em Node 24, de `P:\` — type: test — phase: build — evidence: saída
- [ ] E-008 — `origin/main` está no SHA mesclado em X5 (registrado no `todo.md`) e a produção está `Ready` desse commit, com `npm ci` no log — type: inspection — phase: close — evidence: `git ls-remote`, `vercel ls`, log do build
- [ ] E-009 — antes de publicar, as 6 conferências do §4.7 passam — type: inspection — phase: close — evidence: anotada no checklist
- [ ] E-010 — depois de publicar, os itens 1 a 4 do §4.8 passam — type: inspection — phase: close — evidence: saída do `curl` e `vercel ls`
- [ ] E-011 — Lighthouse na produção: mediana ≥ 90 nas quatro categorias nas 6 URLs — type: test — phase: close — evidence: saída e notas no checklist
- [ ] E-012 — o dono confere no celular, sem login, os 3 idiomas, o currículo, o e-mail, o LinkedIn e a visita no painel — type: inspection — phase: close — evidence: confirmação do dono
- [ ] E-013 — `README.md`, `docs/modelo-de-conteudo.md` e o ADR-004 trazem o que o §4.5 pede — type: inspection — phase: build — evidence: leitura dos arquivos
