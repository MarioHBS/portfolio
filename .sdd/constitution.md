<!--
  PROJECT CONSTITUTION
  The most important file in .sdd/. It holds (a) settings, (b) the current
  state, (c) locked structural decisions, (d) the CANONICAL stage index and
  (e) this project's decision conventions. Every agent reads it right after
  README.md.

  This file is YOURS: the sddkit CLI creates it once and never overwrites it.
  Fields in <...> are filled in when the agent is invoked and the project is
  explained. IDs (stages, D-NNN, Q-NNN) are append-only and immutable.
-->

# Constitution — Portfólio

## Settings

<!-- Set by `sddkit init`. Edit by hand to toggle features later. -->

- **Language:** pt-BR
  <!-- All interactions and generated artifacts use this language.
       The skill instructions stay in English by design. -->
- **Estimation tracking:** off
  <!-- When turning this ON later: past stages may have coarse metrics.
       Durations are reconstructed from report dates, so early stages can be
       approximate. Say so explicitly rather than presenting them as exact. -->
- **Documentation:** on
  <!-- When on, the sdd-document skill plans the documentation set together
       with the user, based on the actual project. -->
- **Parallel tracks:** off
  <!-- Off by default -- turn on only if you actually want two agent
       sessions working stages of this project at the same time. -->
- **Eval Driven Development:** on
  <!-- When on, locked stages carry evals.md and closing stages record
       checklist.md evidence. -->

---

## Current state

<!-- HARD CAP: ~5 lines for the top-level pointer. This field is a POINTER,
     not a diary. All closing narrative goes to the stage's report.md and to
     §6. If parallel tracks are open, list them in "Active tracks" below
     instead of trying to cram more than one active stage into the fields
     above -- each track's own detail lives in tracks/<slug>/state.md. -->

- **State:** IMPLEMENTING
- **Active stage:** 011-recomendacoes-ia-curriculo
- **Next action:** implement the active stage following stages/011-recomendacoes-ia-curriculo/spec.md
- **Last updated:** 2026-12-27

> States and flow are in `README.md`. No production code while the state is
> `INITIALIZING` or `DECIDING`. §5 is the canonical index; `roadmap.md` derives
> from it; disk is the truth about what is actually done.

<!-- Only present once `sdd-track` has opened at least one track. Append a
     row here when a track opens; remove a row only when that track's fork is
     merged via `sdd-reconcile` (never mid-flight). One row per track --
     append-only, never rewrite an existing row in place. -->

### Active tracks

<!-- Example (delete once you actually open a track):
| Track   | Branched from | State         | Pointer                  |
|---------|---------------|---------------|---------------------------|
| login   | 010           | IMPLEMENTING  | `tracks/login/state.md`   |
| billing | 010           | SPECIFYING    | `tracks/billing/state.md` |
-->

| Track | Branched from | State | Pointer |
|-------|---------------|-------|---------|

---

## 1. Project vision

- **What it is:** Site público estático e multilíngue (pt-BR, en e Esperanto, este desde a etapa 006) que prova com projetos reais o que o currículo de Mário Henrique Braga Santos afirma, com 4 áreas: Início, Projetos (lista e estudo de caso), Sobre e Contato.
- **Who it is for:** Quem avalia candidatos a desenvolvedor júnior: recrutadores, líderes técnicos e clientes de freela, que decidem se vale chamar o candidato para entrevista.
- **Definition of done:** Em um celular, o visitante entende quem é o dono e o que ele faz em até 10 segundos e chega ao código ou a um estudo de caso em até 3 toques; pt-BR, en e eo têm o mesmo conteúdo e a mesma navegação; os 5 destaques têm estudo de caso completo com ao menos uma captura e uma decisão técnica explicada; Lighthouse ≥ 90 nas quatro categorias no celular; checklist de segurança da seção 10 do briefing sem pendências; adicionar um projeto novo exige só arquivos de conteúdo.
- **Delivery mode:** (x) MVP first, then evolve  ( ) straight to final product

---

## 2. Inviolable principles

> Rules that hold across every stage and that the executor may never violate.

- **Stack / language:** TypeScript estrito, Next.js (App Router) com exportação estática, Node 24, CSS Modules com variáveis CSS (D-001, D-004).
- **Architecture patterns:** site 100% estático, sem backend nem banco; conteúdo em `content/` (MDX/JSON), um arquivo por projeto e por idioma; adicionar um projeto não altera código (D-003, D-011).
- **Code and naming conventions:** todo texto visível vem de `messages/` ou `content/`, nunca fixo no código; os três idiomas têm as mesmas chaves (D-002); cores, tipografia e raios vêm dos tokens da direção C (D-007).
- **Data model — general rules:** o conteúdo é tipado e validado por teste; pt-BR, en e eo têm os mesmos projetos e os mesmos campos (D-003).
- **Authentication / authorization:** não se aplica; não há login nem área privada (D-011).
- **Error handling and logging:** não se aplica no servidor (site estático); a página 404 é amigável e não há log de acesso com dado pessoal (D-011).
- **Testing — minimum policy:** Vitest (unidade e validação de conteúdo), Playwright (navegação em todos os idiomas do site), Lighthouse no CI com ≥ 90 nas quatro categorias no celular, ESLint e markdownlint (D-010).
- **External constraints (budget, deadlines, compliance, locale):** hospedagem gratuita na Vercel (D-005); sem cookies de rastreio nem scripts ou fontes de terceiros por padrão; WCAG 2.2 AA nos dois temas; layout a partir de 360 px; repositório privado até a etapa abrir-repositorio (D-009); sem prazo nem orçamento definidos.

---

## 3. Locked structural decisions

> Decisions whose change would undo work across several stages. Must be settled
> before leaving DECIDING (or cited during bootstrap; rows imported from discovery
> read `proposed` in the last column until `sdd-decide` audits and locks them). Rows are **append-only**;
> display in ascending ID order. Changing one requires the anti-regression
> procedure (see `sdd-specify`) and an entry in `CHANGELOG.md` (refresh §6's
> dated-band index to keep pointing there).
> The `Record` column links the decision's ADR in `.sdd/decisions/` when it has one
> (`sddkit adr new --decision D-NNN` fills it); leave it empty for a decision that
> needs no record. Every ADR has a row here, never the other way round.

| ID    | Decision                     | Choice | Rationale | Locked on | Record |
|-------|------------------------------|--------|-----------|-----------|--------|
| D-001 | Framework do site | Next.js (App Router) com exportação estática e TypeScript estrito, Node 24 (.nvmrc) | Reaproveita a stack e a configuração de testes do Hub de Gestão de Projetos, sem curva de aprendizado; Lighthouse ≥ 90 é viável com export estático. | 2026-11-25 | [ADR-001](decisions/ADR-001-framework-do-site-next-js-app-router-com-exportacao-estatica.md) |
| D-002 | Internacionalização e rotas | next-intl com rotas /pt, /en e /eo (Esperanto); mensagens em messages/{pt-BR,en,eo}.json; pt-BR padrão, detecção inicial pelo navegador; mesmas chaves nos três (teste); a raiz `/` redireciona no cliente, sem middleware (detalhe no ADR-008, que substitui o ADR-006) | Navegação idêntica nos idiomas e rota preservada ao trocar; Esperanto por pedido do dono (Q-010). | 2026-11-25 (emenda 2026-12-04) | [ADR-008](decisions/ADR-008-internacionalizacao-e-rotas-next-intl-com-pt-en-e-eo-esperan.md) |
| D-003 | Modelo de conteúdo | Arquivos MDX/JSON em content/: um arquivo por projeto e por idioma (content/projects/<slug>/{pt-BR,en,eo}.mdx) e content/site/{pt-BR,en,eo}.json para Início, Sobre e Contato; adicionar um projeto não mexe em código | Atende o requisito de manutenção (novo projeto = novos arquivos de dados) e permite validar o conteúdo por teste, sem backend. | 2026-11-25 | [ADR-002](decisions/ADR-002-modelo-de-conteudo-arquivos-mdx-json-em-content-um-arquivo-p.md) |
| D-004 | Estilo (CSS) | CSS Modules, com variáveis CSS (custom properties) para os tokens de tema | Sem runtime e nativo no App Router com exportação estática, o que ajuda o Lighthouse ≥ 90; os temas claro e escuro ficam como troca de variáveis. | 2026-11-25 | [ADR-003](decisions/ADR-003-estilo-css-css-modules-com-variaveis-css-custom-properties-p.md) |
| D-005 | Hospedagem e deploy | Vercel, com deploy automático por push na branch principal, preview por branch e cabeçalhos de segurança (CSP, X-Content-Type-Options, Referrer-Policy) em vercel.json | Gratuito, com cabeçalhos HTTP configuráveis, preview por branch e repositório privado; mesmo provedor do Hub (alternativas no ADR-004). | 2026-11-25 | [ADR-004](decisions/ADR-004-hospedagem-e-deploy-vercel-com-deploy-automatico-por-push-na.md) |
| D-006 | Tema claro e escuro | Segue a preferência do sistema na primeira visita, com botão para alternar entre claro, escuro e sistema, e escolha lembrada; sem flash de tema errado no carregamento; contraste WCAG AA conferido nos dois temas; paleta, tipografia e layout vêm da direção C (decisão de direção visual) | Cumpre o RF-07 (respeitar o sistema) e dá controle ao visitante. | 2026-11-25 |  |
| D-007 | Direção visual do MVP (design system) | Direção C, faixa azul: faixa azul cheia no topo do Início com posicionamento e Ficha resumida ao lado; resto neutro, botões em pílula, cantos de 12 px; Space Grotesk e Inter autohospedadas. Paletas e valores completos no ADR-005 | Escolhida entre três direções prototipadas; mantém o azul do currículo, é sóbria para recrutadores; contraste AA nos dois temas. | 2026-11-25 | [ADR-005](decisions/ADR-005-direcao-visual-do-mvp-design-system-direcao-c-faixa-azul-fai.md) |
| D-008 | Contato | Somente mailto com e-mail ofuscado contra coleta automática, mais links para GitHub e LinkedIn; sem formulário de envio | Mantém o site 100% estático, sem backend nem script de terceiros, coerente com as regras de privacidade e segurança; resolve a questão do formulário de contato (Q-004 do BRIEFING.md; sem ID nesta tabela). | 2026-11-25 |  |
| D-009 | Visibilidade do repositório | Repositório privado até a etapa abrir-repositorio (emenda 2026-12-10); só é aberto depois da checklist de segurança, varrendo todo o histórico em busca de segredos (nota: público desde 2026-12-26, etapa 010) | Evita vazar capturas ou dados de clientes antes de a checklist estar cumprida; resolve a questão da visibilidade do repositório (Q-009 do BRIEFING.md; sem ID nesta tabela). | 2026-11-25 |  |
| D-010 | Ferramentas de teste e qualidade | Vitest (unidade e validação de conteúdo), Playwright (navegação em todos os idiomas do site), Lighthouse no CI, ESLint, TypeScript estrito e markdownlint | Mesmo conjunto do Hub; cobre os critérios de aceite mensuráveis (chaves iguais, navegação em todos os idiomas, Lighthouse ≥ 90). | 2026-11-25 |  |
| D-011 | Fronteira do escopo (MVP) | MVP sóbrio e estático: sem carrossel nem animação decorativa, sem login, backend, banco, blog, newsletter, formulário com envio, analytics invasivo nem código de projetos privados; sem cookies de rastreio nem scripts de terceiros por padrão. Depois da etapa publicacao, a etapa vitrine-dinamica torna o visual mais chamativo | Site barato de manter e honesto quanto a privacidade; a lista completa do que fica fora está em §2 e no `discovery.md`. | 2026-11-25 |  |
| D-012 | Modo conservador do site | Padrão: não conservador (frase sobre IA na página Sobre e sddkit em destaque). A variável de ambiente `SITE_CONSERVATIVE_MODE=true`, definida na Vercel e lida no build, omite a frase sobre IA e o destaque do sddkit; mudar exige redeploy (detalhe no ADR-007) | O dono quer poder ligar e desligar a versão conservadora sem mexer no código, mantendo o site estático; resolve a Q-006. | 2026-11-26 | [ADR-007](decisions/ADR-007-modo-conservador-do-site-por-variavel-de-ambiente-site-conse.md) |
| D-013 | Métrica de acesso | Vercel Web Analytics: sem cookies, servido pelo próprio domínio, só em build na Vercel e declarado no rodapé (spec 008, §4.5) | O dono quer ver as visitas (Q-008); compatível com a D-011. | 2026-12-08 |  |

---

## 4. Open questions

> What is still undecided. Mark whether it blocks the gate. Only **structural**
> questions block; local/business questions are recorded so they are not lost.
> Append-only; display in ascending ID order.
>
> **Numeração:** os IDs desta tabela são os canônicos. O `BRIEFING.md` (§ de questões abertas), o `discovery.md` e o `discovery.json` usam a numeração original do briefing, que difere desta. Correspondência (briefing → constitution): Q-001 → Q-002, Q-003 → Q-003, Q-005 → Q-004, Q-006 → Q-005, Q-007 → Q-006, Q-008 → Q-007. As questões Q-002 (framework), Q-004 (formulário de contato) e Q-009 (visibilidade do repositório) do briefing já estão resolvidas (ADR-001, D-008, D-009) e não têm ID aqui; a Q-001, a Q-008 e a Q-009 desta tabela nasceram depois (vitrine dinâmica, métrica de acesso, e-mail e LinkedIn); a Q-009 desta tabela **não** é a Q-009 do briefing (visibilidade do repositório, resolvida na D-009). Em qualquer outro arquivo, "Q-NNN" sem qualificação significa o ID desta tabela.

| ID    | Question                     | Blocks the gate? | Status |
|-------|------------------------------|------------------|--------|
| Q-001 | (bloqueia a etapa vitrine-dinamica) Pós-MVP: qual será o conjunto de recursos dinâmicos da vitrine (animações de entrada, interações, demonstrações vivas dos projetos)? Fica para a etapa vitrine-dinamica, depois do MVP, e precisa respeitar prefers-reduced-motion, Lighthouse ≥ 90 e WCAG AA. | no | open |
| Q-002 | (bloqueia a etapa publicacao) Domínio próprio (ex.: nome.dev) ou o subdomínio da Vercel? | no | resolved (2026-12-10: publica em mariohbs.vercel.app; domínio próprio depois, mariohbs.dev.br ou mariohbs.dev) |
| Q-003 | (bloqueia a etapa conteudo-destaques) Quais projetos de cliente têm autorização para aparecer (Antologias Biló? App 60+?) | no | resolved (2026-11-27: autorizados Antologias Biló, App 60+, IESM e Reserva Lugar. K Entre Nós fora dos projetos: só o cargo de CTO na linha do tempo, sem código, arquitetura, funcionalidade não lançada, dado comercial ou material não público, e com o texto mostrado antes à empresa. 5º destaque: sddkit) |
| Q-004 | (bloqueia a etapa conteudo-destaques) Entram os trabalhos de ML/dados (Article CO2, Moodle ML XAI, InterSCity)? Dependem do contexto (pós, laboratório, curso) e de haver artigo publicado. | no | resolved (2026-11-27: ficam fora por ora) |
| Q-005 | (bloqueia a etapa conteudo-destaques) Anos exatos de PIBIC, App 60+ (Centelha) e vínculo atual com a Smart Mobile Pro. | no | resolved (2026-11-27: PIBIC 2011–2014; Smart Mobile Pro: Android 06–10/2018 e CTO do K Entre Nós desde 01/2026; App 60+ 2023–2024) |
| Q-006 | (bloqueia a etapa paginas-base) Versão conservadora do site (sem destaque a IA e ao sddkit) ou isso fica só no currículo? | no | resolved (D-012) |
| Q-007 | (bloqueia a etapa conteudo-destaques) Haverá demonstrações ao vivo (APK, site no ar) para K Entre Nós, Fiado e Biló? | no | resolved (2026-11-27: demo do Biló em editorabilo.com.br; Fiado sem endereço, com capturas) |
| Q-008 | (bloqueia a etapa seo-a11y-desempenho) Métrica de acesso: nenhuma, ou uma solução sem cookies declarada na página? | no | resolved (2026-12-08: o dono quer ver as visitas; D-013) |
| Q-009 | (bloqueia a etapa publicacao) Qual e-mail público de contato e qual URL do LinkedIn o site deve exibir? | no | resolved (informados pelo dono em 2026-11-26; Emenda 1 da 003) |
| Q-010 | (bloqueia a etapa idioma-esperanto) O dono quer o Esperanto como 3º idioma do site (2026-12-04). Quem revisa a tradução, tudo vira eo ou só o essencial, e como o seletor nomeia o idioma? | no | resolved (2026-12-04: o dono revisa e eu faço o rascunho e as checagens; tudo vira eo, sem fallback; botão EO com nome "Esperanto"; a raiz detecta eo; ADR-008 supera o ADR-006; 2026-12-08: nome acessível passa a 'EO – Esperanto', ADR-008 Amendment 1) |

---

## 5. Stage index (CANONICAL)

> Keep every table row under 200 bytes. Stage paths are conventional:
> `stages/NNN-slug/spec.md` and `stages/NNN-slug/report.md`; never use absolute
> `file:///` links here. Track-incorporation narrative belongs in `CHANGELOG.md`.
>
> This is the source of truth for progress. `roadmap.md` is generated from here.
> A stage is `done` only if `stages/NNN-<slug>/report.md` exists on disk. Only
> a stage that is active, already worked, or urgently inserted carries a
> canonical `NNN` here — everything else still ahead in the queue lives in the
> **Provisional queue** below, unnumbered, until its turn to be specified
> arrives (normally at `sdd-close` step 9, or sooner if deliberately
> fast-tracked). Promoting a provisional stage means assigning it the next
> free `NNN` and moving its row up here — never a renumbering, since it never
> had a canonical ID before. This is the same promotion pattern parallel
> tracks already use to incorporate a track's stages (see `sdd-track`): both
> draw from the **same shared "next free NNN" pool**, consumed strictly in
> the order stages actually finish, never in the order they were planned. If
> several tracks and a provisional stage are all in flight at once, there is
> no way to know in advance whose stage closes first — so the Provisional
> queue's row order is planning intent for the sequential/solo stretch only,
> not a numbering guarantee.
>
> Prefer a suffix (`010-A`) over renumbering when a stage must still be
> inserted **among already-canonical stages** — that suffix means "inserted
> fix/extra stage without renumbering the queue". Reserve it for: (a) an
> urgent stage needed right at/after one already `in progress`; (b) a late
> adjustment needed right before a stage that already turned canonical, once
> new information surfaces after its promotion. Any other future insertion —
> advancing an independent stage, or adding one ahead of a stage that is
> still provisional — belongs in the Provisional queue instead, where
> reordering costs nothing. The suffix is unrelated to parallel tracks (see
> `sdd-track`), which live in their own `tracks/<slug>/stages/` subtree with
> independent local numbering until incorporated here. Maintained by
> `sdd-roadmap`, `sdd-close`, `sdd-track` and `sdd-reconcile`.
>
> **"Depends on"** is empty by default (today's purely sequential behavior).
> Fill it with one or more track slugs to sequence this stage **after** those
> tracks, for either reason: it **needs their result** (a classic join stage),
> or it is **stability-sensitive** — accepted by running the app (manual/
> on-device QA, a release build, e2e, benchmarking) and so cannot run while a
> listed track keeps the shared build/runtime unstable. Tracks isolate the
> `.sdd/` index, not the shared build/runtime/device, so a stability-sensitive
> stage is sequenced here rather than opened as a parallel track sibling.
> Declared by `sdd-roadmap` when the fork/join shape is planned, checked by
> `sdd-track` when incorporating a track's last stage, and enforced as a
> MUST-NOT-start rule by `sdd-specify`/`sdd-implement`.
>
> **Números do plano original (legado, não são IDs canônicos):** 002 modelo-de-conteudo, 003 paginas-base, 004 projetos, 005 conteudo-destaques, 006 curriculo-e-github, 007 seo-a11y-desempenho, 008 publicacao, 009 vitrine-dinamica. Aparecem no `BRIEFING.md`, em `discovery.*` e no corpo imutável de ADR-003, ADR-004 e ADR-006. O `NNN` canônico só nasce na promoção e pode não coincidir.

| Stage | Slug   | Status                       | Depends on | Weight |
|-------|--------|------------------------------|------------|--------|
| 001 | fundacao | done | — | |
| 002 | modelo-de-conteudo | done | — | |
| 003 | paginas-base | done | — | |
| 004 | projetos | done | — | |
| 005 | conteudo-destaques | done | — | |
| 006 | idioma-esperanto | done | — | |
| 007 | curriculo-e-github | done | — | |
| 008 | seo-a11y-desempenho | done | — | |
| 009 | publicacao | done | — | |
| 010-A | cv-no-repositorio | done | — | |
| 010 | abrir-repositorio | done | — | |
| 011 | recomendacoes-ia-curriculo | in progress | 010 | |

<!-- With Eval Driven Development, add a `Milestone` column and keep each milestone's
     stages contiguous. There are no Spec/Report columns: the paths are conventional.
     Optional `Weight` column (here and in the Provisional queue): empty or `full` is the
     default; `light: <one-sentence reason>` marks a trivial stage (a typo, a copy tweak, a
     config flip) that needs less ceremony. The reason is required; `sddkit doctor` flags a
     `light` without one. A promoted stage carries its Weight with it. -->

### Provisional queue (not yet numbered)

> Future stages the roadmap already knows about but has not reached yet.
> Listed by slug only, in intended order — freely reorderable, insertable and
> removable, since none of these rows carry a canonical ID yet. A row is a
> plain future stage, or a **track candidate** (`Notes: track candidate`) —
> work planned to become a parallel track later. A plain row leaves this
> table only by **promotion** into the canonical table above, with the next
> free `NNN`. A track-candidate row leaves this table when the track is
> actually opened via `sdd-track`, moving to `## Current state → ### Active
> tracks` instead — it never gets a canonical `NNN` directly; its own stages
> do, one at a time, as `sdd-track` incorporates each.

| Slug   | Status  | Depends on | Notes | Weight |
|--------|---------|------------|-------|--------|
| linkedin-perfil | pending | recomendacoes-ia-curriculo | Analisar e corrigir o perfil do LinkedIn; Origin: mudanca-do-cliente. See backlog.md#linkedin-perfil | |
| melhorias-pagina-principal | pending | recomendacoes-ia-curriculo | Foto na página principal, botão de detalhes e páginas dos 6 projetos sem detalhe; Origin: mudanca-do-cliente. See backlog.md#melhorias-pagina-principal | |
| hub-capturas-novas | pending | — | Capturas novas do Hub; Origin: mudanca-do-cliente. See backlog.md#hub-capturas-novas | |
| projeto-vaquinha-familiar | pending | — | Estudo de caso da Vaquinha Familiar; Origin: mudanca-do-cliente. See backlog.md#projeto-vaquinha-familiar | |
| pagina-publico-geral | pending | — | Página em linguagem simples e visual, de início sem link na principal; Origin: mudanca-do-cliente. See backlog.md#pagina-publico-geral | |
| projetos-em-espera | pending | — | Adiciona os projetos prontos e registra uma etapa para cada um dos demais; Origin: mudanca-do-cliente. See backlog.md#projetos-em-espera | |
| placar-limitacoes | pending | — | Corrige 4 limitações do app Placar (repo à parte); Origin: mudanca-do-cliente. See backlog.md#placar-limitacoes | |
| dominio-proprio | pending | — | Domínio próprio (Q-002); depois da 009 | |
| vitrine-dinamica | pending | — | Vitrine dinâmica (pós-MVP); Origin: mudanca-do-cliente | |
| licenca-do-repositorio | pending | — | Escolher a licença do repositório; Origin: mudanca-do-cliente. See backlog.md#licenca-do-repositorio | |
| apagar-portfolio-privado | pending | — | Decidir se apaga o repositório anterior (irreversível); Origin: mudanca-do-cliente. See backlog.md#apagar-portfolio-privado | |
| apagar-backup-010 | pending | — | Decidir se apaga a pasta privada da etapa 010; Origin: mudanca-do-cliente. See backlog.md#apagar-backup-010 | |
| github-actions-bloqueado | pending | — | Liberar o Actions ou manter o verify local como barreira; Origin: mudanca-do-cliente. See backlog.md#github-actions-bloqueado | |

---

## 6. Structural change history

> A dated-band INDEX pointing at `CHANGELOG.md`, which holds the long-form
> narrative. One row per band of changes (a stretch of structural edits over a
> few days/weeks), not one row per edit. Append a row only when a new band ends;
> the detailed entries already live in `CHANGELOG.md`. Never paste the narrative
> here — that lives in `CHANGELOG.md`, never in `Current state`.

| Entries            | Period       | Theme   | Link            |
|--------------------|--------------|---------|-----------------|
| 2026-11-25         | 2026-11-25   | Gate aberto: decisões D-001 a D-011 travadas após auditoria | `CHANGELOG.md`  |
| 2026-11-26         | 2026-11-26   | Fecho da 001 com divergências; referências Q/etapa reconciliadas; ações externas | `CHANGELOG.md`  |
| 2026-11-27         | 2026-11-27   | Q-003, Q-004, Q-005 e Q-007 resolvidas; composição dos destaques mudou | `CHANGELOG.md`  |
| 2026-12-04         | 2026-12-04   | Esperanto como 3º idioma: Q-010 resolvida; D-002, D-003 e D-010 ajustadas; ADR-008 supera o ADR-006 | `CHANGELOG.md`  |
| 2026-12-07         | 2026-12-07   | Currículo entra no modelo de conteúdo e no modo conservador (ADR-002 e ADR-007) | `CHANGELOG.md`  |
| 2026-12-08         | 2026-12-08   | Q-008 resolvida e D-013 (métrica de acesso) | `CHANGELOG.md`  |
| 2026-12-10         | 2026-12-10   | Publicação separada da abertura do repositório (D-009 emendada); Q-002 resolvida | `CHANGELOG.md`  |
| 2026-12-21 a 26    | 2026-12      | Currículo no repositório (010-A); repositório aberto com o histórico reescrito | `CHANGELOG.md`  |

---

## 7. Project decision conventions

> Where THIS project's specific conventions live, so the generic skills can
> reference them abstractly. Fill in as needed; write "not applicable" if unused.

- **Decision records:** internal
  <!-- internal = ADRs are files of `.sdd/decisions/` (`sddkit adr new`, `sddkit adr index`).
       external = they live elsewhere: write `external — <folder or document>`, e.g.
       `external — docs/decisoes/`. If the project keeps no ADRs, write "not applicable". -->
- **Migration / artifact versioning:** not applicable (sem banco de dados nem migrações).
- **Sequences:** none
  <!-- Numbers that parallel tracks share and `sddkit seq next` hands out, declared as
       `name` = `dir/NNNN_*.ext` — e.g. `migration` = `db/migrations/NNNN_*.sql`. -->
- **Validation environment:** `npm run verify` local em Node 24 (via fnm; o Node padrão da máquina é 25) é hoje a única barreira, porque o CI do GitHub está bloqueado na conta; alvo: CI (Vitest, Playwright, Lighthouse) e preview na Vercel; produção só na etapa publicacao.

---

## 8. External actions

> Ação externa é qualquer mudança de estado fora deste diretório: deploy, mudança de configuração ou de proteção na Vercel, criação ou remoção de projeto ou deployment, push, criação ou mudança de visibilidade de repositório, DNS, publicação de pacote, envio de e-mail ou mensagem. Registrada após o primeiro deploy da Vercel virar produção pública contra a §7 (ver `stages/001-fundacao/report.md` §7).

- O executor só faz uma ação externa com autorização explícita do dono, dada na hora e para aquela ação. Autorização anterior não se estende a outra ação.
- Antes de pedir a autorização, o executor escreve: (1) o comando ou passo exato; (2) o **efeito real conhecido**, inclusive os efeitos colaterais da plataforma (ex.: o primeiro deploy de um projeto Vercel é de produção e a Standard Protection não protege o domínio de produção); (3) o que fica público e para quem; (4) o plano de reversão, ou a declaração de que a ação é irreversível.
- Toda tarefa externa da spec traz esses quatro itens. Sem eles, a spec não pode ser travada.
- Até a etapa publicacao, todo projeto Vercel fica com Deployment Protection em "All Deployments"; voltar para "Standard Protection" é um passo da etapa publicacao.
- Ações irreversíveis (remover projeto, deployment ou repositório, tornar repositório público, mudar DNS) exigem confirmação separada.
- Depois de cada ação externa, o executor mede o efeito (ex.: `curl -sI`) e registra a evidência no `todo.md`.
