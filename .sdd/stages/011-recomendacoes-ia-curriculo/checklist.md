# Checklist — Stage 011: recomendacoes-ia-curriculo

- **Evals:** E-001 a E-013

---

## Scenario 1 — textos nas fontes

- **Executed:**
- **Call / action:** busca nos arquivos de `content/` e `cv/` e diff contra `main` (E-001 a E-007)
- **Expected:** só os trechos da spec §4; nada novo sobre o K Entre Nós sem aprovação
- **Obtained:**
- **Verdict:**

## Scenario 2 — PDFs e suíte

- **Executed:**
- **Call / action:** `npm run cv:build` e `npm run verify` (E-008, E-009)
- **Expected:** 4 PDFs com 2 páginas e saída 0
- **Obtained:**
- **Verdict:**

## Scenario 3 — conferência e leitura do dono

- **Executed:**
- **Call / action:** `conferir-conteudo` e leitura dos PDFs e páginas (E-010, E-011, E-012)
- **Expected:** `APTO` e aprovação
- **Obtained:**
- **Verdict:**

## Scenario 4 — produção

- **Executed:**
- **Call / action:** baixar os PDFs e ler as páginas publicadas (E-013)
- **Expected:** bytes iguais e textos novos nos três idiomas
- **Obtained:**
- **Verdict:**
