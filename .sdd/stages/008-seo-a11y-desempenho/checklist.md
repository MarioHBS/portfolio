# Checklist — Stage 008: seo-a11y-desempenho

- **Evals:** E-001, E-002, E-003, E-004, E-005, E-006, E-007, E-008, E-009, E-010, E-011, E-012, E-013, E-014, E-015, E-016, E-017

> Cada cenário é preenchido na execução, com chamada, esperado, obtido e veredito.

## Cenário 1 — Metadados, sitemap e robots (E-001 a E-004)

- **Executed:**
- **Call / action:** `npm test`, `npm run build`, `npm run build:variants`, `npm run test:build`
- **Expected:** tudo verde
- **Obtained:**
- **Verdict:**

## Cenário 2 — Acessibilidade, CSP e analytics (E-005 a E-008)

- **Executed:**
- **Call / action:** `npm run test:e2e`
- **Expected:** tudo verde
- **Obtained:**
- **Verdict:**

## Cenário 3 — Lighthouse, verify e README (E-009, E-010, E-017)

- **Executed:**
- **Call / action:** `npm run verify`
- **Expected:** verde; medianas ≥ 90 anotadas por URL; `README.md` com o que o E-017 pede
- **Obtained:**
- **Verdict:**

## Cenário 4 — Vercel e GitHub (E-012, E-013, E-016)

- **Executed:**
- **Call / action:** ações X0 a X4, medições da skill `acao-externa` e conferência da §4.10
- **Expected:** preview `Ready`, protegido, com os 4 cabeçalhos
- **Obtained:**
- **Verdict:**

## Cenário 5 — Conferência do dono (E-011, E-014, E-015)

- **Executed:**
- **Call / action:** textos e imagens; preview no celular; painel de visitas
- **Expected:** aprovação
- **Obtained:**
- **Verdict:**
