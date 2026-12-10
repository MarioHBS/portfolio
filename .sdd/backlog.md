# Backlog

> Imported from discovery. Details remain here until `sdd-specify` consumes a stage.

## publicacao

**Origin.** escopo-original
**Context.** Checklist de segurança da seção 10 do briefing, domínio e produção; o repositório continua privado até aqui.
**Footprints.** docs/**, .github/**, README.md, content/site/**

**Tasks.**

- [ ] Conferir o e-mail público e a URL do LinkedIn em `content/site/{pt-BR,en,eo}.json` (informados em 2026-11-26, Q-009) e o Contato e o rodapé em produção
- [ ] Regenerar os 4 PDFs do currículo com o endereço do site, depois de decidido o domínio (Q-002), e repetir a revisão do dono (etapa 007)
- [ ] Varrer todo o histórico em busca de segredos (.env, google-services.json, local.properties, keystores, chaves) com gitleaks
- [ ] Confirmar que não há dado pessoal de terceiros, telefone nem endereço residencial no site
- [ ] Conferir os links externos com rel="noopener noreferrer"
- [ ] Configurar o domínio e publicar em produção
- [ ] Definir `SITE_URL` com o domínio escolhido, voltar a proteção para "Standard Protection" e medir o Lighthouse na produção (etapa 008)
- [ ] GitHub Actions bloqueado na conta (etapa 008, E-016): liberar ou registrar que o `verify` local é a barreira; ao rodar, conferir o `lhci` no `ubuntu-latest`
- [ ] Conferir se o sobrenome sozinho na 2ª linha de `og.png` incomoda (aceito "por enquanto" na etapa 008)
- [ ] Decidir como abrir o repositório (histórico limpo ou repositório novo)
- [ ] Antes de abrir o repositório, tirar dos arquivos **e do histórico** os detalhes internos do K Entre Nós e as menções a projeto de cliente sem autorização (`BRIEFING.md`, `discovery.md`, `discovery.json`, `.sdd/`), que passam do limite da Q-003, ou publicar com histórico limpo

## vitrine-dinamica

**Origin.** mudanca-do-cliente
**Context.** Melhoria de produto depois do MVP publicado: tornar o visual mais chamativo, de modo que o próprio site demonstre os recursos dinâmicos que o dono consegue entregar em desenvolvimento web. Hoje o briefing pede visual sóbrio, sem animações decorativas; esta etapa é a exceção planejada e exige uma nova decisão de design antes da especificação. Limites mantidos: Lighthouse ≥ 90, WCAG 2.2 AA, prefers-reduced-motion respeitado e nenhum script de terceiros por padrão.
**Footprints.** src/components/**, src/app/**, public/**, tests/**

**Tasks.**

- [ ] Definir, com protótipo no Claude Design, quais recursos dinâmicos o site vai demonstrar (animações de entrada, interações, demonstrações vivas dos projetos)
- [ ] Registrar a decisão de design (e ADR) que amplia a direção C sem quebrar os critérios de desempenho e acessibilidade
- [ ] Implementar os recursos com alternativa estática para prefers-reduced-motion
- [ ] Medir de novo Lighthouse (≥ 90) e acessibilidade (WCAG AA) com os efeitos ligados
