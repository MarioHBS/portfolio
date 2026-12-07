# Backlog

> Imported from discovery. Details remain here until `sdd-specify` consumes a stage.

## curriculo-e-github

**Origin.** escopo-original
**Context.** Download dos PDFs do currículo no idioma ativo, links do GitHub e do LinkedIn, projetos públicos com link direto para o código e projetos secundários em tabela.
**Footprints.** public/cv/**, content/projects/**, content/site/**, src/components/**

**Tasks.**

- [ ] Publicar os PDFs em pt-BR e en e o botão de download no idioma ativo (RF-05); decidir com o dono se há também PDF em Esperanto (`eo`, etapa 006)
- [ ] Cadastrar os projetos públicos (Placar interativo) com link para o código; o Protocolo-SDD/sddkit virou destaque (conteudo-destaques) e o Article CO2 fica fora por ora (Q-004)
- [ ] Cadastrar os projetos secundários em tabela, só com datas confirmadas; o App 60+ Conexão Babaçu virou destaque (conteudo-destaques)
- [ ] Rebalanceamento Inteligente em linha de tabela (saiu dos destaques em 2026-11-27): 2026 (commits de 02/2026 a 04/2026), sem testes automatizados achados, sem link; nunca abrir planilhas, JSON de carteira nem chaves do projeto. Depois, acrescentar `Python` à stack por evidência de Sobre (o sddkit fica oculto no modo conservador)
- [ ] IESM Controle de Frequência e Reserva Lugar: trabalhos para clientes, liberados pelo dono em 2026-11-27 (a declaração do dono vale como autorização; não pedir comprovante)
- [ ] Aplicar as regras de curadoria (EBAC em uma linha na formação, nada sob sigilo)

## seo-a11y-desempenho

**Origin.** escopo-original
**Context.** Metadados, sitemap, acessibilidade WCAG 2.2 AA, Lighthouse ≥ 90 nas quatro categorias no celular e cabeçalhos de segurança.
**Footprints.** src/app/**, src/components/**, public/**, .github/**, tests/**

**Tasks.**

- [ ] Gerar Open Graph, canonical e hreflang por página e idioma (RF-09), incluindo `eo` (etapa 006); sitemap com as rotas `/eo/`
- [ ] Gerar sitemap.xml e robots.txt no build (RF-08)
- [ ] Conferir WCAG 2.2 AA: teclado, contraste nos dois temas e prefers-reduced-motion
- [ ] Garantir layout responsivo a partir de 360 px
- [ ] Configurar os cabeçalhos de segurança em vercel.json (CSP, X-Content-Type-Options, Referrer-Policy). O export estático do Next gera 3 scripts inline diferentes por página (verificado na etapa 001), então decidir entre `script-src 'self' 'unsafe-inline'` com as demais diretivas rígidas e um passo de build que gere hashes por rota; o tema usa public/theme-init.js, arquivo próprio
- [ ] Gerar canonical e hreflang já com a barra final (`/pt/`, `/en/`), pois a etapa 001 usa `trailingSlash: true`; a raiz `/` é só um redirecionamento no cliente (hreflang x-default)
- [ ] Rodar Lighthouse no CI (lhci) e atingir ≥ 90 nas quatro categorias no celular; D-010 prevê o Lighthouse no CI e a etapa 001 não o inclui
- [ ] Herdado da 004: excluir do `sitemap.xml` a página sentinela `/[locale]/projetos/_vazio/` enquanto ela existir (só existe quando não há estudo de caso real; é `noindex` e tem conteúdo de 404)
- [ ] Herdado da 001 (E-020): conseguir o CI verde no GitHub; hoje as Actions estão bloqueadas na conta (HTTP 422) e há 0 execuções do workflow `ci.yml`. Pré-requisito: o dono regularizar a conta
- [ ] Herdado da 001 (E-021): ligar o projeto da Vercel ao repositório `MarioHBS/portfolio`, fixar Node 24.x no projeto, ter preview por branch e a confirmação visual do dono em `/pt/` e `/en/`; manter Deployment Protection em "All Deployments" até a etapa publicacao (constitution §8)

## publicacao

**Origin.** escopo-original
**Context.** Checklist de segurança da seção 10 do briefing, domínio e produção; o repositório continua privado até aqui.
**Footprints.** docs/**, .github/**, README.md, content/site/**

**Tasks.**

- [ ] Conferir o e-mail público e a URL do LinkedIn em `content/site/{pt-BR,en,eo}.json` (informados em 2026-11-26, Q-009) e o Contato e o rodapé em produção
- [ ] Varrer todo o histórico em busca de segredos (.env, google-services.json, local.properties, keystores, chaves) com gitleaks
- [ ] Confirmar que não há dado pessoal de terceiros, telefone nem endereço residencial no site
- [ ] Conferir os links externos com rel="noopener noreferrer"
- [ ] Configurar o domínio e publicar em produção
- [ ] Decidir como abrir o repositório (histórico limpo ou repositório novo)
- [ ] Antes de abrir o repositório, tirar dos arquivos **e do histórico** os detalhes internos do K Entre Nós (`BRIEFING.md`, `discovery.md`, `discovery.json`, `.sdd/`), que passam do limite da Q-003, ou publicar com histórico limpo

## vitrine-dinamica

**Origin.** mudanca-do-cliente
**Context.** Melhoria de produto depois do MVP publicado: tornar o visual mais chamativo, de modo que o próprio site demonstre os recursos dinâmicos que o dono consegue entregar em desenvolvimento web. Hoje o briefing pede visual sóbrio, sem animações decorativas; esta etapa é a exceção planejada e exige uma nova decisão de design antes da especificação. Limites mantidos: Lighthouse ≥ 90, WCAG 2.2 AA, prefers-reduced-motion respeitado e nenhum script de terceiros por padrão.
**Footprints.** src/components/**, src/app/**, public/**, tests/**

**Tasks.**

- [ ] Definir, com protótipo no Claude Design, quais recursos dinâmicos o site vai demonstrar (animações de entrada, interações, demonstrações vivas dos projetos)
- [ ] Registrar a decisão de design (e ADR) que amplia a direção C sem quebrar os critérios de desempenho e acessibilidade
- [ ] Implementar os recursos com alternativa estática para prefers-reduced-motion
- [ ] Medir de novo Lighthouse (≥ 90) e acessibilidade (WCAG AA) com os efeitos ligados
