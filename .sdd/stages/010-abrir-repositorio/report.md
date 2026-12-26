# Report — Stage 010: abrir-repositorio

- **Started:** 2026-12-22 · **Closed:** 2026-12-26
- **Spec:** `spec.md` (com a Emenda 1) · **Final status:** done
- **Locked-by-audit:** round 5 · 2026-12-23 · fixed 6/13 · dismissed 0

---

## 1. What was delivered

O repositório `MarioHBS/portfolio` é público, com o histórico reescrito: os 93 commits, os 13 merges e os 93 trailers de coautoria de IA foram mantidos; autor e committer passaram ao `noreply` do GitHub; detalhes internos, projetos de cliente sem autorização e dados apontados na Emenda 1 viraram frases neutras. O repositório anterior ficou privado como `portfolio-privado`, a Vercel segue o novo e o site não mudou.

## 2. Ground-truth verification

| Claimed artifact | How it was verified | OK? |
|------------------|---------------------|-----|
| Repositório público, `main` e `develop` | `gh repo view` e `ls-remote` sem credencial (`checklist.md`, cenário 9) | yes |
| Nada proibido no histórico | prova sobre um clone anônimo e `gitleaks` 0 achados (cenário 9) | yes, com a ressalva do §7 |
| Hashes antigos inacessíveis | 31 `git fetch` recusados, 5 páginas com 404, controle com 200 (cenário 9) | yes |
| Repositório anterior privado e intacto | `gh repo view` e `ls-remote` contra a linha de base (cenário 8) | yes |
| Vercel ligada ao repositório novo | API do projeto (`repoId` do novo), sem deploy extra (`todo.md`, tarefa 15) | yes |
| Pasta de trabalho é um clone do novo | remotos, bloqueio de envio e identidade local (`todo.md`, tarefa 16) | yes |

## 3. Artifacts created/changed

- `README.md` — linha dizendo que o `npm run verify` local é a barreira.
- `.sdd/CHANGELOG.md`, `.sdd/constitution.md` (D-009, §5, §6), `.sdd/roadmap.md`, `.sdd/backlog.md` (quatro seções novas).
- `.sdd/stages/010-abrir-repositorio/` — spec, todo, evals, checklist, audit e este relatório.
- `.sdd/.sdd-manifest.json` e `.sdd/skills/sdd-close/SKILL.md` — atualização do kit (v4.12.1 para v4.12.2), incluída a pedido do dono.
- No histórico reescrito: textos de `BRIEFING.md`, `discovery.json`, `.sdd/**` e a retirada de uma asserção de `tests/unit/cv.test.ts`.

## 4. Acceptance criteria vs evidence

- [x] E-001, E-002 — `checklist.md`, cenários 1 e 2; `todo.md`, tarefa 2.
- [!] E-003 — frases e diff aprovados pelo dono; o veredito APTO não foi obtido (ver §7).
- [x] E-004, E-005, E-006, E-007 — `checklist.md`, cenário 7.
- [x] E-008 — `npm ci` e `npm run verify` no clone de prova (cenário 7).
- [x] E-009 — `checklist.md`, cenários 1 a 6, e a aprovação do dono na tarefa 11.
- [x] E-010 — `commit-map.txt` com 94 linhas (cabeçalho e 93 pares), fora do repositório. Os hashes citados em reports e specs de etapas fechadas não existem no repositório novo.
- [x] E-013, E-015, E-018 — `checklist.md`, cenários 8 e 9.
- [x] E-014 — diff do histórico reescrito (cenário 7) e arquivos do commit de fecho restritos a `README.md` e `.sdd/**`.
- [x] E-017 — caminhos locais em etapas fechadas ficam, decisão do dono (`todo.md`, tarefa 11).
- [x] E-021 — padrões proibidos 0 (cenário 7); a conferência final leu os quatro PDFs.
- [ ] E-011, E-012, E-016, E-019, E-020 — **pendentes de evidência posterior** (2026-12-26): dependem do commit, do push (X8) e do deploy. A evidência vai no `todo.md` local e entra no primeiro commit da etapa seguinte; se a medição falhar, a etapa reabre.

## 5. Local decisions made during implementation

- Os caminhos locais que sobram em etapas fechadas ficam.
- Os arquivos da atualização do kit entram no commit de fecho.
- As quatro pendências novas entraram também na fila provisória da constituição §5 e no roadmap, para o `sddkit doctor` não as tratar como órfãs.

## 6. What this stage exposes to the future

- Repositório público: todo commit novo é visível a qualquer pessoa. Antes de commitar, valem o limite da Q-003, o `conferir-conteudo` e o `noreply` como autor.
- Push na `main` publica em produção (D-005); o CI do GitHub não roda.
- `_backup-010/`, ao lado do repositório, guarda o espelho anterior, o `commit-map` e as listas privadas. Nada dela entra em repositório.

## 7. Divergences from the spec

- **O repositório foi aberto sem o veredito final do `conferir-conteudo`** (falha do executor). A conferência feita depois deu NÃO APTO por um item a corrigir: uma frase de etapa fechada dava uma pista indireta sobre material neutralizado, sem nome de cliente nem de projeto. O dono decidiu corrigir só a versão atual: a frase antiga continua no histórico público e aparece no diff do commit de fecho. Classe: observable reality.
- A ligação Vercel com o repositório foi medida pela API, não pelo painel.
- `vercel git disconnect` pediu uma confirmação não prevista; o dono religou pelo painel.
- O `push --dry-run` do script da troca de pasta falhou por a branch não ter upstream, o que não provava o bloqueio; a prova foi refeita na sessão nova.
- O trailer dos commits desta sessão é `Claude Sonnet 5.6`, não `5.5`; a contagem soma os dois.
- Os caminhos locais estão em 11 arquivos de texto, não em 9.

**O que a auditoria não pegou:** a porta do §4.8 pedia frases aprovadas, mas não o veredito APTO da conferência; e a verificação da troca de pasta se satisfazia com qualquer falha do `push --dry-run`.

**Como voltar atrás:** o código e os textos desta etapa voltam com `git revert`; a abertura do repositório é irreversível; a ligação da Vercel volta com `disconnect` e `connect` ao `portfolio-privado`.

## 8. Known debt

- Licença do repositório, apagar `portfolio-privado`, apagar `_backup-010` e GitHub Actions bloqueado: seções no `backlog.md`.
- Documentação: a funcionalidade está ligada, mas não há plano (`.sdd/documentation.json`); só o README mudou.
