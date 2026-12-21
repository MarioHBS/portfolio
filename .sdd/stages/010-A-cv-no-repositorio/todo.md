# TODO — Stage 010-A: cv-no-repositorio

> Espelha `spec.md`. Tarefas externas (X1 a X4) pedem autorização na hora, uma por ação, com os itens da spec §4.5 (passo, efeito real, o que fica público, reversão) e a medição depois.

## Prerequisites

- [x] Spec está `Status: locked`
- [x] Branch local `etapa-010-A-cv-no-repositorio` ativa, a partir da `develop` (`d1c129d`)
- [x] Etapa 009 mesclada na `develop` (verificado em disco)
- [x] `pwsh`, `pandoc` 3.9 e Chrome presentes (`pwsh --version`, `pandoc --version`, `Test-Path` do Chrome)
  - 2026-12-21: `pwsh` 7.7.1, `pandoc` 3.9.0.2, Chrome em `C:\Program Files\Google\Chrome\Application\chrome.exe`.

## Tasks

- [x] 1. Estado de antes: SHA-1 e tamanho dos 4 PDFs de `content/cv/` (cópia em `cv-antes/` no scratchpad); SHA-1 dos 5 originais da pasta privada; manifesto de SHA-1 de toda a pasta privada; cópia de segurança dos 13 arquivos em `cv-originais-AAAAMMDD/` com SHA-1 (spec §4.1) — *verified by:* valores colados aqui
  - 2026-12-21: `content/cv/`: `pt-BR` `d378d396f1ec` (105715 B), `pt-BR.conservador` `7ca8a14f5ff2` (93904 B), `en` `c53d477c2113` (103609 B), `en.conservador` `df5e44819fa9` (91971 B), todos de 2026-12-10 17:37; cópia em `cv-antes/` no scratchpad.
  - Originais da pasta privada: `Curriculo_site_PT.md` `1cb9e494f8d2`, `Resume_site_EN.md` `c4d065991834`, `resume.css` `a57f28cac649`, `scripts/build.ps1` `5b949204227b`, `scripts/filtro_conservador.lua` `e2245b525cb2`. Os 4 PDFs de `dist/` da pasta privada têm os mesmos SHA-1 de `content/cv/`.
  - Cópia de segurança de 13 arquivos em `cv-originais-20261221/` (scratchpad); manifesto de 37 arquivos da pasta privada em `manifesto-privada-antes.txt`; `git status` de lá: `?? .claude/`, `?? Curriculo_site_PT.md`, `?? Resume_site_EN.md`; `HEAD` = `master` = `2bdec6f65c82`.
  - `.jsonl` na pasta antiga do Claude: 24 (a sessão corrente continua escrevendo nela).

- [x] 2. Criar `cv/` com as 4 cópias (`cp`) e o `build.ps1` de partida; conferir o SHA-1 idêntico dos 4 (spec §4.1) — *verified by:* E-001
  - 2026-12-21: `sha1sum` de `cv/` igual ao dos originais nos 4 (`1cb9e494f8d2`, `c4d065991834`, `a57f28cac649`, `e2245b525cb2`); os 5 arquivos de `cv/` ainda não rastreados (`git ls-files cv` = 0 até o commit).

- [x] 3. Adaptar `cv/build.ps1` (spec §4.2), `cv:build` no `package.json` e `/cv/dist/` no `.gitignore` — *verified by:* E-002
  - 2026-12-21: `cv/build.ps1` novo (tudo ou nada, perfil temporário do Chrome, `Start-Process -Wait`); `cv:build` em `package.json`; `/cv/dist/` em `.gitignore:27` (`git check-ignore -v cv/dist/x.pdf` confirma).

- [x] 4. Provar as falhas, cada uma com os SHA-1 de `content/cv/` antes e depois: (a) `pandoc` fora do `PATH` (`$env:PATH` sem a pasta do pandoc, só nessa execução); (b) `-Chrome` apontando para um executável inexistente; (c) `-Chrome` apontando para um programa que sai com 0 sem gerar PDF; (d) PDF antigo em `cv/dist/` com o Chrome falhando; (e) `-Chrome` apontando para um script que gera os 2 primeiros PDFs e sai com erro no 3º (prova o tudo ou nada). Com o Chrome do dono aberto, rodar também o caso feliz (premissa P2) — *verified by:* E-003
  - 2026-12-21, com `PATH`/`-Chrome` alterados só na execução, `content/cv/` com os mesmos 4 SHA-1 antes e depois em todas: (a) sem `pandoc` no `PATH` → código 1 "pandoc não encontrado"; (b) `-Chrome C:\nao\existe\chrome.exe` → código 1 "Chrome não encontrado"; (c) Chrome falso que sai com 0 sem PDF → código 1 "Chrome não gerou o PDF"; (d) Chrome falso que copia um PDF com data de 2026-12-10 → código 1 "PDF anterior a esta execução"; (e) Chrome falso que gera 2 PDFs e sai com erro no 3º → código 1 "Chrome saiu com código 1". Receitas em `falhas/` no scratchpad.
  - Premissa P2 (Chrome do dono aberto) **não testada**: não havia Chrome em execução (`tasklist`); fica coberta só pelo `--user-data-dir` temporário.

- [x] 5. Regerar a partir das cópias em `cv/`; escrever `comparar-pdfs.mjs` no scratchpad; comparar texto, links e páginas com `cv-antes/` (incluindo o en conservador); `CV_DIR=<cv-antes> npm test -- cv` e `npm test -- cv` — *verified by:* E-004
  - 2026-12-21 11:26: `npm run cv:build` → código 0; 4 PDFs de 91971 a 105715 bytes, datas 11:26:06 a 11:26:08 (os mesmos tamanhos de antes); SHA-1 novos `d08e73df9bb0` (pt-BR), `ba7bfe6eff6a` (pt-BR.conservador), `277c4d775774` (en), `ebe2d41b7225` (en.conservador).
  - `comparar-pdfs.mjs cv-antes content/cv`: **IGUAL** nos 4 (texto normalizado, URLs das anotações, 2 páginas, título), inclusive o en conservador; links 5/4/5/4.
  - `CV_DIR=cv-antes npm test -- cv`: 16/16; `npm test -- cv` sobre os regerados: 16/16 (Node 24, `P:` maiúsculo).

- [x] 6. Se tudo igual, `git restore content/cv` e conferir os SHA-1 de antes; se algo diferir, parar e perguntar ao dono (spec §4.3) — *verified by:* E-005
  - 2026-12-21: texto igual nos 4, então `git restore content/cv`; SHA-1 voltaram aos de antes (`d378d396f1ec`, `7ca8a14f5ff2`, `c53d477c2113`, `df5e44819fa9`); `git status` sem nenhuma linha em `content/`.

- [x] 7. `README.md` (seção "Currículo"), `docs/modelo-de-conteudo.md` e `BRIEFING.md` (spec §4.4); `npm run lint:md` — *verified by:* E-006
  - 2026-12-21: `README.md` (seção "Currículo" entre "Publicação" e "Variáveis e visitas"), `docs/modelo-de-conteudo.md` (passos 1 a 3) e `BRIEFING.md` (linhas 5, 88, 229 a 231); `git grep -n -i -E "gerenciamento_curriculo|P:.Projects.PERSONAL|scripts/build.ps1" -- BRIEFING.md README.md docs` sem saída; `npm run lint:md`: 0 problemas.

- [x] 8. `.sdd/backlog.md`: tarefa nova em `abrir-repositorio` e `cv/**` em `dominio-proprio`; conferir que a linha da etapa em `constitution.md` §5 e em `roadmap.md` e a entrada do `CHANGELOG.md` (já feitas) estão corretas; `sddkit doctor` — *verified by:* E-008
  - 2026-12-21: `.sdd/backlog.md` (tarefa nova em `abrir-repositorio`; `cv/**` e `npm run cv:build` em `dominio-proprio`); `sddkit doctor`: clean (4 notas antigas do kit, nenhuma nova).

- [x] 9. Agente `conferir-conteudo` sobre `cv/*`, `README.md`, `docs/modelo-de-conteudo.md` e `BRIEFING.md`; `git grep` de `Mario_Henrique|entrevista|preparacao` em `cv/` — *verified by:* E-007
  - 2026-12-21: `conferir-conteudo`: **APTO** para `cv/*`, README, docs e as linhas do BRIEFING tocadas; sem e-mail, telefone, segredo nem caminho de usuário; K Entre Nós só como cargo de CTO; projeto de cliente sem autorização ausente; as variantes conservadoras não trazem a frase sobre IA. Observações para o dono: nome da pasta e de arquivos privados no README/BRIEFING (D), `.ia` público no `cv/` (F), PT "participação" × EN "contributed" (G), regra `h2#professional-experience` sem alvo (I), fatos sem fonte no repositório (J, aprovados por ele em 2026-12-07). `git grep -n -i -E "Mario_Henrique|entrevista|preparacao" -- cv` sem saída.

- [x] 10. `npm run verify` completo, antes de mover as pastas (Node 24, `P:` maiúsculo) — *verified by:* E-009 (1ª execução)
  - 2026-12-21: `fnm exec --using=24 npm.cmd run verify`, de `P:\ProjectsWEB\PESSOAL\portfolio`, `EXIT=0`: Vitest 383/383 (24 arquivos), testes de build 84/84 (5 arquivos), Playwright 272/272, Lighthouse 18 execuções sem falha de asserção. Log: `verify-1.log` no scratchpad.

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
