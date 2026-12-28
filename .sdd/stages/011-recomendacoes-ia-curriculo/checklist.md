# Checklist — Stage 011: recomendacoes-ia-curriculo

- **Evals:** E-001, E-002, E-003, E-004, E-005, E-006, E-007, E-008, E-009, E-010, E-011, E-012, E-013

---

## Scenario 1 — textos nas fontes

- **Executed:** 2026-12-28, busca e diff contra `c2191e1`.
- **Call / action:** diff de `content/`, `cv/`, `messages/` e `.sdd/` (E-001 a E-007).
- **Expected:** só os trechos da spec e das emendas; nada novo sobre o K Entre Nós.
- **Obtained:** nenhuma linha nova cita o K Entre Nós fora da pasta da etapa; `content/site` e `messages` sem mudança; nos currículos, o primeiro trecho alterado está na linha 23, depois do título e do resumo; 11 projetos em `content/projects/`.
- **Verdict:** pass

## Scenario 2 — PDFs e suíte

- **Executed:** 2026-12-28, `npm run cv:build` às 13:03 e `npm run verify` depois das 16:15.
- **Call / action:** gerar os PDFs e rodar a suíte (E-008, E-009).
- **Expected:** 4 PDFs com 2 páginas e saída 0.
- **Obtained:** 4 linhas OK, 92 a 106 KB, 2 páginas; saída 0 em Node 24.22.1 (383, 84 e 272 testes; desempenho de 0,93 a 1,00). Rodadas anteriores reprovaram no desempenho e estão no `todo.md`.
- **Verdict:** pass

## Scenario 3 — conferência e leitura do dono

- **Executed:** 2026-12-28, agente `conferir-conteudo`, leitura do dono e diff no repositório irmão.
- **Call / action:** conferência de conteúdo e aprovação (E-010, E-011, E-012).
- **Expected:** `APTO`, aprovação e uma linha em cada currículo pessoal.
- **Obtained:** `APTO` sobre o conjunto final; o dono aprovou os textos depois da Emenda 2; os dois currículos pessoais mostram 07/2018 – 11/2019, com uma linha alterada em cada.
- **Verdict:** pass

## Scenario 4 — produção

- **Executed:** 2026-12-28, depois do push autorizado.
- **Call / action:** baixar os PDFs e ler as páginas publicadas (E-013).
- **Expected:** bytes iguais e textos novos nos três idiomas.
- **Obtained:** os dois PDFs iguais byte a byte (105.459 e 103.495 bytes); 6 páginas com 200 e o texto novo.
- **Verdict:** pass
