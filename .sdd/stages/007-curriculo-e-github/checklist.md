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

- **Rodada A (PDFs):** aprovada pelo dono em 2026-12-07 ("ok, com exceção que a Quatro Consultoria não é atual"). Período informado por ele: 07/2018 – 11/2019. Os 4 PDFs foram gerados de novo (22:34:59 a 22:35:02, originais alterados: 0), conferidos fora do repositório e só então copiados para `content/cv/`
- **Rodada B (tabela, botão e as mudanças nos PDFs):** aprovada pelo dono em 2026-12-07 ("ok"). Só depois disso os PDFs entraram no Git (E-012)

## Scenario 5 — currículo no site e testes (tarefas 4 a 7)

- **Executed:** 2026-12-07, Node 24.22.3
- **Mutações:** o currículo antigo, numa pasta temporária lida por `CV_DIR`, derrubou 3 testes de `cv.test.ts` (telefone e e-mail, cargo, frase sobre IA); arquivo faltando, extra, não-PDF e grande demais são casos permanentes de `content-check.test.ts`
- **`npm run verify`:** lint, tipos, 366 de unidade e 66 de build verdes; no e2e, 138 passaram e 1 falhou ("clicar em Projetos leva a /pt/projetos/": o clique não navegou). Rodado de novo: 139 de 139; o caso isolado passou 8 vezes seguidas. Falha intermitente, num teste anterior a esta etapa

## Scenario 6 — conferência dos PDFs (E-009, E-010)

- **Executed:** 2026-12-07
- **Relatório:** `conferir-conteudo` `NÃO APTO` por 1 item: no inglês, o PIBIC saía como "Research Fellow", sem o "Undergraduate". Dado pessoal, sigilo, modo conservador e botão: ok
- **Correções:** "Undergraduate Research Fellow"; título do Hub ("site privado para projetos de clientes", a central é só do administrador); "App para controlar clientes" no Fiado em pt; o bloco do sddkit não se divide mais entre páginas. PDFs gerados de novo (22:48:40 a 22:48:51, originais alterados: 0), 2 páginas cada, conferidos sem problema
- **Não commitado:** como o texto aprovado mudou, os PDFs só entram no Git depois de novo "ok" do dono
- **Reconferência:** `APTO` para os 4 PDFs. A condição dele se confirma: o único item a corrigir do relatório anterior era o do PIBIC. Links `mailto:`/`tel:` e metadados, que a leitura não mostra, são cobertos por `cv.test.ts`

## Scenario 7 — fechamento (E-001, E-009, E-013 e mapa de evidências)

- **E-001:** `npm run verify` sobre os PDFs finais, código 0: 366 de unidade, 66 de build, 139 e2e
- **E-009:** busca por nomes de clientes, projeto de cliente sem autorização e nome de evento em `content/`, `messages/` e `public/`: nenhum resultado
- **E-013:** originais do currículo sem mudança de tamanho ou data depois de cada geração; a única ação externa foi a da spec §4.6

| Eval | Evidência |
| --- | --- |
| E-002, E-011 | `tests/e2e/pages.spec.ts` (botão nos 3 idiomas, download, 44 px, 360 px) e `projects.spec.ts` |
| E-003 | `tests/build/cv.test.ts` |
| E-004, E-005 | `tests/unit/cv.test.ts` e Scenarios 3, 5 e 6 |
| E-006 | `tests/unit/content-check.test.ts` |
| E-007, E-008 | `tests/build/projects.test.ts`, `projects.spec.ts` e `content-real.test.ts` |
| E-010 | Scenarios 2 e 6 |
| E-012 | Scenario 4 |
- **Git (E-013):** `etapa-007-curriculo-e-github` (`99f7cc8`) mesclada em `develop` local; este registro entra no commit de mesclagem. `main` segue em `358731e`. Nenhum `git push`, deploy, mudança na Vercel, DNS ou visibilidade de repositório
