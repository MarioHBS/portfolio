# TODO — Stage 011: recomendacoes-ia-curriculo

## Prerequisites

- [x] Spec is `Status: locked`
- [x] Dependencies from other stages satisfied (010: `report.md` em disco; `main` publicada em `c2191e1`)

## Tasks

- [x] 1. Hub: status das três páginas e itens 1 e 2 dos dois currículos — *verified by:* busca por "próximo passo planejado", "planned next step" e "sekva planita paŝo" em `content/` e `cv/` sem resultado, e os três parágrafos iguais aos da spec §4
  - Evidência (2026-12-27): textos da spec §4 aplicados com conferência de ocorrência única; busca pelas três frases de “próximo passo” em `content/` e `cv/` sem resultado.
- [x] 2. Fiado: três páginas e dois currículos — *verified by:* os 5 arquivos com o texto da Emenda 1 da spec
  - Evidência: Emenda 1 (2026-12-28): 3 páginas e 2 currículos com o texto novo; `conferir-conteudo` `APTO`.
- [x] 3. Currículos: item do Antologias Biló, linhas Mobile e de qualidade e linha "Outros" — *verified by:* diff das duas fontes, só com os trechos da spec §4
  - Evidência (2026-12-27): `git diff -U0 -- cv` só com os trechos da spec §4.
- [-] 4. Frase do cargo de CTO (D4) — *verified by:* aprovação da empresa, em pt-BR e en, confirmada pelo dono e `cv.test.ts` verde; sem a confirmação, marcar `[-]`
  - Não aplicável por ora (2026-12-27): não há confirmação de que a empresa viu e aprovou a frase (D4). Nada sobre o K Entre Nós mudou.
- [x] 5. Gerar os PDFs com `npm run cv:build` — *verified by:* 4 linhas "OK" do script
  - Evidência: Refeito em 2026-12-28 10:25: 4 linhas “OK” do `npm run cv:build` (92 a 106 KB).
- [x] 6. `npm run verify` de `P:\`, Node 24 — *verified by:* saída 0
  - Evidência: 2026-12-28, Node 24.22.1: lint, tipos, testes (383 e 84), build e Playwright (272) passam; o Lighthouse falha no desempenho em `/pt/projetos/` (0,88; mínimo 0,90), página não editada. Três rodadas completas e uma só do Lighthouse.
  - Investigação (2026-12-28): `/pt/projetos/` dá LCP de 3,4 s no servidor local e de 1,5 a 2,9 s no site publicado. Capas menores ganham só 0,2 s; tirar as outras imagens não ganha nada. Hipótese não provada: diferença entre o servidor local e o da Vercel. A última rodada de `verify` parou num e2e de teclado (`a11y.spec.ts:72`) que passara antes, com a CPU em 93%.
  - Nova rodada (2026-12-28, CPU em 0% antes, sem processos Java): testes (383 e 84) e Playwright (272) passam, inclusive o de teclado. O Lighthouse falha no desempenho em `/en/` (0,74), `/pt/projetos/` (0,81) e `/pt/contato/` (0,82), com TBT de até 3 s e índice de velocidade da máquina de 540 a 900, contra 950 a 1.590 nas medições com nota melhor.
  - **Resultado (2026-12-28, depois de reiniciar o computador e já com os PDFs da Emenda 2):** `npm run verify` com saída 0 em Node 24.22.1 (383, 84 e 272 testes; desempenho de 0,93 a 1,00; índice da máquina de 1.820 a 2.775). No aparelho Android 14, as 6 páginas deram 1,00 em 3 rodadas cada; nele o maior elemento de `/pt/projetos/` é um parágrafo, não a capa.
- [x] 7. `conferir-conteudo` nos arquivos alterados — *verified by:* veredito `APTO`
  - Evidência: 2026-12-28: `conferir-conteudo` `APTO` depois de três correções.
- [x] 8. Dono lê os 4 PDFs e as páginas e aprova — *verified by:* aprovação registrada aqui
  - Evidência: o dono aprovou os textos dos PDFs e das páginas em 2026-12-28, depois da Emenda 2.
- [x] 9. Currículos pessoais (repositório irmão), `Curriculo_Mario_Henrique_PT.md` e `Resume_Mario_Henrique_EN.md`: período da Quatro Consultoria para 07/2018 – 11/2019, sem regenerar PDF nem DOCX — *verified by:* diff de uma linha em cada arquivo; sem commit sem pedido
  - Evidência (2026-12-27): uma linha em cada arquivo no repositório irmão; sem commit.
- [x] 10. (externa) Publicar, conforme spec §4, com autorização própria — *verified by:* `git ls-remote` igual ao local, deploys `Preview` e `Production` `Ready`, os dois PDFs iguais byte a byte e as 6 páginas com os textos novos, registrado aqui
  - Ação externa (2026-12-28): `git push origin develop main` · autorizada pelo dono ("autorizo os dois commits e a publicação em develop e main") · evidência: `git ls-remote` com `develop` e `main` em `7eb1c18`, iguais aos locais; deploys `Preview` e `Production` `Ready`; os dois PDFs de produção iguais byte a byte; as 6 páginas do Hub e do Fiado com 200 e o texto novo.

## Final check (before closing)

- [x] All evaluations in `evals.md` resolved, with evidence
- [x] Ground truth confirmed (claimed artifacts actually exist)
- [x] Nothing delivered by earlier stages was broken
