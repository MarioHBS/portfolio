<!-- ROADMAP — stage slugs and statuses follow section 5 of constitution.md.
     sdd-roadmap, sdd-close and sdd-reconcile preserve unique prose and custom
     columns when synchronizing. Review a full diff before removing content.

     This file is YOURS: the sddkit CLI creates it once and never overwrites it. -->

# Roadmap — Portfólio

**Goal:** Site público estático e bilíngue (pt-BR e en) que prova com projetos reais o que o currículo de Mário Henrique Braga Santos afirma, para quem avalia candidatos a desenvolvedor júnior (recrutadores, líderes técnicos e clientes de freela).
**Delivery mode:** (x) MVP first  ( ) straight to final product

> Source of truth: `constitution.md` section 5. A stage is done only if
> `stages/NNN-<slug>/report.md` exists on disk.

---

## Stages

| Stage | Slug               | Status  | Depends on | Delivers |
|-------|--------------------|---------|------------|----------|
| 001   | fundacao           | done    | —          | Next.js estático com TypeScript estrito, i18n pt/en, tema claro/escuro, `npm run verify` e workflow de CI (sem execução: conta do GitHub) |
| 002   | modelo-de-conteudo | done    | —          | Esquema dos arquivos de `content/` (projetos e site), carregamento tipado por idioma e `checkContent` (mesmos projetos e campos nos dois idiomas) |
| 003   | paginas-base       | done    | —          | Início (faixa azul, Ficha, destaques), Sobre, Contato com e-mail ofuscado, navegação, rodapé e o modo conservador (`SITE_CONSERVATIVE_MODE`, D-012); builds de variante para provar os dois modos |
| 004   | projetos           | done    | —          | Lista com filtros e estudo de caso; cria `/[locale]/projetos/<slug>/` e usa `loadProjects` (modo conservador) |
| 005   | conteudo-destaques | pending | —          | 5 estudos de caso (Biló, App 60+, Fiado, Hub, sddkit), linha do tempo e stack por evidência |

---

## Provisional stages (not yet numbered)

> Future stages not yet reached — no canonical `NNN` yet. See constitution §5.
> MVP: de modelo-de-conteudo até publicacao. vitrine-dinamica é pós-MVP.

| Slug                | Status  | Depends on | Notes |
|---------------------|---------|------------|-------|
| idioma-esperanto    | pending | —          | Esperanto como 3º idioma (`/eo/`), depois da 005 e antes de curriculo-e-github e seo-a11y-desempenho. Q-010. See backlog.md#idioma-esperanto |
| curriculo-e-github  | pending | —          | PDFs, projetos públicos e secundários. See backlog.md#curriculo-e-github |
| seo-a11y-desempenho | pending | —          | Metadados, sitemap, WCAG AA, Lighthouse ≥ 90, CSP. Herda E-020 e E-021 da 001. Q-008. See backlog.md#seo-a11y-desempenho |
| publicacao          | pending | —          | Checklist de segurança, domínio, produção. Q-002. See backlog.md#publicacao |
| vitrine-dinamica    | pending | —          | Pós-MVP: visual mais chamativo com alternativa estática. Q-001. See backlog.md#vitrine-dinamica |

---

## Summary

| Done | In progress | Pending | Total |
|------|-------------|---------|-------|
| 4    | 1           | 5       | 10    |

**Last updated:** 2026-12-04 (regenerated from section 5).

## Legend

`pending` — not yet specified · `in progress` — spec/todo without report ·
`done` — `report.md` exists on disk · a stage in **Provisional stages** —
not yet numbered, order not final (see constitution §5)
