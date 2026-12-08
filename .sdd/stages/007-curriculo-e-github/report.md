# Report — Stage 007: curriculo-e-github

- **Started:** 2026-12-07 · **Closed:** 2026-12-07
- **Spec:** `spec.md` · **Final status:** done, com divergências (§7)
- **Locked-by-audit:** round 3 · 2026-12-07 · fixed 5/2 · dismissed 0. A auditoria pagou: barrou um comando que não geraria nada, um teste que apagaria um emprego do currículo e um projeto sem autorização. O que só a implementação mostrou: (a) o `resume.css` do dono força quebra de página no inglês; (b) a tradução do PIBIC perdeu o "Undergraduate"; (c) o período de um emprego estava errado no currículo original.

---

## 1. What was delivered

- **Currículo para download** no Início: português em `/pt/`, inglês em `/en/` e `/eo/` (o botão avisa), em versão pública revisada pelo dono, sem telefone e sem e-mail.
- **Modo conservador também no currículo:** cada saída leva só a variante do modo; a outra não tem URL.
- **Tabela "Outros projetos"** com 6 projetos nos três idiomas: Rebalanceamento Inteligente, Placar interativo (com link do código), Pac-Man Party, IESM Controle de Frequência, Reserva Lugar e HoneypotLabsac.
- **`Python`** na stack por evidência de Sobre.
- **Aprovação do dono:** PDFs (rodada A) e mudanças, tabela e botão (rodada B), em 2026-12-07.

## 2. Ground-truth verification

| Claimed artifact | How it was verified | OK? |
| --- | --- | --- |
| 4 PDFs do currículo | `content/cv/` e `git ls-files`; `cv.test.ts` lê o texto, o título e os links dos 4 | yes |
| `/cv/` em cada saída | `out/cv/` e `out-conservative/cv/` têm os 2 arquivos; `tests/build/cv.test.ts` compara byte a byte com a variante do modo, nas 4 saídas | yes |
| 6 linhas de tabela × 3 idiomas | 18 `.mdx` no `git ls-files`; `out/pt/projetos/index.html` tem 6 linhas | yes |
| `npm run verify` verde | 2026-12-07, Node 24.22.3, de `P:\`, sobre os PDFs finais: 366 de unidade, 66 de build, 139 e2e | yes |
| Nada de nomes de clientes, projeto de cliente sem autorização nem nome de evento no site | busca em `content/`, `messages/` e `public/`: nenhum resultado | yes |
| Originais do currículo intactos | comparação de nome, tamanho e data dos 25 arquivos antes e depois de cada geração: 0 diferenças | yes |

## 3. Artifacts created/changed

- `content/cv/{pt-BR,en}[.conservador].pdf`, `src/content/cv.ts` (`CV`, `CV_FILES`, `cvSourceFile`), `src/app/cv/[file]/route.ts`.
- `src/content/check.ts`: `checkContent` exige os 4 PDFs (começo `%PDF-`, até 300 KB).
- `src/app/[locale]/page.tsx` e `page.module.css`: botão; `messages/*.json`: `Home.cv.download`.
- `content/projects/{rebalanceamento-inteligente,placar-interativo,pacman-party,iesm-controle-frequencia,reserva-lugar,honeypot-labsac}/`.
- `tests/unit/cv.test.ts` e `tests/build/cv.test.ts` (novos); dependência de desenvolvimento `unpdf` ^3.0.0.
- `docs/modelo-de-conteudo.md` ("Currículo em PDF"), ADR-002 (Amendment 6), ADR-007 (Amendment 1), `.claude/agents/conferir-conteudo.md`.
- **Fora do repositório:** `Curriculo_site_PT.md` e `Resume_site_EN.md` (com os PDFs e DOCX em `dist/`) na pasta privada do currículo.

## 4. Acceptance criteria vs evidence

Evidência de `E-001` a `E-013` em `checklist.md` e na §2. Todos atendidos.

## 5. Local decisions made during implementation

- O inglês usa o identificador `#experience` no título de experiência, para não cair na quebra forçada do `resume.css` do dono; o bloco `.ia` do sddkit leva `break-inside: avoid`.
- "Gemini CLI" fica no PDF normal, como um dos agentes que o sddkit atende; não é a integração com a API, que saiu.
- O botão do Início passou a centralizar o texto e ter folga vertical, porque o rótulo em Esperanto quebra em duas linhas.
- `cv.test.ts` usa limite de 30 s: a primeira leitura de PDF passa dos 5 s padrão.

## 6. What this stage exposes to the future

- Projeto novo: três arquivos `.mdx`; `featured: false` entra só na tabela.
- Currículo novo: seguir "Currículo em PDF" em `docs/modelo-de-conteudo.md`; o texto em PDF passa pela leitura do dono antes do Git.
- `publicacao` regenera os PDFs com o endereço do site (linha no `backlog.md`).

## 7. Divergences from the spec

- **PDFs mudaram depois da rodada A:** "Undergraduate Research Fellow", título do Hub, a frase do Fiado e o layout. O dono aprovou de novo antes de entrarem no Git.
- **Ordem das tarefas:** a 3 (tabela) veio antes da 1 e da 2, enquanto a autorização não chegava.
- **Falha intermitente:** numa execução do `verify`, "clicar em Projetos leva a /pt/projetos/" falhou; passou na repetição e 8 vezes seguidas isolado.

## 8. Known debt

- **PDFs sem o endereço do site:** depende do domínio (Q-002).
- **Originais do dono:** o currículo original ainda diz que a Quatro Consultoria é atual (o período correto é 07/2018 – 11/2019), e o inglês original está desatualizado.
- **Nomes diferentes:** o currículo em inglês diz "Antologias Biló"; o site em inglês, "Biló Anthologies".
- **Teste de PDF por padrões:** telefone em formato incomum passaria; a leitura do dono é a guarda final.
- **O projeto de cliente sem autorização** entra só com autorização do cliente.
- **Teste intermitente** da navegação: observar em `seo-a11y-desempenho`.
