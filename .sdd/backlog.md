# Backlog

> Imported from discovery. Details remain here until `sdd-specify` consumes a stage.

## abrir-repositorio

**Origin.** escopo-original
**Context.** Parte da antiga etapa `publicacao`, separada por escolha do dono em 2026-12-10. O repositório continua privado até aqui (D-009). Abrir não se desfaz.
**Footprints.** .github/**, README.md, BRIEFING.md, discovery.*, .sdd/**

**Tasks.**

- [ ] Varrer todo o histórico em busca de segredos (.env, google-services.json, local.properties, keystores, chaves) com gitleaks (não está instalado: baixar pede autorização)
- [ ] Tirar dos arquivos **e do histórico** os detalhes internos do K Entre Nós e as menções a projeto de cliente sem autorização (`BRIEFING.md`, `discovery.md`, `discovery.json`, `.sdd/`), que passam do limite da Q-003, ou publicar com histórico limpo
- [ ] Decidir como abrir o repositório (histórico limpo ou repositório novo)
- [ ] GitHub Actions bloqueado na conta (etapa 008, E-016): liberar ou registrar que o `verify` local é a barreira; ao rodar, conferir o `lhci` no `ubuntu-latest`

## dominio-proprio

**Origin.** mudanca-do-cliente
**Context.** Domínio próprio depois da publicação no subdomínio da Vercel (Q-002): `mariohbs.dev.br` ou `mariohbs.dev`.
**Footprints.** content/cv/**, tests/unit/cv.test.ts, README.md

**Tasks.**

- [ ] Registrar o domínio (dono) e ligar na Vercel, mantendo `mariohbs.vercel.app` redirecionando
- [ ] Trocar `SITE_URL`, gerar os 4 PDFs com o endereço novo e repetir a leitura do dono
- [ ] Cadastrar o domínio no Search Console

## vitrine-dinamica

**Origin.** mudanca-do-cliente
**Context.** Melhoria de produto depois do MVP publicado: tornar o visual mais chamativo, de modo que o próprio site demonstre os recursos dinâmicos que o dono consegue entregar em desenvolvimento web. Hoje o briefing pede visual sóbrio, sem animações decorativas; esta etapa é a exceção planejada e exige uma nova decisão de design antes da especificação. Limites mantidos: Lighthouse ≥ 90, WCAG 2.2 AA, prefers-reduced-motion respeitado e nenhum script de terceiros por padrão.
**Footprints.** src/components/**, src/app/**, public/**, tests/**

**Tasks.**

- [ ] Avaliar JSON-LD (dados estruturados de pessoa e projetos)
- [ ] Definir, com protótipo no Claude Design, quais recursos dinâmicos o site vai demonstrar (animações de entrada, interações, demonstrações vivas dos projetos)
- [ ] Registrar a decisão de design (e ADR) que amplia a direção C sem quebrar os critérios de desempenho e acessibilidade
- [ ] Implementar os recursos com alternativa estática para prefers-reduced-motion
- [ ] Medir de novo Lighthouse (≥ 90) e acessibilidade (WCAG AA) com os efeitos ligados
