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

## Scenario 3 — PDFs públicos (tarefa 1)

- **Executed:** 2026-12-07
- **Call / action:** geração com o comando da spec §4.1; script de conferência fora do repositório sobre os 4 PDFs (padrões da §4.3 e busca por detalhes internos, projeto de cliente sem autorização e integração ligada a ele)
- **Expected:** 4 PDFs sem nenhum problema; originais sem mudança
- **Obtained:** 4 PDFs de 2 páginas, nenhum problema; 0 originais alterados. O inglês saiu primeiro com 3 páginas porque o `resume.css` do dono força quebra antes de `#professional-experience`; o arquivo novo usa o identificador `#experience`, sem mudar o CSS
- **Verdict:** pass

## Scenario 4 — revisão do dono (E-012)

- **Rodada A (PDFs):** [pendente]
- **Rodada B (tabela e botão):** [pendente]
