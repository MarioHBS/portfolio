# Checklist — Stage 010: abrir-repositorio

- **Evals:** E-001 a E-021

> Um cenário por item da checklist do `BRIEFING.md` §10 e um por ação externa. Preencher na execução, com a saída real. Nenhum termo interno nem e-mail pessoal neste arquivo: ele também vai a público.

---

## Scenario 1 — Segredos em todo o histórico (BRIEFING §10, item 1; E-001)

- **Call / action:** `gitleaks git --log-opts="--all" --redact` (v8.30.1) no espelho; `git log --all --name-only` filtrado por nomes de arquivo de segredo; `git grep` dos padrões de conexão e de chave sobre `git rev-list --all` (2026-12-25).
- **Expected:** nenhum segredo real.
- **Obtained:** `gitleaks`: 80 commits lidos (os 93 menos os 13 merges, que não têm diff próprio), cerca de 2,27 MB, nenhum achado, código 0. Nomes de arquivo: só `.env.example` (modelo, só nomes) e `.sdd/.session.json` (sai na reescrita). Padrões de conexão e de chave: só a própria spec desta etapa, que cita os padrões (falso positivo).

## Scenario 2 — Dados pessoais, PDFs e mensagens no histórico (E-001)

- **Call / action:** varredura de todos os blobs de texto e mensagens por e-mail, telefone, CEP, CPF/CNPJ e valores; texto dos 12 blobs de PDF extraído; mensagens procuradas por hash e por termos internos (2026-12-25).
- **Expected:** nenhum dado pessoal de terceiros; nenhuma mensagem com termo interno ou hash.
- **Obtained:** e-mails: só os de exemplo, o `noreply` do dono e o da coautoria. Telefone, CEP, CPF e CNPJ: nenhum. Valores em reais: só os das capturas do estudo de caso Fiado. PDFs: 8 de `content/cv/` sem e-mail, telefone nem CEP; 4 de fixture são texto de teste. Mensagens: nenhuma cita hash; nenhuma cita detalhe interno além do nome que já é público no cargo. Imagens: 24 raster abertas uma a uma pelo conferente, sem dado pessoal real visível (a confirmação do dono sobre títulos de demonstração fica na tarefa 9); o único blob antigo, um SVG de fixture, só tem o texto de exemplo.

## Scenario 3 — Capturas de projetos privados (BRIEFING §10, item 3)

- **Call / action:** lista das capturas em `public/projects/` no `HEAD` reescrito (2026-12-26): `antologias-bilo` 6, `app-60-conexao-babacu` 5, `fiado` 5, `hub-gestao-projetos` 5, `sddkit` 2.
- **Expected:** dados fictícios ou desfocados, confirmados pelo dono por escrito.
- **Obtained:** conferente: nenhum dado pessoal real, segredo, barra de endereço nem notificação. Dono (2026-12-25): os títulos do painel do cliente são inventados. Dono (2026-12-26): confirmou a lista inteira ("confirmo as capturas e as autorizações").

## Scenario 4 — Autorização dos clientes exibidos (BRIEFING §10, item 4)

- **Call / action:** declarações do dono já registradas na constitution (Q-003), no `CHANGELOG.md` e no checklist da 005.
- **Expected:** autorização por escrito para cada cliente exibido.
- **Obtained:** Antologias Biló, App 60+, IESM e Reserva Lugar: declaração de 2026-11-27. Cargo de CTO no K Entre Nós: a empresa viu o texto (declarações de 2026-12-03 e 2026-12-04). Dono (2026-12-26): confirmou que seguem válidas. Checklist e diff aprovados no mesmo dia.

## Scenario 5 — Telefone e endereço residencial (BRIEFING §10, item 5)

- **Call / action:** cenário 2 (blobs, mensagens e os 12 blobs de PDF do histórico).
- **Expected:** nenhum.
- **Obtained:** nenhum telefone nem CEP em blob de texto, mensagem ou PDF.

## Scenario 6 — Links externos (BRIEFING §10, item 6)

- **Call / action:** `npm run verify` no clone de prova (inclui `tests/build/pages.test.ts` e `tests/e2e/pages.spec.ts`); `git grep -n 'target="_blank"' -- src` (2026-12-26).
- **Expected:** todo link externo com `rel="noopener noreferrer"`.
- **Obtained:** verde; `target="_blank"` só em `src/components/ExternalLink/ExternalLink.tsx`, com o `rel`.

## Scenario 7 — Prova da reescrita (E-004 a E-008, E-010, E-014, E-021)

- **Call / action:** contagens e buscas em `reescrito.git`; diff, `npm ci` e `npm run verify` em `verificacao` (Node 24.22.3, de `P:` maiúsculo); `gitleaks` (2026-12-26).
- **Expected:** nada some, nada proibido sobra, o site não muda.
- **Obtained:**
  - Commits 93 (espelho 93), merges 13 (13), trailers `Co-Authored-By: Claude Sonnet` 93 (93).
  - Mensagens: o hash muda só pela linha aprovada (1 sai, 1 entra).
  - Autor e committer: só o `noreply`. E-mail antigo: 0 em blobs e em log.
  - Padrões proibidos: 0 em blobs de todos os commits, 0 em mensagens, 0 por `git log -S`.
  - `.sdd/.session.json`: em nenhum commit. 28 PDFs e imagens de `content/cv/` e `public/` com o mesmo SHA-1.
  - Diff contra o `develop` antigo: 20 arquivos; fora de `.sdd/`, só `BRIEFING.md`, `discovery.json` e `tests/unit/cv.test.ts`.
  - `gitleaks`: 80 commits, 0 achados.
  - `npm ci` e `npm run verify` com código 0: Vitest 383 (unidade) e 84 (build), Playwright 272, Lighthouse sem asserção reprovada.

## Scenario 8 — Porta antes de abrir (spec §4.8; E-013, E-018)

- **Call / action:** `git ls-remote` e `clone --mirror` do repositório novo, ainda privado, com a mesma prova do cenário 7 sobre o clone e `gitleaks`; `gh repo view`, `git ls-remote` e `gh run list` dos dois repositórios (2026-12-26).
- **Expected:** só `main` e `develop` nos hashes da reescrita, nada proibido, o antigo privado e igual à linha de base.
- **Obtained:**
  - Refs: só `main` e `develop`, em `28f1579`; branch padrão `main`; 0 forks; privado.
  - Commits 93, merges 13, trailers 93; mensagens diferem do espelho só pela linha aprovada.
  - Autor e committer: só o `noreply`. E-mail antigo: 0. Padrões proibidos: 0 em blobs, mensagens e `git log -S`.
  - `.sdd/.session.json`: em nenhum commit. 28 PDFs e imagens iguais aos do espelho. `gitleaks`: 80 commits, 0 achados.
  - Caminhos locais: 11 arquivos de texto em `develop`, a decisão registrada na tarefa 11.
  - `portfolio-privado`: privado, refs iguais à linha de base. Repositório novo: nenhuma execução de Actions.
  - Pasta antiga sem `origin`; pasta nova é a de trabalho, com o envio bloqueado.

## Scenario 9 — Repositório público (X7; E-015)

- **Call / action:** `gh repo edit --visibility public`, depois de autorização e segunda confirmação; `ls-remote` e `clone --mirror` sem credencial; a prova do cenário 7 e `gitleaks` sobre o clone anônimo; `git fetch` e página web dos hashes antigos (2026-12-26).
- **Expected:** público, mesmos refs, nada proibido, nenhum hash antigo acessível.
- **Obtained:**
  - `gh repo view`: `PUBLIC`, branch padrão `main`, 0 forks. `portfolio-privado`: `PRIVATE`.
  - Clone anônimo: só `main` e `develop` em `28f1579`; 93 commits, 13 merges, 93 trailers; só o `noreply`; e-mail antigo 0; padrões proibidos 0; `.sdd/.session.json` ausente; `gitleaks` 0 achados.
  - Hashes antigos citados em `.sdd/`: 31 buscados pelos 40 caracteres, 31 recusados (`not our ref`); nenhum par do `commit-map` manteve o hash.
  - Web: 5 hashes antigos com 404; controle com o hash novo, 200.
  - Site em `/pt/` → 200.
