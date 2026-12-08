# Evals — Stage 007: curriculo-e-github

## Acceptance evaluations

- [ ] E-001 — `npm run verify` verde em Node 24, rodado de `P:\` — type: test — phase: close — evidence: saída do comando
- [ ] E-002 — o Início tem, em pt, en e eo, o botão de currículo com o texto de `Home.cv.download`, o `href` da spec §4.2 e `hreflang` certo (em eo, o PDF em inglês); o download devolve `application/pdf` — type: test — phase: build — evidence: e2e
- [ ] E-003 — `out/cv/` tem exatamente os 2 arquivos, byte a byte iguais à variante normal; `out-conservative/cv/`, iguais à conservadora; a outra variante não existe em nenhuma saída — type: test — phase: build — evidence: testes de build
- [ ] E-004 — nenhum dos 4 PDFs tem telefone, e-mail, nome de cliente sem autorização nem link `mailto:` ou `tel:`; o nome K Entre Nós aparece uma vez, com o título e a frase do cargo — type: test e inspection — phase: build — evidence: `cv.test.ts`; mutação com o currículo antigo (por `CV_DIR`) derruba o teste; busca por detalhes internos feita fora do repositório, registrada no `checklist.md` sem a lista
- [ ] E-005 — os PDFs conservadores não citam `IA`/`AI`, Gemini, Claude nem sddkit (o cargo de Assistente financeiro continua neles); os normais trazem o `aiStatement` do idioma — type: test — phase: build — evidence: `cv.test.ts`
- [ ] E-006 — `checkContent` acusa PDF faltando, arquivo extra em `content/cv/`, arquivo que não é PDF e PDF acima de 300 KB — type: test — phase: build — evidence: `content-check.test.ts`
- [ ] E-007 — `/<idioma>/projetos/` mostra os 5 cartões e a tabela com as linhas da spec §4.4, na ordem, com período, stack e link (só o Placar tem link; os outros mostram "Sem link público"); nenhuma linha tem página própria; os filtros e o contador contam as linhas — type: test — phase: build — evidence: testes de build e e2e
- [ ] E-008 — `Python` aparece na stack de Sobre nos dois modos, com evidência visível — type: test — phase: build — evidence: `content-real.test.ts` e teste de build
- [ ] E-009 — o site e os PDFs não citam projetos de cliente, projeto de cliente sem autorização, a integração ligada a esse projeto nem o nome de evento ou de pessoa de cliente — type: inspection — phase: close — evidence: busca em `content/` e no texto dos PDFs, feita fora do repositório, e relatório do `conferir-conteudo`
- [ ] E-010 — cada linha tem o mesmo sentido em pt-BR, en e eo, e todo fato tem fonte — type: inspection — phase: close — evidence: `conferir-conteudo` APTO
- [ ] E-011 — a 360 px, Início e Projetos não rolam na horizontal nos três idiomas, e o botão novo tem ao menos 44 px de altura — type: test — phase: build — evidence: e2e
- [ ] E-012 — o dono aprovou os 4 PDFs antes de entrarem no Git (rodada A) e a tabela com o Esperanto (rodada B) — type: inspection — phase: close — evidence: `checklist.md` e `git log` dos PDFs posterior à aprovação
- [ ] E-013 — os originais do currículo não mudaram; nenhuma ação externa além da spec §4.6, feita com autorização — type: inspection — phase: close — evidence: datas dos arquivos antes e depois, `git status`, `git branch -vv`
