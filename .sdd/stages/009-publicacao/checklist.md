# Checklist — Stage 009: publicacao

- **Evals:** E-001, E-002, E-003, E-004, E-005, E-006, E-007, E-008, E-009, E-010, E-011, E-012, E-013

> Cada cenário é preenchido na execução, com chamada, esperado, obtido e veredito.

## Cenário 1 — Domínio e endereço (E-001, E-002)

- **Executed:**
- **Call / action:** X1, X2, X4 e conferência do preview
- **Expected:** domínio protegido e endereço novo no HTML
- **Obtained:**
- **Verdict:**

## Cenário 2 — Currículos, conteúdo e links (E-003, E-004, E-005)

- **Executed:**
- **Call / action:** X3, `npm test`, `conferir-conteudo`, `curl` dos links
- **Expected:** tudo aprovado
- **Obtained:**
- **Verdict:**

## Cenário 3 — Verify, Lighthouse e documentos (E-006, E-007, E-013)

- **Executed:**
- **Call / action:** `npm run verify`, `LH_BASE_URL` contra servidor local
- **Expected:** verde
- **Obtained:**
- **Verdict:**

## Cenário 4 — Produção protegida (E-008, E-009)

- **Executed:**
- **Call / action:** X5 e §4.7
- **Expected:** as 6 conferências passam
- **Obtained:**
- **Verdict:**

## Cenário 5 — Produção pública (E-010, E-011, E-012)

- **Executed:**
- **Call / action:** X6, X7, §4.8
- **Expected:** público, com cabeçalhos, Lighthouse ≥ 90 e aprovação do dono
- **Obtained:**
- **Verdict:**
