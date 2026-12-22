<!-- STRUCTURAL CHANGE LOG — produced by sdd-init, appended by sdd-close.
     Records every change to locked decisions (§2/§3), every mid-flight
     excursion back to DECIDING, and every renumbering — with date, reason
     and affected stages. The constitution §6 keeps only a dated-band index
     pointing here.
     The structural labels (this comment, the H1, the intro, the section
     heading) stay in English. The entry text ("what changed and why") is
     written in the project language (Settings > Language). -->

# Structural change log

> Append-only narrative of structural changes: locked-decision edits, DECIDING
> excursions, renumberings. Each entry has a date, a reason and the affected
> stages. The constitution's §6 is a dated-band index pointing here; this file
> is the long-form history.

## Entries

<!-- One line per change, newest at the top. Format:
     - [YYYY-MM-DD] — [what changed and why, project language] — affected stages: [NNN, ...]
     Keep the date format, the em dashes and the "affected stages:" label as-is;
     write the entry text in the project language. -->

- [2026-12-21] — Pedido do dono: reunir portfólio e currículo privado sob a pasta pai `portfolio-e-curriculo` e trazer para o repositório as fontes públicas do currículo (`cv/`) com um comando que regenera os 4 PDFs. Etapa inserida com sufixo antes da `abrir-repositorio` já canônica (`010-A`, peso `full` por tocar `package.json` e `content/**`); nenhuma decisão travada muda — affected stages: 010-A, 010
- [2026-12-21] — Pedido do dono: programar as 4 limitações do app Placar (README publicado em 2026-12-20) como etapa provisória placar-limitacoes, primeira da fila, depois da 010. O código é de outro repositório; nenhuma decisão travada mudou — affected stages: [placar-limitacoes]
- [2026-12-10] — Ao especificar a 009, o dono separou a publicação do site da abertura do repositório: D-009 passa a manter o repositório privado até a nova etapa provisória abrir-repositorio, e o domínio próprio vira a provisória dominio-proprio (Q-002: por ora, mariohbs.vercel.app) — affected stages: [009]
- [2026-12-08] — Q-008 resolvida pelo dono (quer ver as visitas) e nova decisão D-013: Vercel Web Analytics, sem cookies, no próprio domínio e declarado no rodapé. Na mesma spec, o nome acessível dos botões de idioma da 006 passa a incluir o texto visível (WCAG 2.5.3), por escolha do dono; ADR-008 ganha o Amendment 1 e a Q-010, uma nota. Criada a skill de projeto `acao-externa` — affected stages: [006, 008]
- [2026-12-07] — Currículo em PDF: `content/cv/` entra no modelo de conteúdo (ADR-002, Amendment 6) e o modo conservador passa a valer também para o PDF baixado (ADR-007, Amendment 1) — affected stages: 007
- [2026-12-04] — Q-010 resolvida pelo dono e decisão travada alterada (anti-regressão): D-002 passa de /pt e /en para /pt, /en e /eo, com o novo ADR-008 (supera o ADR-006, que vira `substituída`); D-003 lista `eo` nos arquivos por idioma e D-010 passa a falar em todos os idiomas do site; §1 (visão e definição de pronto), §2 e a lente de paridade de `audit-lenses.md` deixam de dizer "dois idiomas"; o ADR-002 ganha o Amendment 5. Escolhas: o dono revisa a tradução, tudo vira Esperanto (sem fallback), botão EO com nome "Esperanto", raiz detecta eo. Etapas completas afetadas: 001 (rotas, seletor, 404), 002 (modelo de conteúdo e `checkContent`), 003 (páginas), 004 (projetos) e 005 (conteúdo real), que continuam válidas e só ganham o 3º idioma; curriculo-e-github e seo-a11y-desempenho passam a incluir `eo` — affected stages: [001, 002, 003, 004, 005, 006, curriculo-e-github, seo-a11y-desempenho]
- [2026-12-04] — Pedido do dono: Esperanto como 3º idioma do site (gosto pessoal, está estudando a língua). Muda D-002/D-003/D-010 e o ADR-006 (pt-BR e en), então não entra na 005 (escopo congelado): nova pergunta Q-010 e etapa provisória idioma-esperanto, depois da 005 e antes de curriculo-e-github e seo-a11y-desempenho. Nenhuma decisão travada foi alterada ainda; o ADR nasce na etapa — affected stages: [005, curriculo-e-github, seo-a11y-desempenho]
- [2026-11-27] — Composição dos destaques mudada pelo dono na especificação da 005: entra o App 60+ Conexão Babaçu e sai o Rebalanceamento Inteligente, que passa a linha de tabela em curriculo-e-github; o Início destaca Antologias Biló, App 60+ e Fiado. Continuam 5 destaques — affected stages: [005]
- [2026-11-27] — Complemento de Q-003, Q-005 e Q-007: IESM e Reserva Lugar autorizados; CTO do K Entre Nós (produto da Smart Mobile Pro) desde 01/2026; App 60+ com período 2023–2024, tirado do histórico git do app; Big Labs confirmada na linha do tempo; demo do Biló informada; do Fiado, capturas — affected stages: [005]
- [2026-11-27] — Q-003, Q-004, Q-005 e Q-007 resolvidas pelo dono: o K Entre Nós sai dos destaques (fica só o cargo de CTO na linha do tempo, com limites registrados na Q-003) e o Protocolo-SDD/sddkit entra como 5º destaque, oculto no modo conservador; trabalhos de ML/dados ficam fora por ora. A definição de pronto segue com 5 destaques — affected stages: [005]
- [2026-11-26] — Q-006 resolvida pelo dono e nova decisão D-012 (ADR-007): o site não é conservador por padrão, e a variável de ambiente `SITE_CONSERVATIVE_MODE` (Vercel, lida no build) liga o modo conservador, que omite a frase sobre IA e o destaque do sddkit; mudar exige redeploy. A etapa paginas-base especifica o mecanismo — affected stages: [003]
- [2026-11-26] — Fecho da etapa 001 com divergências (report.md §7) e reconciliação de referências: (a) justificativas de D-008 e D-009 reescritas para qualificar os Q-NNN do briefing e a nota "Numeração" na §4; (b) D-007 encurtada para 533 bytes sem perder o essencial (valores completos no ADR-005); (c) números de etapa do plano original trocados por slugs na §2, em D-009, em D-011, na spec 001 e em `discovery.*`, com nota de legado na §5 para o que não se edita (corpo de ADR-003, ADR-004, ADR-006); (d) nova §8 External actions, após o primeiro deploy da Vercel virar produção pública contra a §7; (e) E-020 e E-021 da 001 passam para a etapa seo-a11y-desempenho; (f) 002-modelo-de-conteudo promovida e ADR-001, ADR-003 e ADR-006 passam a `implementada` — affected stages: [001, 002]
- [2026-11-25] — Auditoria fria das decisões importadas do discovery e abertura do gate: D-001 a D-011 travadas e ADR-001 a ADR-006 aceitas. Antes de travar, ainda como propostas: D-002 ganhou o redirecionamento da raiz no cliente (sem middleware na exportação estática) e o ADR-006; D-005 teve a justificativa corrigida (Netlify e Cloudflare Pages também atenderiam) no ADR-004; D-007 passou a exigir fontes autohospedadas (next/font), por coerência com a regra de não usar terceiros; §1 (modo de entrega: MVP primeiro) e §2 (princípios) foram preenchidos; as questões de §4 indicam a etapa que bloqueiam; as linhas longas de §3 foram encurtadas com ponteiro para os ADRs — affected stages: [001]
- [2026-11-25] — Instalação do kit a partir do discovery (11 decisões propostas, 9 etapas, 5 ADRs) — affected stages: [001]
