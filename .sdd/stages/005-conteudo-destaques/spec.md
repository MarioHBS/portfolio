# Spec — Stage 005: conteudo-destaques

- **Status:** locked
- **Created:** 2026-11-27
- **Origin:** escopo-original
- **Locked-by-audit:** round 3 · 2026-12-03 · fixed 1/6 · dismissed 0
- **Depends on:** 002, 003, 004 · **Enables:** curriculo-e-github, seo-a11y-desempenho, publicacao
- **Touches:**
  - paths: `content/**`, `public/projects/**`, `src/components/ProjectCard/**`, `src/components/ProjectGallery/**`, `tests/**`, `scripts/build-variant.mjs`, `package.json`, `tsconfig.json`, `eslint.config.mjs`, `.gitignore`, `.claude/agents/conferir-conteudo.md` (só o commit do arquivo já criado), `docs/modelo-de-conteudo.md`, `README.md`
  - sequences: nenhuma
  - runtime: `dev-server`, portas 3200 a 3202 (e2e)
  - stability-sensitive: no
- **Supersedes (partially):** 003 e 004 — a capa do cartão deixa de usar a proporção natural da imagem e a galeria passa a ter um leiaute para capturas em retrato (§4.6). O resto das duas etapas não muda.

> Travada em 2026-12-03. As 27 perguntas de `perguntas.md` foram respondidas em 2026-12-03 e estão incorporadas abaixo. O `sdd-audit` deu `READY TO LOCK` na rodada 3 (ver `audit.md`).

---

## 1. Embedded context

### Relevant locked decisions

- **D-001, D-004:** Next.js 16 com `output: "export"`, TypeScript estrito, Node 24; CSS Modules só com tokens (o teste `css-tokens-only` recusa cor, fonte, tamanho de fonte e raio fora dos tokens).
- **D-002, D-003:** pt-BR e en com os mesmos projetos, campos e chaves; um arquivo por projeto e por idioma.
- **D-009:** repositório privado até `publicacao`; o histórico será varrido antes de abrir.
- **D-011:** sem scripts, fontes ou pedidos a terceiros; não publicar código de projeto privado.
- **D-012:** `SITE_CONSERVATIVE_MODE=true` omite a frase sobre IA e os projetos com `hideWhenConservative: true`.
- **Q-003:** autorizados Antologias Biló, App 60+, IESM e Reserva Lugar. O K Entre Nós fica fora dos projetos: só o cargo de CTO na linha do tempo, sem código, arquitetura, funcionalidade não lançada, dado comercial ou material não público, e com o texto mostrado antes à empresa.
- **Q-004:** trabalhos de ML e dados ficam fora.
- **Q-005:** PIBIC 2011–2014; Smart Mobile Pro: Android 06–10/2018 e CTO do K Entre Nós desde 01/2026.
- **Q-007:** demonstração do Biló em `https://www.editorabilo.com.br/` (respondeu 200 em 2026-11-27); Fiado sem endereço.

### Decisões do dono nesta especificação (2026-11-27)

- O Início destaca **Antologias Biló, App 60+ Conexão Babaçu e Fiado** (substitui a escolha anterior, que incluía o sddkit).
- Os 5 estudos de caso são Biló, App 60+, Fiado, Hub e sddkit. O **Rebalanceamento Inteligente sai** desta etapa e vira linha da tabela em `curriculo-e-github`. A constitution §1 continua pedindo 5.
- O app aparece com o nome **App 60+ Conexão Babaçu** (o do protótipo). O nome novo e a remodelação em planejamento no projeto dele não são citados.
- A ficha e as capturas do Biló e do App 60+ vêm de uma sessão de cada projeto (`prompt-bilo.md`, `prompt-app60.md`). Os outros três andam em paralelo, e a etapa só fecha com os dois.
- A "Stack por evidência" da página Sobre entra nesta etapa.

### What already exists

- `content/projects/` só tem `.gitkeep`; `content/site/{pt-BR,en}.json` têm `about.timeline: []` e `about.stack: []`.
- `src/content/schema.ts`: esquema do front matter e do site. `featured: true` exige ao menos uma captura; corpo com exatamente 7 `##`; campos invariantes entre idiomas: `areas`, `type`, `featured`, `order`, `period`, `stack`, `links`, `hideWhenConservative` e `src`, `width`, `height` das capturas.
- `src/content/check.ts`: `checkContent` valida corpo, links e capturas; em `about.stack`, o **nome** de cada item e a evidência precisam ser iguais nos dois idiomas.
- `src/content/highlights.ts`: o Início mostra os 3 primeiros `featured` por `order` e slug.
- Páginas: Início (`ProjectCard`, capa = primeira captura), lista de projetos com filtros, estudo de caso (`ProjectGallery` no fim da 6ª seção), Sobre (linha do tempo na ordem do arquivo; stack com evidências).
- Sem nenhum destaque, o build gera a rota sentinela `_vazio`; com destaques reais ela some sozinha.
- `scripts/build-variant.mjs` gera `out-fixture/` e `out-fixture-conservative/` a partir da fixture. Não há build do **conteúdo real** em modo conservador.
- Testes que supõem o conteúdo real vazio: `tests/build/projects.test.ts` (bloco "conteúdo real, sem projeto"), `tests/e2e/projects.spec.ts` e, em `tests/e2e/pages.spec.ts`, os casos do Início sem destaques e de Sobre sem seções.
- Guia de escrita: `docs/modelo-de-conteudo.md` (seções, `Diagram`, o que o corpo não pode ter, links).
- Subagente `conferir-conteudo` (`.claude/agents/conferir-conteudo.md`), só de leitura, ainda nunca executado.

### Logical links

- Consome: o modelo de conteúdo (002), as páginas (003) e a área Projetos (004).
- Entrega: conteúdo real para medir acessibilidade e desempenho (`seo-a11y-desempenho`); os projetos secundários e públicos entram depois (`curriculo-e-github`).

---

## 2. Stage goal

Publicar no conteúdo os 5 estudos de caso em pt-BR e en, com capturas sem dados sensíveis, a linha do tempo e a stack por evidência da página Sobre, provados nos modos normal e conservador.

---

## 3. Scope

### Included

- 5 estudos de caso (`featured: true`) e suas capturas em `public/projects/<slug>/`.
- Diagrama SVG do isolamento por RLS no Hub.
- `about.timeline` e `about.stack` nos dois idiomas.
- Ajuste de CSS e de marcação para capa e galeria com capturas em retrato.
- Build do conteúdo real em modo conservador e testes sobre o conteúdo real.
- Documentação do que mudar em `docs/modelo-de-conteudo.md` e `README.md`.

**Frozen-scope gate:** com a spec travada, trabalho novo vira outra etapa ou emenda registrada.

### Explicitly out of scope

- Currículo em PDF, projetos secundários em tabela (inclusive o Rebalanceamento) e projetos públicos fora o sddkit (`curriculo-e-github`).
- SEO, sitemap, cabeçalhos, CSP e Lighthouse (`seo-a11y-desempenho`).
- Deploy, push, domínio ou qualquer ação externa da constitution §8.
- Estudo de caso, linha, diagrama ou evidência do K Entre Nós.
- Mudar o esquema de conteúdo, o `checkContent`, `HIGHLIGHT_COUNT` ou os textos de `messages/`.
- Alterar qualquer repositório dos projetos retratados (inclusive o README do sddkit).
- Ampliar captura ao clicar, carrossel ou animação.

---

## 4. Technical detail

### 4.1 Projetos e campos

| Slug | `title` pt / en | `order` | `type` | `areas` | `period` | `links` |
|------|-----------------|---------|--------|---------|----------|---------|
| `antologias-bilo` | Antologias Biló / Biló Anthologies | 1 | `cliente` | `web`, `backend-dados` | 2026 – atual | `demo: https://www.editorabilo.com.br/` |
| `app-60-conexao-babacu` | App 60+ Conexão Babaçu / App 60+ Conexão Babaçu | 2 | `produto` | `mobile` | 2023 – 2024 | `{}` |
| `fiado` | Fiado / Fiado | 3 | `produto` | `mobile` | 2022 – atual | `{}` |
| `hub-gestao-projetos` | Hub de Gestão de Projetos / Project Management Hub | 4 | `produto` | `web`, `backend-dados` | 2026 – atual | `{}` |
| `sddkit` | sddkit / sddkit | 5 | `produto` | `dados-ia` | 2026 – atual | `code: https://github.com/MarioHBS/Protocolo-SDD` |

- Só o `sddkit` tem `hideWhenConservative: true`. O Início é igual nos dois modos: Biló, App 60+ e Fiado.
- "atual" = front matter sem `end`.
- `stack`: App 60+ `Flutter`, `Dart`, `flutter_modular`, `audioplayers`, `flutter_tts`; Fiado `Flutter`, `Dart`, `Riverpod`, `Firebase`, `Firestore`, `Kotlin`, `Jetpack Compose`; Hub `Next.js`, `TypeScript`, `PostgreSQL`, `Row Level Security`, `Drizzle`, `Auth.js`, `Vitest`, `Playwright`; sddkit `Python`, `pytest`; Biló conforme a ficha. Um item só fica se o executor o achar no manifesto do projeto ou, quando o manifesto não o traz, na fonte nomeada aqui: `pytest` no `ci.yml` do sddkit, `Row Level Security` na constitution do Hub, `Firestore` no `pubspec` do Fiado (`cloud_firestore`), `Kotlin` e `Jetpack Compose` nos manifestos antigos do Fiado. "O estudo de caso o cita" (§4.8) significa: o nome aparece no `stack` do front matter desse estudo, nos dois idiomas.
- **Biló, `period`, `areas` e `type` da tabela são provisórios:** vêm do currículo, sem ficha no disco. A ficha de `prompt-bilo.md` os confirma ou corrige; qualquer mudança na linha do Biló vira emenda registrada nesta spec, com `conferir-conteudo` sobre os fatos informados, antes de escrever o texto.

### 4.2 Regras de texto

- Cada destaque tem as 7 seções com os títulos recomendados em `docs/modelo-de-conteudo.md`. A 6ª não repete stack nem links.
- Toda afirmação vem da ficha do projeto (§4.3 a §4.5 e as fichas do Biló e do App 60+) ou de resposta do dono em `perguntas.md`. Sem fonte, omite-se. Número de teste sai sempre com a data em que foi medido, e só quando vem da ficha do projeto desta etapa ou é medido pelo executor (a ficha do Fiado traz 134 testes em 2026-11-27 e 10 de integração em 2026-11-09); o Hub não publica número de teste. Onde a ficha de um projeto e uma resposta do dono divergem, vale a resposta (a seção "Status atual" da ficha do Fiado, que fala em "cliente que a usa intensamente", está superada por F-02 e F-03).
- "Meu papel": desenvolvedor único em todos, salvo resposta em contrário.
- "Decisões técnicas e o porquê": ao menos uma decisão com o motivo; alternativa descartada só quando registrada na fonte ou dita pelo dono.
- "O que faria diferente hoje" (7ª seção, obrigatória pelo esquema: `SECTION_COUNT = 7`): só o que o dono responder; o executor redige, não inventa opinião. **Hub (H-04):** título recomendado e texto fixo: "Por ora, nada: o projeto ainda está em desenvolvimento." / "For now, nothing: the project is still under development." **sddkit (S-05) e App 60+ (A-05):** melhorias do backlog do próprio repositório, em termos gerais (§4.5); para o App 60+, se o dono disser que o `TODO.md` não é o backlog que ele quis dizer, texto fixo: "Há melhorias já listadas no backlog do projeto." / "Improvements are already listed in the project's backlog." **Biló (B-01):** o backlog do repositório do Biló, resumido na ficha; se a ficha não o trouxer, texto fixo: "Há melhorias já listadas no backlog do projeto." / "Improvements are already listed in the project's backlog."
- O texto novo desta etapa (os 4 estudos de caso fora o do sddkit, a linha do tempo e a stack) não cita o sddkit, o repositório `Protocolo-SDD`, assistentes de IA nem linka para `/projetos/sddkit`; a própria página do sddkit, que só existe no modo normal, é a exceção. Citar SDD ou ADR como método é permitido.
- Nada de URL de produção do Hub, nome do banco da instância, de branch, de variável de ambiente ou de papel de banco, caminhos locais, nome ou dado de terceiros.
- Inglês traduz o mesmo conteúdo, frase a frase, sem acrescentar nem tirar.
- Corpo entre 250 e 600 palavras por idioma.

### 4.3 Ficha: Hub de Gestão de Projetos

Fonte: README, constitution e relatórios do repositório privado do Hub.

- Site privado para gerir projetos feitos para terceiros: central do administrador, área por projeto em `/p/<slug>`, login Google só para e-mails autorizados, pt-BR e en.
- Isolamento no banco com RLS e papéis separados para dados e autenticação, além das verificações no código; projeto alheio, arquivado ou inexistente devolve o mesmo 404.
- Verificação em duas etapas (TOTP) do administrador, com segredo cifrado, códigos de recuperação de uso único e bloqueio após erros repetidos. **Resposta H-01 (2026-12-03): ainda não está pronta.** O texto não a lista como entregue; no máximo, como próximo passo planejado, sem data. A decisão "TOTP próprio" também **não** entra no texto.
- Decisões com motivo registrado: RLS **mais** código (defesa em camadas); Auth.js com Google e sessão em banco, sem senha; Drizzle com SQL explícito para as políticas, com a identidade fixada em cada transação; testes de isolamento em Postgres local descartável, sem Docker, por falta de disco.
- Testes: o Hub **não publica número de teste** (as contagens do histórico são de 2026-11-07 e 2026-11-17, esta última com testes da verificação em duas etapas, que não está pronta, e rodar a suíte exige banco local e escreve no repositório do Hub). "Como foi testado" descreve o método em termos gerais: testes de unidade com banco real descartável, testes de isolamento entre projetos e testes de ponta a ponta, sem número e sem data de produção.
- Status: em desenvolvimento. **Resposta H-02 (2026-12-03): não citar que está no ar, "em produção" nem datas do histórico do Hub (07/11/2026, 17/11/2026)**; o texto não diz "publicado", "em produção" nem "no ar". Capturas de 10/11/2026 ainda valem (H-03). Ainda não existem questionários, progresso, pagamentos, arquivos de cliente, temas por projeto nem link público.
- **Diagrama (obrigatório), 3ª seção:** pedido do cliente → servidor confere a sessão → transação informa ao banco quem é o usuário → política RLS filtra as linhas → projeto próprio responde; projeto alheio responde 404. `title` e `caption` nos dois idiomas, rótulos legíveis a 360 px, cores por `currentColor` e tokens.
- **Capturas:** de `docs/capturas/` do Hub, nesta ordem: `central.png`, `projeto-admin.png`, `projeto-cliente.png`, `acesso-negado.png`, `login.png` (1200 × 760, dados fictícios, só blocos `IHDR`, `IDAT` e `IEND`, conferido em 2026-11-27).

### 4.4 Ficha: Fiado

Fonte: `ficha.md` em `portfolio-prints/`, na pasta do app (2026-11-27).

- App para pequenos comércios e prestadores controlarem vendas "no fiado": clientes, compras, pagamentos, saldo e histórico.
- Gerações comprovadas: Flutter v1 (09/2022 a 03/2023; SQLite, depois Hive; CSV); Kotlin e Jetpack Compose (protótipo de 10/2023 e versão nativa com commits em 2023, 2025 e 2026); Flutter v2 desde 05/2026 (Riverpod, go_router, Firebase, modo local, PDF). **Nenhum app em Android/Java foi achado** (pergunta F-01).
- Decisões com motivo: modo Local sem conta ou Nuvem sincronizada, com repositório abstrato por funcionalidade; saldo em cache atualizado em lote atômico, em vez de recalcular o histórico; lançamentos em uma coleção do comércio, para não duplicar e permitir histórico global; notificações locais no MVP, com push adiado. As decisões do portal do cliente **não** entram: o portal não foi implementado.
- Testes: 134 de unidade e de widget aprovados em 2026-11-27; 10 de integração em 8 fluxos aprovados em aparelho físico em 2026-11-09, no modo Local, e a suíte achou um defeito que impedia gravar o PIN. Fora: modo Nuvem, biometria, contatos, galeria, compartilhamento e CSV; sem integração contínua.
- Respostas do dono (2026-12-03): tipo `produto` (F-06); a v1 foi testada informalmente em 2022–2023 com **uma** pessoa, em um pequeno comércio, **sem identificar o comércio nem o tipo dele** (F-02, F-03); a v1 parou por conflito de bibliotecas; o Compose não entregou o mesmo visual e as mesmas funcionalidades, e por isso a v2 voltou ao Flutter; o Hive era instável e sua arquitetura não ajudava a montar relações complexas; foi usado na v1 porque a pessoa que testava não queria sincronização online. Essa pessoa deu a ideia do app e foi só testadora, não cliente: o tipo continua `produto`, com a intenção de torná-lo um produto mais amplo para outras pessoas (dúvida resolvida pelo dono em 2026-12-03). Texto: "nasceu da ideia de uma pessoa, que o testou", sem a palavra "cliente"; na v2 o Firebase passou a servir ao modo Nuvem (declaração do dono, registrada em `perguntas.md`, F-03). SQLite→Hive e Cloudinary→Firebase Storage: por limitações das bibliotecas que não atendiam ao projeto, sem detalhar quais (resposta F-03); o modo Nuvem "funcionava na última verificação", sem data, e segue fora dos testes automatizados (F-04); capturas liberadas (F-05).
- Em retrospecto (F-07): testes automatizados para o modo Nuvem, para evitar regressões, e uma revisão da arquitetura para facilitar a manutenção. O plano de melhorias de funcionalidades não entra no texto, por não ter fonte no repositório.
- Status: em desenvolvimento; não afirmar loja nem usuários (pergunta F-02). Pode dizer "testado informalmente com uma pessoa em um pequeno comércio"; não dizer "usuários", "clientes" nem "uso hoje". As quatro frases sobre a origem do app, o Hive e a sincronização foram confirmadas pelo dono em 2026-12-03 e registradas em `perguntas.md` (F-03).
- **Capturas:** `01-lista-clientes`, `02-detalhe-cliente`, `03-nova-compra`, `05-resumo`, `06-historico` (`.webp`, 720 × 1605, dados fictícios, sem metadados). `alt` a partir da seção "Texto alternativo" da ficha, com no máximo 250 caracteres.

### 4.5 Fichas: sddkit, App 60+ e Biló

**sddkit** (fonte: repositório público `MarioHBS/Protocolo-SDD`, README e `CHANGELOG.md`):

- CLI em Python (3.12 ou superior), licença MIT, que instala em um projeto um kit de desenvolvimento orientado a especificação para agentes de IA: estados decidir, planejar, especificar, implementar e fechar; a constitution e as specs são a fonte da verdade e o disco é o juiz; `doctor` audita; um manifesto detecta edições em arquivos gerenciados e faz backup.
- Decisão principal: a CLI só copia, registra e audita; o raciocínio fica nas instruções que rodam dentro do agente. Distribuição por `pipx` ou `uv`, não por npm. Outros motivos e alternativas: pergunta S-04.
- Resposta S-04 (2026-12-03): o kit partiu da ideia de outro kit de SDD já existente (sem nomeá-lo no site); o dono criou o próprio com mais funcionalidades, comandos e processos, para chegar a um resultado mais preciso (objetivo declarado, sem medição: não afirmar que é mais preciso). Python por facilitar o uso local; publicar no npm segue como possibilidade futura, não como decisão descartada, então o texto não diz "nunca npm".
- Resposta S-05 (2026-12-03): "o que eu faria diferente" é o que está no backlog do repositório público. O backlog está na branch `roadmap` (`docs/roadmap/06-ADIADOS.md`, itens A-01 a A-13, com base no kit 4.2.1 e avaliação de 2026-09-28) e na `docs/release/TODO.md` da branch da versão. **Aviso:** o plano da `roadmap` está defasado (diz "nada implementado" e o kit já vai à 4.10.2); o executor só cita um item depois de conferi-lo na branch e no `CHANGELOG.md`, e escreve em termos gerais (ex.: "melhorias adiadas, com gatilho de retomada"), sem prometer entrega.
- Respostas do dono (2026-12-03): área do filtro `dados-ia` (S-01); o texto do site não cita número de versão, então não depende de corrigir o README (S-02); só o dono usa a ferramenta e o texto pode dizer "uso próprio" (S-03), sem afirmar outros usuários.
- Testes: o executor clona o repositório em uma pasta temporária, roda a suíte e publica a contagem com a data e o commit; se a suíte não rodar, o texto não traz número.
- Uso: "uso nos meus próprios projetos"; não afirmar usuários externos.
- **Capturas:** geradas em um projeto de demonstração criado em pasta temporária, com `HOME` e `USERPROFILE` apontando para outra pasta temporária, para a suíte e o `sddkit` não escreverem na pasta do dono: o painel (`sddkit dashboard --ui web`, fotografado com o Playwright) e a saída de `sddkit doctor`, esta como HTML local com o texto copiado da saída real, fotografado da mesma forma (não é print de terminal). Sem caminho local, nome de usuário ou nome de projeto real visível; cada imagem em WebP com até 300 KB (E-008).

**App 60+ Conexão Babaçu** (fonte: README, `TODO.md` do projeto, análise de 2026-09-18 e histórico Git do projeto; a ficha de `prompt-app60.md` confirma ou corrige):

- Aplicativo de alfabetização para adultos, em especial com 60 anos ou mais, ligado ao edital Centelha II (o texto cita só o edital: sem FAPEMA nem outra organização, A-01). Versão 1.1.5, protótipo demonstrável.
- Flutter e Dart; pastas de Android, iOS, Windows e Web; `flutter_modular`, `audioplayers`, `flutter_tts`.
- Seis módulos progressivos, com três ou quatro exercícios cada, e onze tipos de exercício, com som e imagem; conteúdo local no código; sem progresso salvo, usuário, backend ou banco.
- Desenvolvimento de 11/2023 a 08/2024; há commits de manutenção e de testes em 2025 e 2026. Sem registro de publicação em loja.
- Testes: 4 arquivos de teste; a análise de 2026-09-18 registra falhas em parte deles. Só se publica contagem que a ficha medir.
- Não citar o nome novo do projeto, a remodelação nem recursos planejados.
- Respostas do dono (2026-12-03): feito para o edital Centelha II e desenvolvido por ele (A-01); tipo `produto`, citando só o edital, sem nomear organização (padrão, não contestado). Período 2023–2024 (A-02). Foi testado por poucos alunos, com foco em usabilidade, e o retorno serviu só para ajustes; **não** foi testada a efetividade pedagógica nem se um professor o usaria como ferramenta auxiliar, então **não afirmar eficácia, aprendizado, resultados nem uso em sala** (A-03). Escolhas (A-04): Flutter por gerar apps para várias plataformas com um único código; `flutter_modular` para organizar e manter o código; conteúdo local no código para funcionar offline e porque, na fase inicial de testes, menos dependências externas era melhor. O dono não citou alternativas avaliadas: o texto não as inventa nem diz "avaliei X". Em retrospecto (A-05), vale o `TODO.md` do projeto, em termos gerais: testes automatizados, tratamento de erros, arquitetura em camadas e acessibilidade; **não** citar os recursos planejados nele (progresso salvo, sincronização, Firebase), conforme a regra acima. Sobre propriedade intelectual, o dono diz que "não foi feito patenteamento, até onde sei": o texto **não fala de patente, propriedade, titularidade nem exclusividade**; só "desenvolvi o app". **G-01:** o App 60+ teve a contribuição de um designer contratado; o texto diz que o dono **desenvolveu** o app, não que o desenhou, e não atribui a ele a identidade visual, as telas nem as imagens e sons. Pode dizer "com design de uma profissional/um profissional contratado", sem nome (a fonte do gênero e do nome não foi dada: usar "designer contratado"). Fiado, Hub, sddkit e Biló: desenvolvedor único (padrão, não contestado).

**Emenda 1 (2026-12-04), ficha do App 60+ recebida** (`portfolio-prints/ficha.md`, na pasta do app, fora do Git; commit `30cb709`, versão `1.1.5+4`). Não muda `period`, `areas`, `type` nem `links` de §4.1; a stack é a de §4.1 (`flutter_modular`, `audioplayers`, `flutter_tts` confirmados no `pubspec.yaml`). A ficha corrige a análise de 2026-09-18 e as fontes acima:

- Seis módulos com **quatro** atividades cada (24 entradas) e 11 tipos de exercício, contados em `lib/models/modules.dart`, `lib/util/constants.dart` e `lib/util/exercise_builder.dart`.
- Histórico: começa em 17/11/2023; o executor contou no Git 291 dos 298 commits entre 11/2023 e 08/2024 e 7 em 2025 e 2026 (build, dependências, README, refatoração, testes, plano). O histórico não separa desenvolvimento de manutenção, então o texto não atribui janelas.
- Testes (2026-12-04, `flutter test`, Flutter 3.41.9, commit `30cb709`): **10 passaram; 2 dos 4 arquivos de teste não compilam** (`google_fonts 6.3.0`). Em cópia com ajuste local, 10 passaram e 4 falharam. Fora: integração, aparelhos físicos, validação de uso. Número com data, como pede §4.2.
- Decisões com commit: imagens carregadas no início da tela inicial para ficar em cache (`6c9a338`, 28/08/2024). Outras duas (textos centralizados; dimensão pela palavra) não entram: sem motivo registrado. Nenhuma tem alternativa descartada registrada.
- Status: sem evidência de loja nem de uso; o texto não afirma nenhum. Fora do texto: o incentivo do edital (relato do dono, sem data), "FAPEMA" (A-01), o relato de letras invertidas no navegador (não reproduzido) e os recursos planejados do `TODO.md`.
- Capturas (5 WebP, até 300 KB, sem metadados): o app em modo release no Chromium, em cópia temporária com ajustes só para a captura (esqueleto Web, guarda `!kIsWeb` e override do `google_fonts`); nenhum arquivo rastreado do app mudou. O texto diz que são do navegador, não de aparelho.
- A-05 confirmada pelo dono em 2026-12-04: o `TODO.md` é o backlog; a 7ª seção resume só as melhorias de qualidade.

**Antologias Biló:** o texto e as capturas saem da ficha gerada por `prompt-bilo.md`, com o mesmo formato da ficha do Fiado. Limites (dono, 2026-11-27): toda a parte pública pode aparecer; a área privada só em demonstração com dados fictícios; nenhum dado pessoal de terceiros, nem nas telas públicas. Já confirmado no currículo do dono: contratado pela Editora Biló para site, sistema e identidade visual; inscrição de autores com envio de textos, pagamentos, situação editorial e painel administrativo. Quando cada ficha (Biló e App 60+) chegar, o executor a resume nesta seção como emenda, antes de escrever o texto, e roda `conferir-conteudo` sobre os fatos informados. A ficha do Biló também traz o resumo do backlog do repositório dele (B-01), pedido em `prompt-bilo.md`.

**Emenda 2 (2026-12-04), ficha do Biló recebida** (`portfolio-prints/ficha.md`, na pasta do app, fora do Git; com mudanças ainda sem commit, que não aparecem nas capturas). Não muda `period`, `areas`, `type` nem `links` de §4.1 (`cliente`, `web` e `backend-dados`, 2026 – atual, `demo`). Stack acrescentada pela ficha, todas no `package.json` ou nas ADRs: `Next.js`, `React`, `TypeScript`, `styled-components`, `Supabase`, `PostgreSQL`, `Row Level Security`, `InfinitePay`, `Vitest`, `Playwright`; a evidência de `TypeScript`, `PostgreSQL`, `Row Level Security` e `Next.js` em Sobre ganha `antologias-bilo`.

- O que é: aplicação web para gerir a participação de autores em antologias; site público, painel do autor e painel administrativo; 86 rotas de API e 45 migrações em 04/12/2026; primeiro commit em 08/04/2026 (ficha §1 e §2).
- Decisões com motivo e alternativa descartada (ficha §3): checkout hospedado em vez de fachada de Pix (ADR-001); `.docx` como único formato (ADR-002); painel da equipe em subdomínio, separação operacional e não controle de acesso (ADR-006); verificação em duas etapas opcional para a equipe (ADR-007). Fora do texto: detalhes de chave, migração e papel de banco.
- Testes (2026-12-04, Vitest): 394 arquivos e 5.804 testes; 5.789 passaram e 15 falharam por estouro de tempo (máquina ocupada); os 9 arquivos com falha, reexecutados, passaram (295 de 295); sem segunda rodada completa. Fora: Playwright, banco real, pagamento e e-mail reais, lint e tipos, CI no GitHub.
- Status: em produção por documento da ficha (ADR-006, 12 e 16/11/2026) e pelo endereço informado pelo dono (Q-007). Sem número de autores, antologias ou pagamentos (não comprovado), então o texto diz que não divulga números de uso.
- Fora do texto, de propósito: o trailer de coautoria de IA nos commits (§4.2 proíbe citar assistentes de IA nos 4 textos fora do sddkit; o papel da IA está na frase de Sobre), nomes de terceiros e o histórico de quem desenhou a marca (pergunta 1 da ficha: vale a declaração do currículo do dono, "contratado para site, sistema e identidade visual").
- Backlog (B-01, ficha §6, `.sdd/backlog.md` do Biló, 24 itens): pagamentos, itens do design do painel administrativo que ficaram de fora, qualidade e operação (testes de ponta a ponta no ambiente local, retenção de logs). A 7ª seção resume em termos gerais, sem prometer entrega.
- Capturas (6 WebP, 1440 × 900, 47 a 66 KB, só o bloco VP8): ambiente local em modo mock, com três antologias inventadas ("ANTOLOGIA · EXEMPLO"), a autora fixture e as fixtures do painel administrativo; sem pessoa, e-mail, telefone ou caminho. O texto avisa que os dados são inventados.

### 4.6 Capa e galeria em retrato

- `ProjectCard.module.css`, `.cover`: `aspect-ratio: 16 / 10`, `object-fit: cover`, `object-position: top`, mantendo `width: 100%` e `height: auto`. Vale para toda capa.
- `ProjectGallery.tsx`: quando **todas** as capturas têm `height > width`, o contêiner recebe `data-layout="portrait"`.
- `ProjectGallery.module.css`: nesse leiaute, `grid-template-columns: repeat(auto-fill, minmax(min(100%, 13rem), 1fr))` e `.image` com `max-width: min(100%, 20rem)` e `margin-inline: auto`. Galeria em paisagem ou mista continua como está.
- Nenhum componente de cliente novo e nenhuma dependência nova. Antes de editar componente, ler o guia aplicável em `node_modules/next/dist/docs/`.

### 4.7 Linha do tempo

Ordem cronológica crescente em `about.timeline`. Textos propostos (o dono aprova em `perguntas.md`):

| # | `period` pt / en | `title` pt / en | `description` pt / en |
|---|------------------|-----------------|------------------------|
| 1 | 2011 – 2014 / 2011 – 2014 | Bolsista de iniciação científica (PIBIC), UFMA / Undergraduate research fellow (PIBIC), UFMA | Pesquisa sobre detecção de ataques no Android com honeypots: desenvolvi em Java um framework e um honeypot que emula Telnet, HTTP e SMS e registra os ataques em um servidor de logs. / Research on detecting attacks on Android with honeypots: I built, in Java, a framework and a honeypot that emulates Telnet, HTTP and SMS and records attacks on a log server. |
| 2 | 11/2016 – 06/2018 / Nov 2016 – Jun 2018 | Desenvolvedor Android, Big Labs / Android developer, Big Labs | Desenvolvi aplicativos Android, do desenho das telas à integração com APIs. / I built Android apps, from screen design to API integration. |
| 3 | 06/2018 – 10/2018 / Jun 2018 – Oct 2018 | Desenvolvedor Android à frente do desenvolvimento, Smart Mobile Pro / Android developer in charge of development, Smart Mobile Pro | Escolhi arquitetura e tecnologias, organizei o trabalho da equipe com Scrum e distribuí as tarefas. / I chose architecture and technologies, organised the team's work with Scrum and assigned tasks. |
| 4 | 2022 – atual / 2022 – present | Projetos próprios e freelas / Personal projects and freelance work | Aplicativos e sistemas próprios e sob encomenda, em Flutter, Python, React, TypeScript, Firebase e Supabase. / Personal and commissioned apps and systems in Flutter, Python, React, TypeScript, Firebase and Supabase. |
| 5 | 01/2026 – atual / Jan 2026 – present | CTO do K Entre Nós, Smart Mobile Pro / CTO of K Entre Nós, Smart Mobile Pro | Responsável pela tecnologia do produto, como único desenvolvedor. / Responsible for the product's technology, as its only developer. |

- A entrada 5 entra (T-03). O dono declarou em 2026-12-03 que mostrou à empresa o texto da entrada 5 e que a entrada 3 fica como está ("à frente do desenvolvimento"; em inglês, "in charge of development"). Qual versão da entrada 5 a empresa viu, e se o inglês também, é registrado no `checklist.md` antes do commit do `about.timeline`; se o inglês não foi mostrado, o dono o vê antes. Qualquer mudança no texto da entrada 5 exige nova declaração.
- A entrada 5 é a única menção ao K Entre Nós em `content/`, `messages/` e `public/`.
- **H-04 e B-01 (2026-12-03):** o dono não faria nada diferente no Hub, porque ainda está em desenvolvimento, e o que faria diferente no Biló é o que está no backlog do repositório do Biló. As duas respostas viram o texto da 7ª seção definido em §4.2, porque o esquema exige as 7 seções.
- Respostas do dono (2026-12-03): os 5 textos estão corretos como estão, inclusive a entrada 4 (T-01). **T-03: o dono declarou que já mostrou o texto do cargo de CTO à empresa; a entrada 5 entra** (a declaração basta, conforme acima), e o backlog da `publicacao` não ganha a pendência.
- **T-02: incluir**, atribuído, sem afirmar por conta própria. Fonte verificada no disco pelo autor em 2026-12-03: a dissertação de mestrado "HoneypotLabsac: Um Framework de Honeypot Virtual para o Android", UFMA, Programa de Pós-Graduação em Engenharia de Eletricidade, São Luís, 2012, que diz no Capítulo 5 que "o HoneypotLabsac é o primeiro Honeypot virtual a nível de aplicação para o sistema operacional Android" (o PDF é do dono; o caminho não vai para arquivo versionado). Frase na entrada 1: "A dissertação de mestrado sobre esse honeypot (UFMA, 2012) o apresenta como o primeiro honeypot virtual em nível de aplicação para o Android." / "The master's dissertation on this honeypot (UFMA, 2012) presents it as the first virtual application-level honeypot for Android." Sem o nome do autor nem do orientador. **Pendente do dono:** confirmar que o honeypot da entrada 1 é o HoneypotLabsac da dissertação; sem essa confirmação até a tarefa 9, a frase fica de fora e o relatório registra. O `conferir-conteudo` só confere paridade pt/en; a atribuição é confirmada pelo dono e registrada no `checklist.md`.
- T-04: a lista da §4.8 está certa como está.

### 4.8 Stack por evidência

Proposta para `about.stack` (nomes iguais nos dois idiomas; a página traduz só a área):

| `area` | `name` → `evidence` |
|--------|---------------------|
| `backend-dados` | TypeScript → hub; PostgreSQL → hub; Row Level Security → hub; Firestore → fiado |
| `web` | Next.js → hub |
| `mobile` | Flutter → app60, fiado; Kotlin → fiado; Jetpack Compose → fiado |

- `hub`, `app60` e `fiado` abreviam os slugs de §4.1. As fichas do Biló e do App 60+ podem acrescentar evidência ou item.
- Item só entra com ao menos uma evidência cujo estudo de caso o cite, e precisa manter ao menos uma no modo conservador. Por isso `Python`, que só teria o sddkit, fica para `curriculo-e-github`, junto do Rebalanceamento. Sem grupo `dados-ia` nesta etapa.

### 4.9 Build conservador do conteúdo real e testes

- `scripts/build-variant.mjs` ganha a variante `real-conservative`: conteúdo `content`, modo ligado, saída `out-conservative/`, sem copiar a pasta de capturas da fixture; o script fixa `SITE_CONTENT_DIR` em cada variante, em vez de herdá-lo do shell. As duas variantes atuais não mudam.
- `package.json` → `build:variants` roda as três. `.gitignore`, `eslint.config.mjs` e o `exclude` do `tsconfig.json` ignoram `out-conservative/`.
- `tests/unit/content-real.test.ts` (novo): 5 destaques nos slugs e na ordem de §4.1; só o `sddkit` oculto; `links` exatamente como em §4.1; toda evidência da stack cumpre §4.8 nos dois modos; cada corpo de projeto entre 250 e 600 palavras por idioma; "K Entre Nós" (com ou sem acento, espaço ou hífen) só na entrada da linha do tempo, varrendo `content/`, `messages/` e `public/`; nenhum e-mail fora de `content/site`, nenhum telefone em `content/`; texto visível do site e dos outros 4 projetos não cita `sddkit` nem `Protocolo-SDD` (a página do sddkit é a exceção); nenhuma imagem de `public/projects/` tem EXIF, XMP ou bloco de texto, e nenhuma passa de 300 KB.
- `tests/build/projects.test.ts`: trocar o bloco do conteúdo vazio por asserções do real: 5 pastas de projeto por idioma em `out/`, sem `_vazio`; cada página com um `h1`, 7 `h2` e ao menos uma `img`; Início com os 3 cartões na ordem; diagrama na página do Hub; em `out-conservative/`, 4 pastas, Início com Biló, App 60+ e Fiado, e nenhum `.html`, `.txt` ou `.js` com `sddkit`, `Protocolo-SDD` ou a frase sobre IA.
- `tests/build/output.test.ts`: incluir `out-conservative/` na varredura de terceiros.
- `tests/e2e/projects.spec.ts` e `pages.spec.ts`: trocar as asserções de vazio por: lista com 5 cartões, filtros funcionando por área; Início com 3 destaques; Sobre com trajetória e stack; a 360 px, sem rolagem horizontal no Início, na lista, em Sobre e nas 5 páginas de estudo de caso, nos dois idiomas; capa com altura de no máximo 0,63 da largura; galeria do Fiado em retrato.

### 4.10 Conferência e commits

- Branch `etapa-005-conteudo-destaques` a partir de `develop`; nunca commitar em `main`; sem push.
- Antes de cada commit que toque `content/`, `messages/` ou `public/projects/`, rodar `conferir-conteudo` sobre os arquivos alterados, informando os fatos e a origem; só commitar com veredito `APTO`. Cada captura também é aberta e olhada pelo executor.
- O dono lê os 5 estudos de caso e a página Sobre, nos dois idiomas, no site local, e aprova antes do fechamento.

---

## 5. Acceptance criteria

See evals.md.

---

## 6. Risks / watch points

- **Capturas ficam no histórico do Git.** Uma imagem com dado sensível commitada não sai com um commit novo: conferir antes do `git add`.
- **Modo conservador:** as capturas do sddkit continuam em `public/projects/sddkit/` e acessíveis por URL (limitação da 003, mantida).
- **Dois itens dependem de fora desta sessão.** As fichas do Biló e do App 60+ bloqueiam o fechamento. A entrada do K Entre Nós não bloqueia: o dono já declarou (T-03).
- **Pendências do dono antes da tarefa 9 e do texto do App 60+:** confirmar que o honeypot da entrada 1 é o HoneypotLabsac (T-02) e que o `TODO.md` do projeto é o backlog que ele chama de "melhorias que eu faria diferente" no App 60+ (A-05).
- **Emenda das fichas (Biló e App 60+):** resumir uma ficha na spec não reabre o lock inteiro. A emenda é registrada e passa por `conferir-conteudo` sobre os fatos informados; uma rodada delta do `sdd-audit` só é exigida se a emenda mudar um campo de §4.1 (`period`, `areas`, `type`, `links`) ou o escopo da etapa.
- **Commit é tarefa desta etapa:** o `sdd-audit` prefere todo sem commit, mas a convenção do projeto manda branch por etapa e commit por conteúdo, com autorização do dono (§4.10); exceção deliberada, sem push.
- **Capturas do Hub com "Antologias":** `central.png` e `projeto-admin.png` mostram o projeto e o slug do Biló; o dono confirmou em 2026-12-03 que podem aparecer.
- **Dado de terceiro em `.sdd/`:** a resposta F-03 em `perguntas.md` descrevia o tipo de comércio da pessoa que testou o Fiado; foi trocada por "pequeno comércio". `publicacao` varre `.sdd/` antes de abrir o repositório.
- **Datas e números envelhecem:** os projetos seguem ativos; por isso a data em cada número.
- **Segredo em repositório de origem:** ler só os arquivos indicados; nunca `.env*` nem configuração de serviço.
- **`conferir-conteudo` nunca rodou:** se falhar ou deixar passar algo visível, registrar no relatório.
- **Peso `full`:** a etapa toca gatilhos (`content/**`, `public/**`, `scripts/**`, `package.json`); exige `sdd-audit` antes do travamento.
- **Lentes sem efeito aqui:** CSP e cabeçalhos não mudam; não há ação externa; Lighthouse não é medido (fica com `seo-a11y-desempenho`); o export estático não ganha recurso de servidor; nenhum terceiro novo.
- **Testes locais:** rodar pelo PowerShell a partir de `P:\` maiúsculo, em Node 24.

### To measure before implementing

| Measurement | Owner | When | Outcome |
|-------------|-------|------|---------|
| A suíte do sddkit roda no clone, com `HOME` e `USERPROFILE` em pasta temporária | executor | antes do texto do sddkit | |
| `sddkit dashboard --ui web` gera painel sem caminho local visível; se mostrar, capturar só a área sem ele | executor | antes das capturas do sddkit | |
