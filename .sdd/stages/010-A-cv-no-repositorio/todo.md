# TODO — Stage 010-A: cv-no-repositorio

> Espelha `spec.md`. Tarefas externas (X1 a X4) pedem autorização na hora, uma por ação, com os itens da spec §4.5 (passo, efeito real, o que fica público, reversão) e a medição depois.

## Prerequisites

- [ ] Spec está `Status: locked`
- [ ] Branch local `etapa-010-A-cv-no-repositorio` ativa, a partir da `develop` (`d1c129d`)
- [ ] Etapa 009 mesclada na `develop` (verificado em disco)
- [ ] `pwsh`, `pandoc` 3.9 e Chrome presentes (`pwsh --version`, `pandoc --version`, `Test-Path` do Chrome)

## Tasks

- [ ] 1. Estado de antes: SHA-1 e tamanho dos 4 PDFs de `content/cv/` (cópia em `cv-antes/` no scratchpad); SHA-1 dos 5 originais da pasta privada; manifesto de SHA-1 de toda a pasta privada; cópia de segurança dos 13 arquivos em `cv-originais-AAAAMMDD/` com SHA-1 (spec §4.1) — *verified by:* valores colados aqui
- [ ] 2. Criar `cv/` com as 4 cópias (`cp`) e o `build.ps1` de partida; conferir o SHA-1 idêntico dos 4 (spec §4.1) — *verified by:* E-001
- [ ] 3. Adaptar `cv/build.ps1` (spec §4.2), `cv:build` no `package.json` e `/cv/dist/` no `.gitignore` — *verified by:* E-002
- [ ] 4. Provar as falhas, cada uma com os SHA-1 de `content/cv/` antes e depois: (a) `pandoc` fora do `PATH` (`$env:PATH` sem a pasta do pandoc, só nessa execução); (b) `-Chrome` apontando para um executável inexistente; (c) `-Chrome` apontando para um programa que sai com 0 sem gerar PDF; (d) PDF antigo em `cv/dist/` com o Chrome falhando; (e) `-Chrome` apontando para um script que gera os 2 primeiros PDFs e sai com erro no 3º (prova o tudo ou nada). Com o Chrome do dono aberto, rodar também o caso feliz (premissa P2) — *verified by:* E-003
- [ ] 5. Regerar a partir das cópias em `cv/`; escrever `comparar-pdfs.mjs` no scratchpad; comparar texto, links e páginas com `cv-antes/` (incluindo o en conservador); `CV_DIR=<cv-antes> npm test -- cv` e `npm test -- cv` — *verified by:* E-004
- [ ] 6. Se tudo igual, `git restore content/cv` e conferir os SHA-1 de antes; se algo diferir, parar e perguntar ao dono (spec §4.3) — *verified by:* E-005
- [ ] 7. `README.md` (seção "Currículo"), `docs/modelo-de-conteudo.md` e `BRIEFING.md` (spec §4.4); `npm run lint:md` — *verified by:* E-006
- [ ] 8. `.sdd/backlog.md`: tarefa nova em `abrir-repositorio` e `cv/**` em `dominio-proprio`; conferir que a linha da etapa em `constitution.md` §5 e em `roadmap.md` e a entrada do `CHANGELOG.md` (já feitas) estão corretas; `sddkit doctor` — *verified by:* E-008
- [ ] 9. Agente `conferir-conteudo` sobre `cv/*`, `README.md`, `docs/modelo-de-conteudo.md` e `BRIEFING.md`; `git grep` de `Mario_Henrique|entrevista|preparacao` em `cv/` — *verified by:* E-007
- [ ] 10. `npm run verify` completo, antes de mover as pastas (Node 24, `P:` maiúsculo) — *verified by:* E-009 (1ª execução)
- [ ] 11. Commits em grupos lógicos na branch da etapa (fluxo do dono; sem push); `conferir-conteudo` em cada commit de conteúdo — *verified by:* `git status --short -- . ':!.sdd/stages/010-A-cv-no-repositorio'` vazio
- [ ] 12. **Baseline antes da X2** (spec §4.5, com os refs de cada repositório e o status do portfólio sem contar `.sdd/stages/010-A-cv-no-repositorio`), contagem de `.jsonl` da pasta antiga do Claude, `Get-PSDrive P`; sem `stash` — *verified by:* valores colados aqui
- [ ] 13. **Dono, ação externa X1:** apagar da pasta privada os 2 `.md` e os 8 arquivos de `dist/` (spec §4.5) — *verified by:* E-010
- [ ] 14. Deixar pronto o `mover-pastas.ps1` (spec §4.5, X2) e a lista de passos; **dono, ação externa X2:** fechar tudo e renomear as pastas; esta sessão termina aqui — *verified by:* E-011
- [ ] 15. Sessão nova em `portfolio-web`: **primeiro, medir o E-011** (refs, status e remoto contra o baseline da tarefa 12; a pasta antiga já não existe); depois `sddkit context`, `sddkit session sync`, apagar `.next/` e `tsconfig.tsbuildinfo`; **ação externa X3** (`.claude/settings` dos dois lados; o trecho literal está na spec §4.5, X3) — *verified by:* E-012
- [ ] 16. **Ação externa X4:** gravar as 5 notas e o índice na pasta-chave nova; o dono confirma que as viu carregadas e aceita a lista das 4 excluídas; só então, com confirmação separada, apagar o `memory/` antigo — *verified by:* E-013
- [ ] 17. `npm run verify` de novo, agora de `portfolio-e-curriculo\portfolio-web` — *verified by:* E-009 (2ª execução)
- [ ] 18. Conferir que não houve push nem mudança na `main` e que o código de produção e o conteúdo publicado não mudaram — *verified by:* E-014, E-015

## Final check (before closing)

- [ ] All evaluations in `evals.md` resolved, with evidence
- [ ] O dono confirmou no painel da Vercel que `SITE_CONSERVATIVE_MODE` continua indefinida (spec §6)
- [ ] Ground truth confirmed (claimed artifacts actually exist)
- [ ] Nothing delivered by earlier stages was broken
- [ ] Merge da branch da etapa na `develop` e parada para avaliação do dono (sem push, sem `main`)
