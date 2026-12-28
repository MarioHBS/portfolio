<!-- ROADMAP — stage slugs and statuses follow section 5 of constitution.md.
     sdd-roadmap, sdd-close and sdd-reconcile preserve unique prose and custom
     columns when synchronizing. Review a full diff before removing content.

     This file is YOURS: the sddkit CLI creates it once and never overwrites it. -->

# Roadmap — Portfólio

**Goal:** Site público estático em três idiomas (pt-BR, en e Esperanto) que prova com projetos reais o que o currículo de Mário Henrique Braga Santos afirma, para quem avalia candidatos a desenvolvedor júnior (recrutadores, líderes técnicos e clientes de freela).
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
| 005   | conteudo-destaques | done    | —          | 5 estudos de caso (Biló, App 60+, Fiado, Hub, sddkit), linha do tempo e stack por evidência |
| 006   | idioma-esperanto   | done    | —          | Esperanto como 3º idioma (`/eo/`): interface, páginas e os 5 estudos de caso, revisados pelo dono. Q-010 |
| 007   | curriculo-e-github | done    | —          | Currículo em PDF no Início (pt e en, com variante conservadora), tabela de 6 outros projetos e Python na stack |
| 008   | seo-a11y-desempenho | done    | —         | Metadados, sitemap, WCAG AA, Lighthouse ≥ 90, CSP. Herda E-020 e E-021 da 001. Q-008. See backlog.md#seo-a11y-desempenho |
| 009   | publicacao          | done    | —          | Site público em mariohbs.vercel.app, currículos com o endereço e Lighthouse na produção |
| 010-A | cv-no-repositorio  | done    | —          | Fontes públicas do currículo e `npm run cv:build` dentro do repositório; pasta pai `portfolio-e-curriculo`. See stages/010-A-cv-no-repositorio/spec.md |
| 010   | abrir-repositorio  | done    | —          | Histórico reescrito, repositório novo e abertura do repositório. D-009. See stages/010-abrir-repositorio/spec.md |
| 011   | recomendacoes-ia-curriculo | in progress | 010 | Avaliar as sugestões de IA para currículo e portfólio. See stages/011-recomendacoes-ia-curriculo/spec.md |

---

## Provisional stages (not yet numbered)

> Future stages not yet reached — no canonical `NNN` yet. See constitution §5.
> MVP: de modelo-de-conteudo até publicacao. vitrine-dinamica é pós-MVP.

| Slug                | Status  | Depends on | Notes |
|---------------------|---------|------------|-------|
| linkedin-perfil | pending | recomendacoes-ia-curriculo | Analisar e corrigir o perfil do LinkedIn. See backlog.md#linkedin-perfil |
| melhorias-pagina-principal | pending | recomendacoes-ia-curriculo | Foto na página principal, botão de detalhes e páginas dos 6 projetos sem detalhe. See backlog.md#melhorias-pagina-principal |
| hub-capturas-novas | pending | — | Capturas novas do Hub. See backlog.md#hub-capturas-novas |
| projeto-vaquinha-familiar | pending | — | Estudo de caso da Vaquinha Familiar. See backlog.md#projeto-vaquinha-familiar |
| pagina-publico-geral | pending | —          | Página em linguagem simples e visual, de início sem link na principal. See backlog.md#pagina-publico-geral |
| projetos-em-espera | pending | — | Adiciona os projetos prontos e registra uma etapa para cada um dos demais. See backlog.md#projetos-em-espera |
| placar-limitacoes   | pending | —          | Corrige 4 limitações do app Placar (repo à parte). Origin: mudanca-do-cliente. See backlog.md#placar-limitacoes |
| dominio-proprio     | pending | —          | Domínio próprio. Q-002. See backlog.md#dominio-proprio |
| vitrine-dinamica    | pending | —          | Pós-MVP: visual mais chamativo com alternativa estática. Q-001. See backlog.md#vitrine-dinamica |
| licenca-do-repositorio | pending | — | Escolher a licença do repositório. See backlog.md#licenca-do-repositorio |
| apagar-portfolio-privado | pending | — | Decidir se apaga o repositório anterior (irreversível). See backlog.md#apagar-portfolio-privado |
| apagar-backup-010 | pending | — | Decidir se apaga a pasta privada da etapa 010. See backlog.md#apagar-backup-010 |
| github-actions-bloqueado | pending | — | Liberar o Actions ou manter o verify local como barreira. See backlog.md#github-actions-bloqueado |

---

## Summary

| Done | In progress | Pending | Total |
|------|-------------|---------|-------|
| 11   | 1           | 13      | 25    |

**Last updated:** 2026-12-27 (regenerated from section 5).

## Legend

`pending` — not yet specified · `in progress` — spec/todo without report ·
`done` — `report.md` exists on disk · a stage in **Provisional stages** —
not yet numbered, order not final (see constitution §5)
