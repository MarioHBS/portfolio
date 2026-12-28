# Report — Stage 011: recomendacoes-ia-curriculo

- **Started:** 2026-12-27 · **Closed:** 2026-12-28
- **Spec:** `spec.md` (com as Emendas 1 e 2) · **Final status:** done
- **Locked-by-audit:** round 3 · 2026-12-27 · fixed 2/3 · dismissed 0

---

## 1. What was delivered

O currículo (pt-BR e en, nas duas variantes) e as páginas do Hub e do Fiado (pt-BR, en e eo) foram atualizados com fatos confirmados pelo dono, e estão no ar.

- **Hub:** verificação em duas etapas e pagamentos com extrato constam como funcionando.
- **Fiado:** o problema resolvido (anotações em folhas de caderno), a primeira versão em uso desde 2022 com centenas de transações por mês, o motivo das mudanças de tecnologia, o que a versão atual acrescenta e a fase de testes.
- **Antologias Biló:** centralização das operações financeiras e da submissão de textos (só no currículo).
- **Competências:** segurança mobile, testes automatizados, publicação em loja e CI/CD.
- **Saíram do currículo:** Pac-Man Party e Rebalanceamento Inteligente. As páginas do site continuam.

A auditoria achou os defeitos da spec, mas não o que mudou o Fiado: a spec limitava o uso a meados de 2025, e a ficha do projeto, fora deste repositório, já dava a primeira versão como em uso. Quem pegou foi uma revisão externa trazida pelo dono.

## 2. Ground-truth verification

| Claimed artifact | How it was verified | OK? |
|------------------|---------------------|-----|
| Commits `3c42010` (etapa) e `7eb1c18` (skill e IP-013) | `git ls-remote origin`: `develop` e `main` em `7eb1c18` | sim |
| Deploys `Production` e `Preview` | `vercel ls`: os dois `Ready` | sim |
| PDFs publicados | baixados de `mariohbs.vercel.app`, iguais byte a byte a `content/cv/pt-BR.pdf` e `en.pdf` | sim |
| 6 páginas do Hub e do Fiado | resposta 200 e texto novo nos três idiomas | sim |
| 4 PDFs com 2 páginas | lidos pelo `conferir-conteudo`; 92 a 106 KB | sim |
| 11 projetos preservados | 11 pastas em `content/projects/` | sim |
| Currículos pessoais | `git diff` no repositório irmão: uma linha em cada | sim |
| Skill `medir-desempenho` | arquivos no commit; o script rodou sobre relatórios reais | sim |

## 3. Artifacts created/changed

- `cv/Curriculo_site_PT.md`, `cv/Resume_site_EN.md` e os 4 PDFs de `content/cv/`.
- `content/projects/fiado/{pt-BR,en,eo}.mdx` e `content/projects/hub-gestao-projetos/{pt-BR,en,eo}.mdx`.
- `.claude/skills/medir-desempenho/` (`SKILL.md` e `resumo.mjs`).
- `.sdd/improvement-proposals.md`: IP-013.

## 4. Acceptance criteria vs evidence

Os 13 critérios de `evals.md` estão `[x]`, com evidência. E-002 vale com o texto da Emenda 1, e o registro por cenário está em `checklist.md`.

## 5. Local decisions made during implementation

- Os fatos do Fiado confirmados em 2026-12-28 estão na Emenda 1. "Centenas de transações por mês" vale só para a primeira versão.
- A frase sobre o cargo de CTO (D4) não entrou: não há confirmação de que a empresa a aprovou. A tarefa 4 ficou `[-]`.
- Os backups de exemplo do Fiado não servem de métrica e não entraram no repositório.

## 6. What this stage exposes to the future

- **LinkedIn (012):** os textos aprovados do currículo são a fonte dos destaques e das métricas.
- **Melhorias da página principal:** a tarefa de criar páginas para os 6 projetos inclui o Rebalanceamento, que saiu do currículo. Vale confirmar com o dono.
- **Medição instável:** a skill `medir-desempenho` descreve os três resultados e o roteiro em aparelho Android.

## 7. Divergences from the spec

- **Emenda 1:** texto do Fiado refeito depois de uma revisão externa (intent: o texto anterior não mostrava o valor entregue).
- **Emenda 2:** Rebalanceamento Inteligente fora do currículo, a pedido do dono.
- **E-002:** o enunciado original não foi reescrito; vale a Emenda 1.
- **Skill e IP-013:** fora do escopo da spec, a pedido do dono, em commit separado.
- **`npm run verify`:** reprovou várias vezes no desempenho do Lighthouse, em páginas que mudavam a cada rodada, e uma vez num e2e de teclado. O computador media de 540 a 900; depois de reiniciado, de 1.820 a 2.775, e a suíte passou (observable reality: o medidor, não o código).
- **PDFs de 2026-12-27:** gerados numa cópia de `cv/` fora do repositório, porque um leitor de PDF segurava um arquivo. Os de 2026-12-28 foram gerados no lugar normal.
- **Documentação:** o projeto não tem `.sdd/documentation.json`; nenhum documento precisou mudar.

## 8. Known debt

- `/pt/projetos/` mostra a capa do primeiro cartão em 3,2 s no perfil simulado (nota 0,93, mínimo 0,90). Registrado no backlog, em `melhorias-pagina-principal`.
- As capturas do Hub são anteriores aos pagamentos e à verificação em duas etapas (`hub-capturas-novas`).
- Os PDFs e DOCX do currículo pessoal foram gerados de novo em 2026-12-28, em `dist/` no repositório irmão, com o período certo da Quatro Consultoria. As fontes continuam sem commit lá, e exportações antigas fora de `dist/` ou sem o sufixo `_PT` seguem com o período anterior.
- O corte de calibração da skill (900) saiu de um dia e de uma máquina.

## Como voltar atrás

- **Textos do currículo e das páginas:** restaurar só `content/` e `cv/` a partir de `c2191e1` e publicar de novo. Não reverter o commit `3c42010` inteiro, que também guarda registros da etapa 010 e a fila de etapas.
- **Skill e IP-013:** `git revert 7eb1c18`, sem efeito no site.
- O texto antigo e o novo continuam no histórico público.
