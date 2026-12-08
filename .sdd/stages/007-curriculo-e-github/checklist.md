# Checklist — Stage 007: curriculo-e-github

- **Evals:** E-001, E-002, E-003, E-004, E-005, E-006, E-007, E-008, E-009, E-010, E-011, E-012, E-013

> Preenchido durante a implementação: um cenário por seção, com a ação, o esperado, o obtido e o veredito.

---

## Scenario 1 — medições da especificação

- **Executed:** 2026-12-07, Node 24.22.3
- **Call / action:** rota estática temporária em `src/app/spike-cv/` seguida de `npm run build`; `unpdf` sobre os PDFs atuais de `dist/` (pasta privada, só leitura)
- **Expected:** PDF byte a byte em `out/`; texto extraível
- **Obtained:** `out/spike-cv/teste-pt.pdf` igual aos bytes da rota; rota e saída removidas. `unpdf` extraiu 2 páginas e achou telefone (PT), e-mail e K Entre Nós
- **Verdict:** pass

## Scenario 2 — tabela de projetos (tarefa 3, E-010)

- **Executed:** 2026-12-07
- **Call / action:** `npm test` e `conferir-conteudo` sobre os 18 `.mdx` novos e o item `Python` dos três `content/site/*.json`
- **Expected:** testes verdes e `APTO`
- **Obtained:** 352 testes verdes; `APTO`, com 2 observações: "aportes" = "kontribuojn" em `eo` (o dono decide na rodada B) e, no modo conservador, a única evidência de Python é uma linha sem link (previsto na spec)
- **Verdict:** pass
