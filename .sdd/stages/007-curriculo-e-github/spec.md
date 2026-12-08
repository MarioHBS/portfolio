# Spec — Stage 007: curriculo-e-github

- **Status:** locked
- **Locked-by-audit:** round 3 · 2026-12-07 · fixed 5/2 · dismissed 0
- **Created:** 2026-12-07
- **Origin:** escopo-original
- **Depends on:** 001, 002, 003, 004, 005, 006 · **Enables:** seo-a11y-desempenho, publicacao
- **Touches:**
  - paths: `content/**` (inclui a pasta nova `content/cv/`), `messages/**`, `src/content/{cv,check}.ts`, `src/app/cv/**` (novo), `src/app/[locale]/page.tsx` e `page.module.css`, `tests/**`, `package.json`, `package-lock.json`, `docs/modelo-de-conteudo.md`, `.claude/agents/conferir-conteudo.md`, `.sdd/backlog.md`, `.sdd/decisions/ADR-002-*.md`, `.sdd/decisions/ADR-007-*.md`
  - fora do repositório: 2 arquivos novos de texto e os PDFs gerados em `P:\Projects\PERSONAL\gerenciamento_curriculo\` (§4.6, ação externa do §8)
  - sequences: nenhuma
  - runtime: `dev-server`, portas 3200 a 3202 (e2e)
  - stability-sensitive: no
- **Supersedes (partially):** 003 (o Início deixa de não ter botão de currículo), 005 (conteúdo real passa a ter projetos sem destaque; `Python` entra na stack; a guarda do nome sddkit passa a ignorar as evidências da stack) e 006 (o teste de limites em Esperanto vale só para destaques). O que essas etapas entregaram continua valendo.

---

## 1. Embedded context

### Relevant locked decisions

- **D-002, D-003:** rotas `/pt/`, `/en/`, `/eo/`; um arquivo por projeto e por idioma (`content/projects/<slug>/{pt-BR,en,eo}.mdx`) e `content/site/{pt-BR,en,eo}.json`; mesmas chaves e campos nos três.
- **D-008:** contato só por `mailto` ofuscado; nada de telefone, endereço residencial nem e-mail em claro.
- **D-009:** repositório privado até `publicacao`; o histórico é varrido antes. Um PDF errado commitado fica no histórico: nenhum PDF entra no Git antes da aprovação do dono.
- **D-011:** sem scripts, fontes ou hosts de terceiros.
- **D-012:** `SITE_CONSERVATIVE_MODE=true` omite a frase sobre IA e o que destaca IA. **Decisão desta etapa:** isso vale também para o currículo baixado (a D-012 não fala de currículo); registrar como Amendment no ADR-007.
- **Q-003:** clientes autorizados: Antologias Biló, App 60+, IESM e Reserva Lugar. Do K Entre Nós só o cargo de CTO, com o texto que o dono mostrou à empresa.

### Decisões do dono (2026-12-07)

- O executor prepara a **versão pública** do currículo; os arquivos originais do dono não mudam.
- O PDF público **não leva telefone nem e-mail**.
- Em `/eo/` o botão baixa o **PDF em inglês** e avisa o idioma.
- O **currículo público em inglês é a tradução da versão pública em português** (o original em inglês é mais antigo): mesmo título, mesmos projetos e a frase sobre IA do site.
- Repositórios públicos a listar: **só o Placar interativo**. Dois projetos de cliente ficam fora.
- Tabela "Outros projetos": IESM, Reserva Lugar, Rebalanceamento Inteligente, Placar interativo, HoneypotLabsac e Pac-Man Party (2025, feito para o aniversário do dono).
- **Um projeto de cliente fica fora** do site e do currículo público: é ligado a um cliente e o dono ainda não tem autorização para citá-lo (resposta de 2026-12-07). A competência de integração ligada a esse projeto sai junto. Se a autorização vier, é outra etapa ou emenda.

### What already exists (verificado em 2026-12-07)

- Projetos em `content/projects/`: 5 destaques (`antologias-bilo` order 1, `app-60-conexao-babacu` 2, `fiado` 3, `hub-gestao-projetos` 4, `sddkit` 5), cada um com `pt-BR.mdx`, `en.mdx` e `eo.mdx`.
- Projeto com `featured: false` (etapas 002 e 004): sem página, corpo vazio, `screenshots: []`; aparece na tabela "Outros projetos" de `/<idioma>/projetos/` (`src/components/ProjectRow/ProjectRow.tsx`: título, resumo, stack, período, links ou "Sem link público"). A fixture tem um (`exemplo-secundario`). O conteúdo real ainda não tem nenhum.
- `pickHighlights` (`src/content/highlights.ts`) só usa `featured: true`: o Início não muda com linhas novas.
- Stack por evidência de Sobre: `about.stack` em `content/site/*.json` (invariante entre idiomas); evidência de projeto sem página sai como texto, sem link (`src/app/[locale]/sobre/page.tsx`).
- Início: `src/app/[locale]/page.tsx` tem na faixa os botões GitHub e LinkedIn (`ul.actions`).
- `next.config.ts`: `output: "export"`, `trailingSlash: true`.
- Testes que hoje supõem que todo projeto real é destaque: `tests/unit/content-real.test.ts` (linha 51, `every featured`), `tests/build/projects.test.ts` (`REAL_ORDER`, pastas por idioma, contagem de `article`), `tests/e2e/projects.spec.ts` (`getByRole("table")` com 0, contagem de cartões e filtro Mobile) e `tests/e2e/helpers/real-content.ts` (`ORDER` com os 5).
- Currículo (pasta privada do dono, fora do repositório): `Curriculo_Mario_Henrique_PT.md`, `Resume_Mario_Henrique_EN.md`, `scripts/build.ps1` (pandoc 3.9 e Chrome; gera `dist/<nome>.pdf` e `dist/<nome>_conservador.pdf`, que remove os trechos marcados `.ia`) e `resume.css`.
- O currículo atual **não pode ser publicado**: tem telefone (PT) e e-mail; descreve material do K Entre Nós que passa do limite da Q-003; afirma verificação em duas etapas pronta no Hub (o site diz que é o próximo passo); e a variante conservadora ainda cita IA.

### Logical links

- Consome: modelo de conteúdo (002), tabela e filtros (004), destaques (005), três idiomas (006).
- Entrega: currículo baixável e tabela completa. `publicacao` regenera os PDFs com o endereço do site (Q-002 ainda aberta).

---

## 2. Stage goal

Publicar no site o currículo em PDF (pt-BR e en), baixável pelo Início, em versão pública revisada pelo dono, e completar a tabela "Outros projetos" com os projetos autorizados, nos três idiomas e nos modos normal e conservador.

---

## 3. Scope

### Included

- Textos da versão pública do currículo (pt-BR e en), gerados em PDF com o `build.ps1` do dono, nas variantes normal e conservadora.
- Os 4 PDFs em `content/cv/`, a rota estática que entrega a variante do modo e o botão no Início.
- Teste que lê o texto dos 4 PDFs.
- 6 linhas novas de tabela, em três idiomas, e `Python` na stack por evidência de Sobre.
- Ajuste dos testes que supõem só destaques, documentação e backlog.

**Frozen-scope gate:** com a spec travada, trabalho novo vira outra etapa ou emenda registrada.

### Explicitly out of scope (do not do in this stage)

- PDF em Esperanto.
- dois projetos de cliente, projeto de cliente sem autorização, Article CO2, Turbo Giga e XMPP.
- Link de código para repositório privado (IESM, Reserva Lugar, Rebalanceamento são privados).
- Mudar os originais do currículo; página própria para projeto de tabela; capturas novas.
- Endereço do site dentro do PDF (domínio ainda não decidido).
- Qualquer push, deploy, mudança na Vercel, DNS ou visibilidade de repositório.

---

## 4. Technical detail (already decided)

### 4.1 Versão pública do currículo

Arquivos novos na pasta privada: `Curriculo_site_PT.md`, copiado do original em português com as mudanças abaixo, e `Resume_site_EN.md`, **tradução para o inglês do `Curriculo_site_PT.md`** (aproveitando as frases do original em inglês onde dizem o mesmo).

| Ponto | Regra |
| --- | --- |
| Cabeçalho | sem telefone e sem e-mail; ficam cidade e estado, GitHub e LinkedIn |
| K Entre Nós | sai de "Projetos Selecionados"; entra como **primeira** entrada de "Experiência", só com título e frase de `content/site/<idioma>.json` (pt: "CTO do K Entre Nós, Smart Mobile Pro" e "Responsável pela tecnologia do produto, como único desenvolvedor."; en: "CTO of K Entre Nós, Smart Mobile Pro" e "Responsible for the product's technology, as its only developer."), com o período 01/2026 – atual |
| Frase sobre IA | no resumo, o texto exato de `about.method.aiStatement` do idioma, marcado `.ia` |
| Hub | verificação em duas etapas como próximo passo planejado; sem afirmar publicação |
| Fiado | como o estudo de caso: primeira versão em Flutter, depois Kotlin com Jetpack Compose, e a atual em Flutter; testado por uma pessoa em um pequeno comércio de 2022 até meados de 2025; o cabeçalho continua "2022–2026" |
| App 60+ | como o estudo de caso: adultos, em especial 60 anos ou mais; protótipo 1.1.5, 2023–2024, edital Centelha II; sem "FAPEMA", sem "2021/2022" e sem lista de plataformas |
| Honeypot | a mesma frase da linha do tempo do site sobre a dissertação |
| Projeto de cliente sem autorização | sai por inteiro |
| Competência da integração | sai "integração ligada a esse projeto" da lista de competências; "Google Apps Script" fica como o dono escreveu (ele decide na rodada A) |
| Resto da IA | sddkit e qualquer frase sobre IA marcados `.ia`, levando dentro da marca a pontuação que sobraria solta. O cargo "Assistente do Departamento Financeiro" ("Financial Department Assistant") **não é IA e fica** |
| Resto | como o dono escreveu; ele confere na revisão |

Geração, dentro da pasta privada (o `-File` e o `pwsh script.ps1 -Arquivos a,b` passam os dois nomes como um só e não geram nada):

```powershell
pwsh -NoProfile -Command "./scripts/build.ps1 -Arquivos 'Curriculo_site_PT.md','Resume_site_EN.md'"
```

Cópias para o repositório:

| Origem (`dist/`) | Destino |
| --- | --- |
| `Curriculo_site_PT.pdf` | `content/cv/pt-BR.pdf` |
| `Curriculo_site_PT_conservador.pdf` | `content/cv/pt-BR.conservador.pdf` |
| `Resume_site_EN.pdf` | `content/cv/en.pdf` |
| `Resume_site_EN_conservador.pdf` | `content/cv/en.conservador.pdf` |

Os PDFs ficam em `content/`, não em `public/`: assim a variante que o modo não usa não sai no site nem por URL.

### 4.2 Rota e botão

- `src/content/cv.ts`: `CV: Record<Locale, { file: string; source: "pt-BR" | "en"; language: "pt" | "en" }>`: `pt` → `curriculo-mario-henrique-pt.pdf`; `en` e `eo` → `resume-mario-henrique-en.pdf`.
- `src/app/cv/[file]/route.ts`: `dynamic = "force-static"`, `dynamicParams = false`, `generateStaticParams` com os 2 nomes; `GET` lê `<contentDir>/cv/<source>[.conservador].pdf` (`resolveContentDir()` e `isConservativeMode()`) e responde `application/pdf`. Medido em 2026-12-07: uma rota assim gera o arquivo byte a byte em `out/`, apesar de `trailingSlash: true`.
- Botão no Início, primeiro item de `ul.actions`, com o mesmo estilo dos outros: `<a href="/cv/<file>" download type="application/pdf" hrefLang={language}>`. Não usa `ExternalLink` nem `next/link`.
- Mensagem `Home.cv.download`: pt "Baixar currículo (PDF)", en "Download résumé (PDF)", eo "Elŝuti vivresumon (PDF, en la angla)".
- `src/content/check.ts`: `checkContent` exige em `content/cv/` exatamente os 4 arquivos, cada um começando com `%PDF` e com até 300 KB. A fixture ganha 4 PDFs mínimos em `tests/fixtures/content-valid/content/cv/`.
- Ler `node_modules/next/dist/docs/01-app/02-guides/static-exports.md` (Route Handlers) antes, como manda o `AGENTS.md`.

### 4.3 Teste do texto dos PDFs

`tests/unit/cv.test.ts`, com a dependência de desenvolvimento `unpdf` (MIT). Medido em 2026-12-07 sobre o currículo atual: o texto é extraído e o teste acha telefone, e-mail e K Entre Nós. A pasta lida é `process.env.CV_DIR` ou `content/cv`. O texto é comparado depois de trocar `’` por `'` e juntar espaços e quebras de linha.

O teste é **positivo** quanto ao K Entre Nós, sem lista de termos internos no repositório (ele iria para o histórico público):

- Nos 4 PDFs: nenhum telefone (`/\(\d{2}\)\s?\d{4,5}-?\d{4}/`, `/\+55[\s().-]*\d/` e `/\b9\d{4}-?\d{4}\b/`), nenhum e-mail; nada do nome de cliente sem autorização; o título dos metadados também sem eles.
- Nos 4: nenhum link anotado com `mailto:` ou `tel:` (`getAnnotations()` de cada página).
- Nos 4: `/k[\s-]*entre[\s-]*n[óo]s/gi` casa **uma** vez, e o texto contém o título e a frase do cargo do §4.1 no idioma.
- Nos conservadores: nada de `/\b(IA|AI)\b/` (com maiúsculas) nem de `/Gemini|Claude|sddkit|Protocolo-SDD/i`. Não há regra para "assistente" nem "assistant" soltos.
- Nos normais: o texto contém o `about.method.aiStatement` do idioma, lido de `content/site/`.

### 4.4 Tabela "Outros projetos"

`featured: false`, `screenshots: []`, corpo vazio. Títulos e resumos em três idiomas; o resto é invariante. Fontes: o currículo e o rascunho do dono e o histórico dos repositórios. Placar: repositório público (conferido em 2026-12-07), ano pelos commits (06/2025) e "sistema de torneios" pela descrição do repositório.

| slug | order | areas | type | period | stack | links |
| --- | --- | --- | --- | --- | --- | --- |
| `rebalanceamento-inteligente` | 6 | backend-dados | produto | 2026–2026 | Python, PySide6, Firestore | `{}` |
| `placar-interativo` | 7 | mobile | produto | 2025–2025 | Flutter, Dart | code: `https://github.com/MarioHBS/placar_iterativo_app` |
| `pacman-party` | 8 | web | produto | 2025–2025 | React, TypeScript | `{}` |
| `iesm-controle-frequencia` | 9 | web | cliente | 2024–2024 | React, TypeScript, Vite, Firebase | `{}` |
| `reserva-lugar` | 10 | mobile, web | cliente | 2022–2022 | Flutter | `{}` |
| `honeypot-labsac` | 11 | mobile | estudo | 2011–2014 | Java, Android | `{}` |

Títulos (pt-BR · en · eo):

- Rebalanceamento Inteligente · Smart Rebalancing · Inteligenta Reekvilibrigo
- Placar interativo · Interactive Scoreboard · Interaga Poentotabulo
- IESM Controle de Frequência · IESM Attendance Control · IESM Ĉeestokontrolo
- Pac-Man Party, Reserva Lugar e HoneypotLabsac: iguais nos três

Resumos em pt-BR (en e eo traduzem, sem acrescentar fato):

- Rebalanceamento: "Aplicação desktop e de linha de comando para distribuir e rebalancear aportes de uma carteira de investimentos, com Firestore ou JSON local."
- Placar: "Aplicativo de placar interativo com sistema de torneios."
- Pac-Man Party: "Projeto pessoal: site para a festa de aniversário do autor, com um jogo de Pac-Man."
- IESM: "Painéis do professor e do administrador para presença e notas por turma, com dados em tempo real."
- Reserva Lugar: "Trabalho freelance: sistema para gerir a venda de mesas de uma festa anual."
- HoneypotLabsac: "Pesquisa de iniciação científica: honeypot para Android que emula Telnet, HTTP e SMS e registra os ataques em um servidor de logs."

Do Rebalanceamento, **nunca abrir** planilhas, JSON de carteira nem chaves do projeto.

`about.stack`, área `backend-dados`: item `Python` com evidência `["sddkit", "rebalanceamento-inteligente"]`, nos três `content/site/*.json` (no modo conservador sobra a segunda).

### 4.5 Testes que mudam

- `tests/unit/content-real.test.ts`:
  - separar `FEATURED_SLUGS` (os 5) de `TABLE_SLUGS` (os 6); "todo projeto é destaque" passa a valer por lista;
  - links esperados dos 11 projetos (o Placar com `code`, os outros 5 da tabela com `{}`);
  - contagem de 250 a 600 palavras só para destaques;
  - evidência da stack: cada item tem ao menos um projeto visível no modo conservador que o liste no `stack`, destaque ou não;
  - o caso "não há grupo dados-ia nem Python" perde a parte do Python;
  - a guarda do nome sddkit ignora **só** `about.stack[].items[].evidence` de `content/site/*`; o resto do arquivo continua proibido.
- `tests/unit/eo-projects.test.ts`: só projetos com `featured: true`.
- `tests/e2e/pages.spec.ts` (linhas 76 a 82): o Início **passa a ter** o link de currículo; os "3 primeiros destaques" filtram `featured`.
- `tests/e2e/helpers/real-content.ts`: lê os slugs da pasta, o campo `featured` e ordena por `order`.
- `tests/e2e/projects.spec.ts`: lista com os cartões **e** a tabela; contador = todos os projetos; filtro Mobile inclui linhas; as rotas do bloco de 360 px (linha 92) só dos destaques.
- `tests/build/projects.test.ts`: pastas só dos destaques; contagem de `article` = destaques.
- Build e e2e do currículo: `out/cv/` tem exatamente os 2 arquivos, byte a byte iguais à variante do modo (normal em `out/`, conservadora em `out-conservative/`); o botão existe nos 3 idiomas com o `href` certo; o download devolve `application/pdf`; a 360 px o Início não rola na horizontal.

### 4.6 Ação externa (constitution §8): gravar na pasta privada do currículo

1. **Passo exato:** criar `Curriculo_site_PT.md` e `Resume_site_EN.md` em `P:\Projects\PERSONAL\gerenciamento_curriculo\` e rodar lá o comando do §4.1. **A autorização cobre também gerar de novo** esses mesmos arquivos a cada correção da rodada A.
2. **Efeito real:** surgem 2 arquivos de texto e, em `dist/`, 4 PDFs e 4 DOCX com nomes que não existem hoje. Gerar de novo sobrescreve só esses arquivos criados pela etapa. Nenhum arquivo anterior do dono é alterado.
3. **O que fica público:** nada; a pasta é local.
4. **Reversão:** apagar os arquivos novos.

O executor pede a autorização na hora, antes da tarefa 1, e registra no `todo.md`: antes, a data de alteração e o tamanho dos originais; depois de cada geração, os arquivos criados, **a data dos 4 PDFs, que precisa ter avançado** (o `build.ps1` só testa se o PDF existe, então um PDF antigo preso no leitor passaria por novo), e as datas dos originais (iguais).

### 4.7 Revisão do dono e conferência

- **Rodada A:** os 4 PDFs (o dono lê o texto inteiro; é a confirmação dos fatos) antes de entrarem no Git. Antes de mostrá-los, o executor procura no texto dos PDFs e em `content/`, fora do repositório, por detalhes internos do K Entre Nós que estavam no currículo antigo, pelo projeto de cliente sem autorização e pela competência de integração ligada a esse projeto (inclusive nos PDFs normais), sem gravar a lista em arquivo versionado (nenhum teste cita esses nomes).
- **Rodada B:** as linhas da tabela, nos três idiomas (o Esperanto passa pela revisão dele), o botão e o `eo`.
- `conferir-conteudo` roda sobre os PDFs e os arquivos de `content/` antes de cada commit. A definição do agente (`.claude/agents/conferir-conteudo.md`) troca `public/cv/**` por `content/cv/**`.

---

## 5. Acceptance criteria

See evals.md.

---

## 6. Risks / watch points

- **PDF no histórico do Git:** não commitar PDF antes da rodada A e do teste verde.
- **Teste de texto não é leitura humana:** ele pega padrões conhecidos; a rodada A e o `conferir-conteudo` cobrem o resto.
- **Metadados do PDF:** o Chrome grava título e produtor; o teste confere o título. Não há autor no PDF atual (medido).
- **Telefone em outro formato** passaria pelas três expressões: a leitura do dono é a guarda final.
- **Datas da tabela** vêm do histórico dos repositórios e do currículo; o dono confirma na rodada B.
- **Anos dos cargos "atual"** (Prefeitura, Quatro Consultoria) são do currículo do dono; ele confirma na rodada A.
- **ADR-002:** `content/cv/` entra no modelo de conteúdo; registrar como Amendment (o `BRIEFING.md` previa `public/cv/`, trocado por causa do modo conservador).

### To measure before implementing

| Measurement | Owner | When | Outcome |
| --- | --- | --- | --- |
| Rota estática entrega PDF byte a byte em `out/` com `trailingSlash` | executor | especificação | 2026-12-07: sim (`out/spike-cv/teste-pt.pdf`, rota removida depois) |
| `unpdf` extrai o texto dos PDFs do Chrome | executor | especificação | 2026-12-07: sim; achou telefone, e-mail e K Entre Nós no currículo atual |
