# Backlog

> Imported from discovery. Details remain here until `sdd-specify` consumes a stage.

## modelo-de-conteudo

**Origin.** escopo-original
**Context.** Esquema dos arquivos de projeto e de site, com validação que garante as mesmas chaves nos dois idiomas, de forma que adicionar um projeto exija só arquivos de conteúdo.
**Footprints.** content/**, src/content/**, tests/content/**

**Tasks.**

- [ ] Definir o esquema dos arquivos de projeto (área, tipo, destaque, links, capturas) e de content/site
- [ ] Implementar o carregamento tipado do conteúdo MDX/JSON por projeto e idioma (RF-04)
- [ ] Testar que pt-BR e en têm as mesmas chaves e os mesmos projetos
- [ ] Criar um projeto de exemplo para validar o fluxo de ponta a ponta

## paginas-base

**Origin.** escopo-original
**Context.** Início, Sobre, Contato, 404, navegação e rodapé, com contato por mailto com e-mail ofuscado. A questão Q-006 (versão conservadora) precisa estar resolvida antes do texto de Sobre.
**Footprints.** src/app/**, src/components/**, messages/**, content/site/**, tests/e2e/**

**Tasks.**

- [ ] Construir o layout, a navegação e o rodapé, com seletor de idioma e de tema
- [ ] Construir Início (nome, título, posicionamento, 3 destaques, botões de currículo/GitHub/LinkedIn, disponibilidade)
- [ ] Construir Sobre (resumo, linha do tempo, método SDD/ADR com a frase sobre IA, stack por força de evidência)
- [ ] Construir Contato com e-mail ofuscado e links, e a página 404 amigável (RF-08)
- [ ] Testar a navegação nos dois idiomas com Playwright

## projetos

**Origin.** escopo-original
**Context.** Lista de projetos com filtro por área e tipo sem recarregar a página e página de estudo de caso com a estrutura fixa de 7 seções, gerada dos arquivos de conteúdo.
**Footprints.** src/app/**/projetos/**, src/components/projects/**, tests/**

**Tasks.**

- [ ] Construir a lista com filtros por área (Backend/dados, Web, Mobile, Dados/IA) e tipo (produto, cliente, estudo) (RF-03)
- [ ] Construir a página de estudo de caso com as 7 seções fixas, gerada do conteúdo (RF-04)
- [ ] Exibir capturas com texto alternativo e carregamento preguiçoso (RF-06)
- [ ] Suportar diagramas em SVG inline
- [ ] Mostrar projetos secundários apenas como linha de tabela, sem página própria

## conteudo-destaques

**Origin.** escopo-original
**Context.** Estudos de caso de K Entre Nós, Hub de Gestão de Projetos, Antologias Biló, Fiado e Rebalanceamento Inteligente, com capturas e diagramas sem dados sensíveis. Depende das autorizações de clientes (Q-003), do escopo de ML/dados (Q-004), das datas (Q-005) e das demonstrações ao vivo (Q-007).
**Footprints.** content/projects/**, public/projects/**

**Tasks.**

- [ ] Obter ou confirmar a autorização dos clientes dos projetos exibidos (Biló e demais)
- [ ] Escrever o estudo de caso de cada um dos 5 destaques em pt-BR e en, com decisões técnicas e alternativas descartadas
- [ ] Preparar capturas com dados fictícios ou desfocados e diagramas SVG (modelo de dados e controle de acesso)
- [ ] Revisar cada texto e imagem contra a checklist de segurança da seção 10 do briefing

## curriculo-e-github

**Origin.** escopo-original
**Context.** Download dos PDFs do currículo no idioma ativo, links do GitHub e do LinkedIn, projetos públicos com link direto para o código e projetos secundários em tabela.
**Footprints.** public/cv/**, content/projects/**, content/site/**, src/components/**

**Tasks.**

- [ ] Publicar os PDFs em pt-BR e en e o botão de download no idioma ativo (RF-05)
- [ ] Cadastrar os projetos públicos (Protocolo-SDD/sddkit, Article CO2, Placar interativo) com link para o código
- [ ] Cadastrar os projetos secundários em tabela, só com datas confirmadas
- [ ] Aplicar as regras de curadoria (EBAC em uma linha na formação, nada sob sigilo)

## seo-a11y-desempenho

**Origin.** escopo-original
**Context.** Metadados, sitemap, acessibilidade WCAG 2.2 AA, Lighthouse ≥ 90 nas quatro categorias no celular e cabeçalhos de segurança.
**Footprints.** src/app/**, src/components/**, public/**, .github/**, tests/**

**Tasks.**

- [ ] Gerar Open Graph, canonical e hreflang por página e idioma (RF-09)
- [ ] Gerar sitemap.xml e robots.txt no build (RF-08)
- [ ] Conferir WCAG 2.2 AA: teclado, contraste nos dois temas e prefers-reduced-motion
- [ ] Garantir layout responsivo a partir de 360 px
- [ ] Configurar os cabeçalhos de segurança em vercel.json (CSP, X-Content-Type-Options, Referrer-Policy). O export estático do Next gera 3 scripts inline diferentes por página (verificado na etapa 001), então decidir entre `script-src 'self' 'unsafe-inline'` com as demais diretivas rígidas e um passo de build que gere hashes por rota; o tema usa public/theme-init.js, arquivo próprio
- [ ] Gerar canonical e hreflang já com a barra final (`/pt/`, `/en/`), pois a etapa 001 usa `trailingSlash: true`; a raiz `/` é só um redirecionamento no cliente (hreflang x-default)
- [ ] Rodar Lighthouse no CI (lhci) e atingir ≥ 90 nas quatro categorias no celular; D-010 prevê o Lighthouse no CI e a etapa 001 não o inclui
- [ ] Herdado da 001 (E-020): conseguir o CI verde no GitHub; hoje as Actions estão bloqueadas na conta (HTTP 422) e há 0 execuções do workflow `ci.yml`. Pré-requisito: o dono regularizar a conta
- [ ] Herdado da 001 (E-021): ligar o projeto da Vercel ao repositório `MarioHBS/portfolio`, fixar Node 24.x no projeto, ter preview por branch e a confirmação visual do dono em `/pt/` e `/en/`; manter Deployment Protection em "All Deployments" até a etapa publicacao (constitution §8)

## publicacao

**Origin.** escopo-original
**Context.** Checklist de segurança da seção 10 do briefing, domínio e produção; o repositório continua privado até aqui.
**Footprints.** docs/**, .github/**, README.md

**Tasks.**

- [ ] Varrer todo o histórico em busca de segredos (.env, google-services.json, local.properties, keystores, chaves) com gitleaks
- [ ] Confirmar que não há dado pessoal de terceiros, telefone nem endereço residencial no site
- [ ] Conferir os links externos com rel="noopener noreferrer"
- [ ] Configurar o domínio e publicar em produção
- [ ] Decidir como abrir o repositório (histórico limpo ou repositório novo)

## vitrine-dinamica

**Origin.** mudanca-do-cliente
**Context.** Melhoria de produto depois do MVP publicado: tornar o visual mais chamativo, de modo que o próprio site demonstre os recursos dinâmicos que o dono consegue entregar em desenvolvimento web. Hoje o briefing pede visual sóbrio, sem animações decorativas; esta etapa é a exceção planejada e exige uma nova decisão de design antes da especificação. Limites mantidos: Lighthouse ≥ 90, WCAG 2.2 AA, prefers-reduced-motion respeitado e nenhum script de terceiros por padrão.
**Footprints.** src/components/**, src/app/**, public/**, tests/**

**Tasks.**

- [ ] Definir, com protótipo no Claude Design, quais recursos dinâmicos o site vai demonstrar (animações de entrada, interações, demonstrações vivas dos projetos)
- [ ] Registrar a decisão de design (e ADR) que amplia a direção C sem quebrar os critérios de desempenho e acessibilidade
- [ ] Implementar os recursos com alternativa estática para prefers-reduced-motion
- [ ] Medir de novo Lighthouse (≥ 90) e acessibilidade (WCAG AA) com os efeitos ligados
