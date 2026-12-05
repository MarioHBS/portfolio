# Report — Stage 005: conteudo-destaques

- **Started:** 2026-12-04 (spec travada em 2026-12-03) · **Closed:** 2026-12-04
- **Spec:** `spec.md` · **Final status:** done, com divergências (§7)
- **Locked-by-audit:** round 3 · 2026-12-03 · fixed 1/6 · dismissed 0. Foram 3 rodadas, todas corrigidas antes de travar. O que a auditoria deixou passar e só a implementação mostrou: (a) o período do teste do Fiado (a spec dizia 2022–2023; o dono corrigiu para "de 2022 até meados de 2025"); (b) o App 60+ tem 4 arquivos de teste, 2 deles não compilam, coisa que a ficha só revelou depois; (c) o rótulo "Dados/IA" vai no payload do modo conservador, sem aparecer na tela; (d) a spec travou antes das fichas do Biló e do App 60+, que entraram como emendas sem nova auditoria (achado F-05 da rodada 1, aceito como risco).

---

## 1. What was delivered

O conteúdo real do portfólio, nos dois idiomas:

- **5 estudos de caso** (Biló, App 60+ Conexão Babaçu, Fiado, Hub de Gestão de Projetos, sddkit), cada um com as 7 seções, de 250 a 600 palavras, decisões técnicas com motivo, como foi testado e status. 23 capturas sanitizadas (6, 5, 5, 5 e 2) e um diagrama de RLS no Hub.
- **Sobre:** linha do tempo com 5 entradas (inclui o cargo de CTO, com o K Entre Nós só no título, e o honeypot atribuído à dissertação do orientador) e stack por evidência: cada item cita um estudo de caso que o lista no stack e que segue visível no modo conservador.
- **Início** com Biló, App 60+ e Fiado, nesta ordem; capa limitada em 16:10 e galeria própria para capturas em retrato.
- **Variante `real-conservative`:** `npm run build:variants` gera `out-conservative/` com o conteúdo real; o sddkit e a frase sobre IA ficam de fora.
- **Testes do conteúdo real** (`content-real.test.ts`): slugs e ordem, links, palavras por idioma, stack por evidência, varredura do K Entre Nós, e-mail e telefone, termos de IA e de assistentes, imagens sem EXIF e até 300 KB.
- **Aprovação do dono** na revisão visual (2 temas, 360 e 1280 px, `/pt/` e `/en/`) em 2026-12-04.

## 2. Ground-truth verification

| Claimed artifact | How it was verified | OK? |
| --- | --- | --- |
| 10 arquivos de estudo de caso (5 × 2 idiomas) | `git ls-files content/projects` mostra 10 `.mdx` | yes |
| 23 capturas | `git ls-files public/projects` mostra 23 `.webp`/`.png`; o teste confere o bloco VP8, ausência de EXIF e o limite de 300 KB | yes |
| `npm run verify` verde | execução em 2026-12-04, código 0: 108 e2e; no mesmo dia `npm test` deu 304 testes de unidade em 18 arquivos e a execução anterior, 47 de build | yes, no Node v25.2.0 (§7) |
| Quatro saídas de build | `npm run build:variants` termina sem erro (`out-fixture`, `out-fixture-conservative`, `out-conservative`) e `out-conservative` está no `exclude` do `tsconfig.json` | yes |
| `content-real.test.ts` exige os 5 destaques | `PENDING_SLUGS` vazio; mutações do teste de IA e do K Entre Nós derrubaram o teste e foram revertidas | yes |
| Linha do tempo (5 entradas) e stack (3 áreas) | leitura de `content/site/pt-BR.json` | yes |
| `conferir-conteudo` APTO | veredito final e delta no `checklist.md`, cenário 2 | yes |
| Repositórios de origem sem escrita desta etapa | `git status` antes e depois, cenário 5; as diferenças são commits do dono | yes |
| Aprovação do dono | declaração "aprovado", cenários 3 e 4 do `checklist.md` | yes |
| Nenhuma ação externa | sem push, deploy, loja, e-mail nem pagamento; branch local `etapa-005-conteudo-destaques` | yes |

## 3. Artifacts created/changed

- Conteúdo: `content/projects/{antologias-bilo,app-60-conexao-babacu,fiado,hub-gestao-projetos,sddkit}/{pt-BR,en}.mdx`, `content/site/{pt-BR,en}.json` (linha do tempo e stack), `public/projects/<slug>/*.webp|png`
- Capa e galeria: `src/components/ProjectCard/`, `src/components/ProjectGallery/` (CSS Modules)
- Build: `scripts/build-variant.mjs` (variante `real-conservative`), `package.json`, `tsconfig.json`
- Testes: `tests/unit/content-real.test.ts` (novo); `tests/build/{projects,pages,output}.test.ts` e `tests/e2e/*` reescritos para o conteúdo real
- Documentação: `docs/modelo-de-conteudo.md`, `README.md`
- SDD: `spec.md` com as emendas 1 (App 60+) e 2 (Biló) em §4.5, `perguntas.md`, `checklist.md`, `evals.md`; no nível do projeto, `backlog.md`, `constitution.md` (Q-010), `roadmap.md` e `CHANGELOG.md` (Esperanto)
- 17 commits na branch, 70 arquivos alterados

## 4. Acceptance criteria vs evidence

- [!] E-001 — `verify` verde, mas em Node v25.2.0 e não no 24 (§7)
- [x] E-002 a E-018 — *evidence:* `checklist.md`, cenários 1 a 5; E-017 é a aprovação do dono; E-016, o `conferir-conteudo` APTO

## 5. Local decisions made during implementation

- A 7ª seção do Biló fala em áreas gerais (pagamentos e operação), sem citar itens do backlog do cliente.
- O texto do Biló não menciona a coautoria de IA, conforme a spec §4.2 e a resposta do dono; só o sddkit e a frase `about.method.aiStatement` falam de IA.
- Os textos dos 4 projetos que não são o sddkit não citam IA, Claude nem assistentes; um teste novo garante isso, exceto o rótulo "Dados/IA" em `messages/`.
- As capturas do App 60+ são do navegador, de uma cópia com ajustes só para capturar, e o texto diz isso.
- O Biló diz que preços, taxas e vagas das capturas são inventados; o dono confirmou que mostrar o valor não é cobrar no envio.
- O Fiado diz "não havia registro de uso da nova versão nem de publicação em loja" (27/11/2026).
- Esperanto como 3º idioma foi pedido durante a etapa; ficou fora da 005, registrado como `idioma-esperanto` no backlog, com Q-010, antes de `curriculo-e-github`.

## 6. What this stage exposes to the future

- **idioma-esperanto:** exige um `eo.mdx` por projeto (5), `messages/eo.json`, `content/site/eo.json` e a atualização do `checkContent`. O `content-real.test.ts` itera `routing.locales`, então cobre o novo idioma sozinho, mas as expressões de termos proibidos (`IA|AI`, `assistente|assistant`) e o limite de 250 a 600 palavras valem por idioma e precisam de equivalentes em Esperanto. Ler Q-010 antes.
- **curriculo-e-github:** os "projetos menores" têm texto em `messages/` até lá (F-10); os secundários entram na tabela de 004.
- **seo-a11y-desempenho:** o conteúdo real agora existe para medir; a rota `_vazio` sumiu. O `alt` tem até 250 caracteres, e a página Sobre e as 5 páginas já têm 360 px sem rolagem horizontal.
- **publicacao:** varrer o histórico e `.sdd/` por e-mail e detalhes do K Entre Nós (F-13); decidir o que fazer com as capturas do sddkit acessíveis por URL no modo conservador (F-08); a demonstração do Biló responde 200 em `https://www.editorabilo.com.br/` (verificado em 2026-12-04).
- Quem editar conteúdo: rodar `conferir-conteudo` antes de commitar `content/`, `messages/` ou `public/projects/`. Os testes rodam pelo PowerShell a partir de `P:\` (maiúsculo).

## 7. Divergences from the spec

- **Node (refuted premise):** a spec e E-001 pedem Node 24; o shell rodou Node v25.2.0. Tudo ficou verde, mas o requisito não foi cumprido literalmente (E-001 `[!]`). Reverificar em Node 24 antes de `publicacao`.
- **Fiado (observable reality):** o período do teste informal é "de 2022 até meados de 2025" (declaração do dono), não 2022–2023 como na spec.
- **App 60+ (observable reality):** a ficha mostra 4 arquivos de teste, 2 dos quais não compilam com `google_fonts` 6.3.0; e 4 atividades por módulo, não "três ou quatro".
- **Biló (intent):** a coautoria de IA fica deliberadamente fora do texto, ao contrário do que a ficha permitiria dizer.
- **Emendas sem auditoria:** as emendas 1 e 2 entraram na spec já travada, sem nova rodada do `sdd-audit` (risco aceito na rodada 1, F-05).
- **Pós-conferência:** a conferência final achou 2 itens para corrigir (Biló citava itens do backlog do cliente; Fiado afirmava "não estava em uso" sem fonte firme); ambos foram corrigidos e a reconferência delta deu APTO.
- **Fora do escopo congelado:** o pedido do Esperanto foi desviado para o backlog em vez de crescer a etapa.

## 8. Known debt

- **F-07:** o rótulo "Dados/IA" vai no payload de `out-conservative/` sem aparecer na tela. Sem ação na 005.
- **F-08:** as capturas do sddkit ficam acessíveis por URL direta no modo conservador (spec §6). Tratar em `publicacao`.
- **F-10:** texto de "projetos menores" em `messages/` até `curriculo-e-github`.
- **F-13:** e-mail e detalhes do K Entre Nós em `.sdd/`; varrer na `publicacao`.
- **Q-010** (Esperanto: quem revisa a tradução, tudo ou o essencial, rótulo do seletor) segue aberta e bloqueia `idioma-esperanto`.
- **Biló** (fora do portfólio): uma observação sobre o site do cliente foi passada ao dono. Não foi alterado.
- **App 60+:** 2 dos 4 arquivos de teste não compilam com `google_fonts` 6.3.0, e a cópia usada nas capturas tem ajustes de compatibilidade fora do repositório do dono.
- A `constitution.md` passou de 24 KB (aviso informativo do `sddkit doctor`); e `checklist.md` carrega avisos antigos de `markdownlint` (MD038, MD012).
