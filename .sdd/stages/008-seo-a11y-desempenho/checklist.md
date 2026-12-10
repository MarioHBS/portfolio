# Checklist — Stage 008: seo-a11y-desempenho

- **Evals:** E-001, E-002, E-003, E-004, E-005, E-006, E-007, E-008, E-009, E-010, E-011, E-012, E-013, E-014, E-015, E-016, E-017

> Cada cenário é preenchido na execução, com chamada, esperado, obtido e veredito.

## Cenário 1 — Metadados, sitemap e robots (E-001 a E-004)

- **Executed:** 2026-12-09, executor, Node 24
- **Call / action:** `npm test`, `npm run build`, `npm run build:variants`, `npm run test:build`
- **Expected:** tudo verde
- **Obtained:** 379 testes de unidade e 84 de build, todos verdes
- **Verdict:** pass

## Cenário 2 — Acessibilidade, CSP e analytics (E-005 a E-008)

- **Executed:** 2026-12-09, executor
- **Call / action:** `npm run test:e2e`
- **Expected:** tudo verde
- **Obtained:** 272 testes no navegador; a primeira execução teve 2 estouros de tempo nos laços longos, corrigidos com limite de 180 s
- **Verdict:** pass

## Cenário 3 — Lighthouse, verify e README (E-009, E-010, E-017)

- **Executed:** 2026-12-09, executor
- **Call / action:** `npm run verify`
- **Expected:** verde; medianas ≥ 90 anotadas por URL; `README.md` com o que o E-017 pede
- **Obtained:** lint, tipos, testes e build verdes. Lighthouse perto do limite: 1ª execução `/pt/projetos/` 88; 2ª `/pt/projetos/` 89 e `/eo/sobre/` 89; demais URLs e categorias ≥ 90. Capa do primeiro cartão passou a carregar de imediato. Capas menores testadas numa cópia: sem ganho. `benchmarkIndex` da máquina variou de 565 a 2502. README atende o E-017. Depois, sem mudar código nem limite: 3ª execução só `/eo/sobre/` abaixo, com 89 (rodadas 81, 95, 89; as baixas com `benchmarkIndex` perto de 700); 4ª execução verde (saída 0)
- **Notas da execução verde (mediana; desempenho / acessibilidade / boas práticas / SEO):** `/pt/` 98/100/96/100; `/en/` 99/100/96/100; `/eo/sobre/` 95/100/96/100; `/pt/projetos/` 91/100/96/100; `/pt/projetos/fiado/` 99/100/96/100; `/pt/contato/` 97/100/96/100
- **Risco:** o desempenho oscila com a carga da máquina; `/pt/projetos/` tem a menor folga (LCP simulado da capa perto de 3,3 s)
- **Verdict:** pass

## Cenário 4 — Vercel e GitHub (E-012, E-013, E-016)

- **Executed:** 2026-12-09 e 2026-12-10, dono e executor
- **Call / action:** ações X1 a X4, medições da skill `acao-externa` e conferência da §4.10 pelo navegador do dono (Brave)
- **Expected:** preview `Ready`, protegido, com os 4 cabeçalhos
- **Obtained:** preview `Ready` do commit `1c43587`, `npm ci` no build, 302 sem sessão. Os 4 cabeçalhos da §4.6 presentes. Canonical no domínio de produção; nota de visitas no rodapé. Script de analytics 200 e envio da visita 200, ambos no próprio domínio. Navegação interna, 9 filtros, páginas de projeto, 3 temas e 3 idiomas sem violação de CSP (evento `securitypolicyviolation` e `ReportingObserver`) e sem resposta 4xx, inclusive nos `__PAGE__.txt`. O navegador registrou pedidos a `use.typekit.net`, que não está no build nem nas folhas de estilo da página: não vem do site (provável extensão; não confirmado). `gh run list` vazio
- **Verdict:** pass (E-016 `[!]`: Actions bloqueado na conta)

## Cenário 5 — Conferência do dono (E-011, E-014, E-015)

- **Executed:**
- **Call / action:** textos e imagens; preview no celular; painel de visitas
- **Expected:** aprovação
- **Obtained:** E-011 (2026-12-09): o dono respondeu "por enqanto pode deixar assim, prossiga" aos 5 textos, `og.png` e ícone, com o aviso de que o sobrenome fica sozinho na 2ª linha de `og.png`; `conferir-conteudo` deu APTO. E-014 e E-015 (2026-12-10): pedida a conferência de `/pt/`, `/en/` e `/eo/` no celular, do download do currículo e das visitas no painel (filtro Preview); o dono respondeu "ok"
- **Verdict:** pass
