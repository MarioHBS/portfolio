<!-- STAGE REPORT — produced by sdd-close.
     Becomes input context for the next stage. Must stand alone.
     No "done" claim without verification (see section 2).
     Write the content in the project language (Settings > Language). -->

# Report — Stage 010-A: cv-no-repositorio

- **Started:** 2026-12-21 · **Closed:** 2026-12-22
- **Spec:** `spec.md` · **Final status:** done
- **Locked-by-audit:** round 3 · 2026-12-21 · fixed 2/8 · dismissed 0 (as 3 rodadas acharam 17, 8 e 8 itens; o que a auditoria não pegou está no §7)
- **Peso:** `full` · **Commits na branch `etapa-010-A-cv-no-repositorio`:** `6de3e84` (spec), `7a250ef` (fontes de `cv/` e `cv:build`), `e5ca3c0` (README, docs, BRIEFING), `e4cf607` (evidência das tarefas 1 a 10), mais o commit de fecho. Nenhum push.

---

## 1. What was delivered

As fontes do currículo do site e o comando que gera os 4 PDFs passaram a viver **dentro do repositório**: `cv/` (5 arquivos) e `npm run cv:build`, que gera os 4 PDFs em `cv/dist/` e só então os copia, de uma vez, para `content/cv/`. O que o site publica **não mudou**: os 4 PDFs de `content/cv/` têm os mesmos SHA-1 de antes, e a regeneração a partir de `cv/` deu texto, links, título e 2 páginas iguais.

Fora do repositório, quatro ações externas locais (X1 a X4): apagar da pasta privada os 2 `.md` do site e as saídas deles; reunir as duas pastas sob `P:\ProjectsWEB\PESSOAL\portfolio-e-curriculo\` (`portfolio-web` e `gerenciamento-curriculo`); ajustar as permissões do Claude dos dois lados; migrar a memória do Claude. Nenhuma publicou nada: sem push, sem deploy, `main` e `origin/*` intactos.

Dois desvios da spec, ambos aceitos ou sem perda (§7): a memória migrou com 9 notas, não 5; e a cópia de segurança do scratchpad deixou de existir depois de medida.

## 2. Ground-truth verification

| Claimed artifact | How it was verified | OK? |
|------------------|---------------------|-----|
| `cv/` com 5 arquivos | `git ls-files cv` lista `Curriculo_site_PT.md`, `Resume_site_EN.md`, `resume.css`, `filtro_conservador.lua`, `build.ps1` | yes |
| 4 cópias fiéis | `sha1sum` de `cv/` = `1cb9e494f8d2`, `c4d065991834`, `a57f28cac649`, `e2245b525cb2` (os dos originais, tarefa 1) | yes |
| `npm run cv:build` | `package.json:22`; execução com código 0, 4 PDFs de 91971 a 105715 B (E-002); 5 falhas provadas sem tocar `content/cv/` (E-003) | yes |
| `/cv/dist/` ignorado | `git check-ignore -v cv/dist/x.pdf` → `.gitignore:27` | yes |
| `content/cv/` inalterado | `git diff develop --stat -- content` vazio; os 4 SHA-1 iguais aos de `develop` | yes |
| README e docs | seção "Currículo" entre "Publicação" e "Variáveis e visitas"; `docs/modelo-de-conteudo.md` manda rodar `npm run cv:build`; `git grep` dos padrões proibidos sem saída | yes |
| Backlog e doctor | `cv/**` nos footprints de `dominio-proprio` e tarefa nova em `abrir-repositorio`; `sddkit doctor` clean | yes |
| X1 (pasta privada) | manifesto 37 → 27 arquivos, só sumiram os 10 previstos, 0 alterados | yes |
| X2 (pastas) | as duas existem nos caminhos novos e não nos antigos; refs, status e remoto iguais ao baseline (E-011) | yes |
| X3 (permissões) | JSON dos dois arquivos válido; leitura de `gerenciamento-curriculo\resume.css` sem pedido; `portfolio-web\.claude\settings.json` sem diff | yes |
| X4 (memória) | pasta nova com 9 notas e índice; pasta antiga sem `memory/` e com 24 `.jsonl` (o do baseline) | yes, com desvio (§7) |
| `verify` verde | `EXIT=0` antes e depois da mudança de pasta: Vitest 383/383, build 84/84, Playwright 272/272, Lighthouse 18 execuções sem falha | yes |
| Nada externo além de X1 a X4 | `main`, `origin/main` e `origin/develop` iguais ao baseline; `git diff develop -- src messages tests next.config.ts vercel.json content` vazio | yes (só prova ausência de push desta máquina; deploy não consultado) |
| Cópia de segurança dos 13 arquivos | existia em 2026-12-21; em 2026-12-22 `cv-originais-20261221/` e `cv-antes/` estavam **sem arquivos** | **no** (§7) |

## 3. Artifacts created/changed

- `cv/Curriculo_site_PT.md`, `cv/Resume_site_EN.md` — textos do currículo do site (cópia byte a byte dos da pasta privada; passam a ser a fonte).
- `cv/resume.css`, `cv/filtro_conservador.lua` — estilo e filtro do modo conservador (cópias).
- `cv/build.ps1` — gera os 4 PDFs em `cv/dist/` com o Chrome (perfil temporário, `Start-Process -Wait`), confere os 4 e só então copia para `content/cv/`; tudo ou nada.
- `package.json` — script `cv:build`. `.gitignore` — `/cv/dist/`.
- `README.md` (seção "Currículo"), `docs/modelo-de-conteudo.md`, `BRIEFING.md` — fluxo novo; tiraram o caminho da pasta privada dos textos.
- `.sdd/backlog.md`, `.sdd/constitution.md`, `.sdd/roadmap.md`, `.sdd/CHANGELOG.md` — etapa e tarefa nova em `abrir-repositorio`.
- Fora do repositório: `portfolio-e-curriculo\portfolio-web` e `…\gerenciamento-curriculo`; `portfolio-web\.claude\settings.local.json` (chave `permissions`) e `gerenciamento-curriculo\.claude\settings.json` (`additionalDirectories`); memória em `C:\Users\Windows\.claude\projects\p--ProjectsWEB-PESSOAL-portfolio-e-curriculo-portfolio-web\memory\`.

## 4. Acceptance criteria vs evidence

Todos os critérios estão em `evals.md`, cada um com a evidência registrada ali e no `todo.md`.

- [x] E-001 a E-008 — cópias fiéis, `cv:build`, falhas provadas, PDFs regerados iguais, restore, README e docs, `conferir-conteudo` APTO, backlog.
- [x] E-009 — `verify` verde duas vezes (antes e depois da mudança de pasta); a 2ª teve antes uma rodada com código 1 por carga da máquina (§7).
- [x] E-010 a E-013 — X1 a X4. E-013 com o desvio das 9 notas, aceito pelo dono.
- [x] E-014 e E-015 — nenhuma ação externa além das quatro; produção e conteúdo publicado intactos.

## 5. Local decisions made during implementation

- `cv:build` usa `pwsh` (7.7.1), `pandoc` (3.9.0.2) e o Chrome instalado; falha com mensagem e código 1 se faltar qualquer um.
- `settings.local.json` do `portfolio-web` recebeu o acesso à pasta privada; o `settings.json` versionado não foi tocado, para não ir ao repositório público.
- A pasta nova da memória é a de chave `p--…` minúscula; o disco do Windows não distingue `p` de `P`, mas o Claude cria memórias separadas conforme a letra com que o VS Code abre. O portfólio continua abrindo com `p:` minúsculo; `npm test` e `npm run verify` rodam de `P:` maiúsculo (nota `vitest-letra-de-unidade`).
- A nota `reference_pastas-dos-projetos-destaque` ganhou o caminho de `gerenciamento-curriculo` (2026-12-21, a pedido do dono).

## 6. What this stage exposes to the future

- Para a `abrir-repositorio`: `cv/` e `content/cv/` serão públicos. A tarefa nova no `backlog.md` manda varrer `cv/` e os PDFs e decidir os caminhos antigos que sobram em specs e checklists de etapas fechadas (004, 007, 009). `BRIEFING.md` ainda cita nomes de arquivos privados (observação D do `conferir-conteudo`).
- Para a `dominio-proprio`: `cv/**` entra nos footprints, porque o endereço do site está nos currículos.
- Ao editar o currículo: mudar `cv/`, rodar `npm run cv:build` e commitar `content/cv/`. A pasta privada não é mais fonte do site; `cv/resume.css` e o filtro podem divergir das cópias de lá.

## 7. Divergences from the spec

- **X4, 9 notas em vez de 5 (aceito pelo dono em 2026-12-22).** A pasta nova tem as 9 notas e o índice de 9 linhas; as 4 que a spec §4.6 mandava excluir (`agentes-e-skills-escolhidos`, `placar-estado-do-repositorio`, `pastas-dos-projetos-destaque`, `perfil-github`) migraram também. Nenhuma nota se perdeu. Além disso, o `memory/` antigo já estava apagado antes de o dono aceitar a lista, contra o risco da §6 ("não apagar a antiga antes de o dono ver a nova sessão mostrar as 5 notas"); quem gravou e apagou, e se a confirmação separada existiu, **não está registrado** e o executor não observou. Classe: nenhuma das três da tabela do README (não é divergência entre documentação, decisão e código; é desvio de procedimento sem perda).
- **Cópia de segurança do scratchpad perdida.** `cv-originais-20261221/` (13 arquivos) e `cv-antes/` (4 PDFs) estavam vazias em 2026-12-22, embora a medição de 2026-12-21 as tenha dado como existentes (E-010, tarefa 1). Causa desconhecida. Nada se perdeu: os 2 `.md` estão em `cv/` e commitados, os 4 PDFs de antes estão em `develop`, os 8 arquivos de `dist/` apagados pela X1 se refazem com `cv:build`, e o `build.ps1` original segue na pasta privada. As duas pastas vazias foram apagadas.
- **Baseline da tarefa 12 antes da X1.** A spec (§4.5) pedia o baseline imediatamente antes da X2; ele foi tirado antes da X1, com os 2 `.md` ainda listados no status da pasta privada. O E-011 explica a diferença. Sem efeito sobre o resultado.
- **2ª execução do `verify`: uma rodada com código 1.** Timeout de 180 s em `csp.spec.ts:40` e `performance` do Lighthouse de 0,70 a 0,77, com o Playwright de outro projeto rodando ao mesmo tempo. Repetido com a máquina livre: `EXIT=0`. A causa (carga da máquina) é inferida, não provada.
- **Premissa P2 não testada.** "Chrome do dono aberto durante `cv:build`": não havia Chrome em execução quando a tarefa 4 rodou; a proteção é só o `--user-data-dir` temporário.
- **Execução da X2 não observada.** O dono executou a X2; o executor mediu só o estado depois.
- **O que a auditoria não pegou:** que uma cópia de segurança em scratchpad pode sumir antes do fecho, e que o apagamento da memória antiga poderia vir antes do aceite. Fica a lição: cópia de segurança de ação irreversível vai para fora do scratchpad (por exemplo, para dentro da pasta da etapa) ou o fecho não a promete.

## 8. Known debt

- **`cv/` e os PDFs ficam públicos** na `abrir-repositorio` (marcas `.ia` incluídas). A tarefa nova no backlog cobre a varredura. A premissa "o PDF normal já está publicado" vale enquanto `SITE_CONSERVATIVE_MODE` continuar indefinida na Vercel (o dono confirmou a variável inexistente em 2026-12-22).
- **Observações do `conferir-conteudo` (tarefa 9) para o dono:** nome da pasta e de arquivos privados no README e no BRIEFING (D); `.ia` público no `cv/` (F); "participação" em PT × "contributed" em EN (G); regra `h2#professional-experience` do filtro sem alvo (I); fatos sem fonte no repositório, aprovados pelo dono em 2026-12-07 (J).
- **Fragilidade do e2e sob carga:** `csp.spec.ts:40` tem timeout fixo de 180 s e o Lighthouse mede `performance` com CPU compartilhada; ambos podem falhar numa máquina ocupada sem defeito no código. Sem ação agora.
- **Kit SDD:** `sddkit doctor` traz notas antigas (kit v4.12.1 atrás da v4.12.2, nível de documentação não confirmado, agente `sdd-audit` sem `model:`). Não vêm desta etapa.
- **Memória:** a pasta `gerenciamento-curriculo` ganhou uma memória própria com 2 notas, que a spec não previa.
