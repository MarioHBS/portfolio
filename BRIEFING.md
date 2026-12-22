# Portfólio — briefing do projeto

> Documento de partida para o levantamento (discovery) do SDD. Descreve **o que o projeto precisa ser**; as decisões técnicas aqui são **propostas**, para virarem ADRs depois de confirmadas.
> Este arquivo pode ir para um repositório público: não contém senhas, chaves, telefone nem dados de clientes sob sigilo.
> Criado em 23/11/2026. Origem do conteúdo: a pasta irmã privada `gerenciamento-curriculo` (trabalho do currículo, fora deste repositório).

---

## 1. Propósito

Um site público, em português e inglês, que **prova com projetos reais** o que o currículo afirma. O público principal é quem avalia candidatos a **desenvolvedor júnior** (recrutadores, líderes técnicos, clientes de freela), e a decisão que o site deve apoiar é: "vale a pena chamar este candidato para uma entrevista?".

O site não substitui o currículo; ele leva o visitante do currículo ao código, às decisões e às capturas de tela em menos de 2 minutos.

## 2. Quem é o dono e como ele quer ser visto

**Mário Henrique Braga Santos**, São Luís (MA), Brasil. Formado em Ciência da Computação (UFMA, 2018).

Posicionamento:

- **Desenvolvedor Full-Stack / Backend júnior** com TypeScript e PostgreSQL, tendo **mobile (Flutter/Android)** como segundo eixo.
- Diferenciais a demonstrar: regras de negócio no banco (RLS, RPC), modelagem de dados, entrega de ponta a ponta como desenvolvedor único, método orientado a especificação (SDD) com ADRs.
- Aceita trabalho remoto (Brasil ou exterior) e presencial em São Luís; mudança para Belo Horizonte em casos específicos.
- Não tem vínculo formal de desenvolvimento em empresa recente. O site deve mostrar **entregas reais** (projetos pessoais, freelas, trabalho para clientes), não esconder isso nem exagerá-lo.

### Como tratar o uso de IA

O dono usa assistentes de IA no desenvolvimento. O site deve ser **honesto e sem alarde**:

- Uma frase na página Sobre explicando o método: especificação e ADRs próprios, IA implementa em etapas pequenas, revisão e testes dele.
- Nas páginas de projeto, destacar **decisões, testes e compromissos** (o que é dele), não só a stack.
- Nunca esconder nem reescrever histórico de commits que mostrem coautoria de IA.

## 3. Escopo

### Dentro do escopo

- Site estático bilíngue (pt-BR e en), com 4 áreas: Início, Projetos (lista + estudo de caso), Sobre, Contato.
- Download do currículo (PDF) em português e inglês.
- Estudos de caso para os projetos de destaque, com capturas, diagramas e links.
- Links para GitHub e LinkedIn.
- SEO básico, acessibilidade, desempenho e privacidade (sem rastreadores de terceiros por padrão).

### Fora do escopo (não fazer agora)

- Login, painel administrativo, banco de dados ou backend próprio.
- Blog, comentários, newsletter e analytics invasivo.
- Formulário de contato com envio (usar `mailto:` e links; ver questão Q-004).
- Qualquer área privada. O **Hub de Gestão de Projetos** é um projeto separado e privado, e aparece aqui apenas como estudo de caso.
- Publicar código de projetos privados ou de clientes.

## 4. Conteúdo e páginas

### 4.1 Início

- Nome, título ("Desenvolvedor Full-Stack / Backend"), frase de posicionamento de 1 a 2 linhas.
- 3 projetos de destaque (cartões com captura, resumo, stack e link para o estudo de caso).
- Botões: **Baixar currículo** (PDF, no idioma atual), **GitHub**, **LinkedIn**.
- Resumo de disponibilidade: remoto, São Luís, aberto a vagas júnior.

### 4.2 Projetos

- **Lista** com filtro por área (Backend/dados, Web, Mobile, Dados/IA) e por tipo (produto, cliente, estudo).
- **Estudo de caso** por projeto de destaque, com estrutura fixa:
  1. Contexto e problema.
  2. Meu papel (desenvolvedor único, ou parte de um projeto maior).
  3. Decisões técnicas e o porquê (com alternativas descartadas).
  4. Como foi testado.
  5. Resultado e status.
  6. Stack, links (código, demonstração, loja) e capturas.
  7. O que faria diferente hoje.
- Projetos secundários: apenas linha da tabela, sem página própria.

### 4.3 Sobre

- Resumo pessoal curto e honesto.
- **Linha do tempo:** pesquisa (PIBIC/UFMA) → startups Android → projetos e freelas 2022–2026.
- **Método de trabalho:** SDD, ADRs, testes, e a frase sobre IA (seção 2).
- Stack por área, organizada por **força de evidência** (o que tem projeto comprovando), não por lista de desejos.

### 4.4 Contato

- E-mail (ofuscado contra coleta automática), GitHub, LinkedIn.
- Texto curto de disponibilidade (tipo de vaga, remoto, localização).

## 5. Catálogo de projetos

Fonte do rascunho: `portfolio_projetos.md`, na pasta irmã privada `gerenciamento-curriculo`. Papel do dono em todos: desenvolvedor único, salvo indicação.

### Destaques (estudo de caso completo)

| Projeto | O que mostra | Stack | Código | Restrição de publicação |
|---|---|---|---|---|
| **K Entre Nós** | Cargo de CTO na Smart Mobile Pro, desde 01/2026. | — | Privado | Só o cargo é citado (Q-003). |
| **Hub de Gestão de Projetos** | Next.js 16, login Google, RLS com papéis separados, 2FA do administrador, i18n, testes de banco e e2e. | Next.js, TypeScript, Postgres (Neon), Drizzle, Auth.js, Vercel | Privado (`Hub-Projetos`) | O README já tem capturas em `docs/capturas`. Não expor `.env`, e-mails de clientes nem a configuração do Google/Neon. |
| **Antologias Biló** | Projeto contratado: site, sistema e identidade visual; inscrição com texto, pagamento, estados editoriais, painel administrativo. | Web, Supabase | Privado | **Confirmar com o cliente** o que pode ser divulgado antes de publicar. |
| **Fiado** | Evolução 2022–2026: Android/Java → Compose → Flutter. Decisões de arquitetura e migração. | Flutter, Firebase | Privado (`ControleFiado`) | Remover configuração do Firebase; confirmar licença antes de abrir. |
| **Rebalanceamento Inteligente** | Regras de negócio em Python, CLI e GUI, Firestore ou JSON. | Python, PySide6, Pandas, Firestore | Privado | Demonstrar apenas com **dados fictícios**. |

### Públicos (podem ter link direto para o código)

- **Protocolo-SDD / sddkit:** CLI em Python para desenvolvimento orientado a especificação com agentes de IA. `github.com/MarioHBS/Protocolo-SDD`
- **Projeto de cliente sem autorização de citação.**
- **Article CO2:** dados e pesquisa. `github.com/MarioHBS/ArticleCO2`
- **Placar interativo** (Flutter). `github.com/MarioHBS/placar_iterativo_app`

### Secundários (linha de tabela)

IESM Controle de Frequência (2024, React/TypeScript/Firebase) · Reserva Lugar (2022, freela Flutter) · projeto de cliente sem autorização de citação · App 60+ Conexão Babaçu (Flutter, edital Centelha II) · HoneypotLabsac (PIBIC/UFMA, Java/Android) · Pac-Man Party (React/TypeScript).

### Regras de curadoria

- Cursos EBAC (exercícios no GitHub): **no máximo** uma linha na seção de formação. Não são experiência profissional.
- Projetos sob sigilo ou de terceiros que não autorizaram divulgação **não são citados**.
- Todo item sem data certa fica fora até ser confirmado.

## 6. Requisitos funcionais

| ID | Requisito |
|---|---|
| RF-01 | Troca de idioma pt-BR/en em qualquer página, preservando a rota; o idioma escolhido é lembrado. |
| RF-02 | Detecção inicial do idioma pelo navegador, com pt-BR como padrão. |
| RF-03 | Lista de projetos com filtros por área e tipo, sem recarregar a página. |
| RF-04 | Página de estudo de caso gerada a partir de um arquivo de dados (um arquivo por projeto e por idioma). |
| RF-05 | Download do currículo PDF no idioma ativo, servido do próprio site. |
| RF-06 | Capturas de tela com texto alternativo e carregamento preguiçoso. |
| RF-07 | Tema claro e escuro, respeitando a preferência do sistema. |
| RF-08 | Página 404 amigável e `sitemap.xml`/`robots.txt` gerados no build. |
| RF-09 | Metadados Open Graph e `canonical`/`hreflang` por página e idioma. |

## 7. Requisitos não funcionais

- **Desempenho:** Lighthouse ≥ 90 em desempenho, acessibilidade, boas práticas e SEO, no celular.
- **Acessibilidade:** WCAG 2.2 AA; navegação por teclado; contraste conferido nos dois temas; respeita `prefers-reduced-motion`.
- **Responsivo:** a partir de 360 px de largura.
- **Privacidade:** sem cookies de rastreio nem scripts de terceiros por padrão. Se houver métrica, usar solução sem cookies e declarar na página.
- **Segurança:** site estático; cabeçalhos de segurança (CSP, `X-Content-Type-Options`, `Referrer-Policy`); nenhuma chave no repositório; e-mail ofuscado.
- **Manutenção:** adicionar um projeto = adicionar arquivos de dados, sem mexer em código.
- **Idiomas:** todo texto visível vem de catálogos ou arquivos de conteúdo; as duas línguas têm as **mesmas chaves** (verificado por teste).
- **Hospedagem:** gratuita, com deploy automático a partir da branch principal.

## 8. Stack e arquitetura propostas

Escolhas a confirmar como decisões (D-xxx/ADR) no SDD. Elas reaproveitam o que o dono já usa no Hub de Gestão de Projetos.

| Tema | Proposta | Alternativa |
|---|---|---|
| Framework | **Next.js (App Router)**, exportação estática, TypeScript | Astro (menos JavaScript no cliente) |
| Idioma | `next-intl`, rotas `/pt` e `/en`, catálogos `messages/pt-BR.json` e `en.json` | — |
| Conteúdo | Arquivos **MDX/JSON** por projeto e idioma em `content/` | Um CMS (descartado: complexidade sem necessidade) |
| Estilo | styled-components ou CSS Modules, com variáveis de tema | Tailwind |
| Testes | Vitest (unidade e validação de conteúdo), Playwright (navegação nos dois idiomas), Lighthouse no CI | — |
| Qualidade | ESLint, TypeScript estrito, `markdownlint` | — |
| Hospedagem | Vercel (deploy por push) | GitHub Pages |
| Node | 24 (`.nvmrc`), como no Hub | — |

Estrutura de pastas sugerida:

```text
portfolio/
├── .sdd/                  # instalado depois, com o SDD
├── content/
│   ├── projects/<slug>/{pt-BR,en}.mdx   # estudos de caso
│   └── site/{pt-BR,en}.json             # textos de Início, Sobre e Contato
├── messages/              # rótulos da interface (pt-BR.json, en.json)
├── public/
│   ├── cv/                # PDFs do currículo
│   └── projects/<slug>/   # capturas e diagramas
├── src/                   # app, componentes, i18n, utilitários
├── tests/                 # unit, e2e, conteúdo
└── docs/                  # decisões, checklist de publicação
```

## 9. Design

- **Visual sóbrio e profissional.** Combina com o currículo: tipografia limpa, azul-escuro `#1f3a5f` como cor de acento (a mesma do `resume.css`), muito espaço em branco.
- Hierarquia clara: título, subtítulo, 3 destaques. Sem carrosséis, sem animações decorativas, sem efeitos que atrapalhem a leitura.
- Cartões de projeto com captura real, não ilustração genérica.
- Diagramas simples (SVG inline) para as decisões de dados e de acesso, que são os pontos fortes a mostrar.
- Referência de mockups: a ferramenta Stitch está disponível, se o dono quiser prototipar telas antes de codificar.

## 10. Segurança e publicação (obrigatório antes de abrir o repositório)

- [ ] Varrer `.env`, `google-services.json`, `local.properties`, keystores, chaves do Firebase/Supabase/Neon em **todo o histórico** (`git log --all -- .env`, ferramenta como `gitleaks`).
- [ ] Nenhum dado pessoal de terceiros (e-mails de clientes, nomes de usuários, valores de contratos) em capturas, texto ou dados de exemplo.
- [ ] Capturas de projetos privados com dados **fictícios** ou desfocados.
- [ ] Autorização por escrito (mensagem basta) do cliente para cada projeto de cliente exibido.
- [ ] Telefone e endereço residencial fora do site.
- [ ] Revisar cada link externo; todos com `rel="noopener noreferrer"`.

## 11. Sugestão de etapas (para o roadmap do SDD)

| # | Etapa | Resultado |
|---|---|---|
| 001 | Fundação | Next.js estático, TypeScript, i18n pt/en, tema, CI, deploy de preview |
| 002 | Modelo de conteúdo | Esquema dos arquivos de projeto, validação (testes de chaves iguais nos dois idiomas) |
| 003 | Páginas base | Início, Sobre, Contato, 404, navegação, rodapé |
| 004 | Projetos | Lista com filtros e página de estudo de caso |
| 005 | Conteúdo dos destaques | K Entre Nós, Hub, Biló, Fiado, Rebalanceamento (texto, capturas, diagramas) |
| 006 | Currículo e dados do GitHub | Download dos PDFs, links, secundários e públicos |
| 007 | SEO, acessibilidade e desempenho | Metadados, sitemap, Lighthouse ≥ 90, WCAG AA |
| 008 | Publicação | Segurança (seção 10), domínio, produção |

## 12. Critérios de aceite do projeto

1. Um visitante abre o site no celular, entende **quem é o dono e o que ele faz** em até 10 segundos e chega ao código ou a um estudo de caso em até 3 toques.
2. As duas línguas têm o mesmo conteúdo e a mesma navegação.
3. Os 5 destaques têm estudo de caso completo, com ao menos uma captura e uma decisão técnica explicada.
4. Lighthouse ≥ 90 nas quatro categorias, no celular.
5. Nenhum item da checklist de segurança (seção 10) pendente.
6. Adicionar um projeto novo exige só arquivos de conteúdo.

## 13. Questões em aberto

| ID | Questão | Bloqueia |
|---|---|---|
| Q-001 | Domínio próprio (ex.: nome.dev) ou o subdomínio da Vercel? | Etapa 008 |
| Q-002 | Framework: Next.js estático (reaproveita o Hub) ou Astro? | Etapa 001 |
| Q-003 | Quais projetos de cliente têm autorização para aparecer (Biló? App 60+?) | Etapa 005 |
| Q-004 | Formulário de contato, ou só e-mail/LinkedIn? | Etapa 003 |
| Q-005 | Entram os trabalhos de ML/dados (Article CO2, Moodle ML XAI, InterSCity)? Dependem do contexto (pós, laboratório, curso) e de haver artigo publicado. | Etapa 005 |
| Q-006 | Anos exatos de PIBIC, App 60+ (Centelha) e vínculo atual com a Smart Mobile Pro. | Etapa 005 |
| Q-007 | Versão "conservadora" do site (sem destaque a IA e ao `sddkit`) ou só no currículo? | Etapa 003 |
| Q-008 | Haverá demonstrações ao vivo (APK, site no ar) para K Entre Nós, Fiado e Biló? | Etapa 005 |
| Q-009 | O repositório do portfólio é público desde o início, ou só na publicação final? | Etapa 001 |

## 14. Materiais de origem (fora deste repositório)

- `portfolio_projetos.md`, na pasta irmã privada `gerenciamento-curriculo` — rascunho do conteúdo, por projeto.
- `Curriculo_Mario_Henrique_PT.md` e `Resume_Mario_Henrique_EN.md`, na pasta irmã privada `gerenciamento-curriculo` — currículo pessoal completo. Os PDFs **do site** saem de `cv/` por `npm run cv:build`.
- `entrevista.md`, na pasta irmã privada `gerenciamento-curriculo` — fatos confirmados (pasta **privada**, não copiar para cá).
- `P:\ProjectsWEB\PESSOAL\hub-gestao-projetos` — repositório do Hub: README com capturas (`docs/capturas`), estrutura `messages/`, configuração de testes e o método SDD aplicado (`.sdd/`).
- GitHub: `github.com/MarioHBS`.
