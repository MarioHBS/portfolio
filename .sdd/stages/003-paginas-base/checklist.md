# Checklist — Stage 003: paginas-base

- **Evals:** E-001, E-002, E-003, E-004, E-005, E-006, E-007, E-008, E-009, E-010, E-011, E-012, E-013, E-014, E-015, E-016, E-017, E-018, E-019, E-020, E-021, E-022

> Registre aqui cada interação com o sistema real. Executado em 2026-11-26, Node v24.22.3 (fnm), Windows 11.

---

## Scenario 1 — Unidade: modo conservador, e-mail, destaques e conteúdo (E-001 a E-006, E-016)

- **Executed:** 2026-11-26 / `npm test`, `npm run lint`, `npm run typecheck`, e de novo dentro do `npm run verify`
- **Call / action:** `npm test`; `grep -rn eslint-disable src`
- **Expected:** todos os testes passam, inclusive `messages-parity`, `css-tokens-only` e `tokens-contrast` com o CSS e as mensagens novos; só as 3 supressões de lint já existentes
- **Obtained:** `Test Files 12 passed (12)`, `Tests 168 passed (168)`. E-001: `content-mode` (9 valores de `SITE_CONSERVATIVE_MODE`, leitura de `process.env`, e `NEXT_PUBLIC_` ignorado). E-002: `content-load` (modo conservador omite `exemplo-ia`, `loadSite` sem `aiStatement` e sem o slug oculto nas evidências, `loadProject` e `listProjectSlugs` não filtram, `SITE_CONSERVATIVE_MODE` e `SITE_CONTENT_DIR` valem sem a opção). E-003: `content-schema` (`hideWhenConservative` não booleano e 3 formatos de e-mail inválidos) e `content-check` (`hideWhenConservative` diferente entre idiomas). E-004: `content-email`. E-005: `content-highlights`. E-006: `content-load` sobre `content/` real (6 `label` da Ficha em pt e en, `aiStatement`, e `checkContent` = `[]` com `linkedin` e `email`). E-016: `lint` 0 problemas com `react/jsx-no-literals`; `grep eslint-disable src` = 3 ocorrências (as de `no-sync-scripts`).
- **Verdict:** pass

## Scenario 2 — Builds de variante e testes de build (E-007 a E-009, E-017)

- **Executed:** 2026-11-26 / `npm run build && npm run build:variants && npm run test:build`
- **Call / action:** os três comandos; `ls` das três pastas; `grep` de `NEXT_PUBLIC` e de `use client`
- **Expected:** código 0; as três saídas existem; os testes de build passam; nenhum `NEXT_PUBLIC_`
- **Obtained:** `build:variants` gerou `out-fixture/` e `out-fixture-conservative/` (cada uma com `pt/`, `en/`, `sobre/`, `contato/` e as capturas copiadas de `tests/fixtures/content-valid/public/`); `out/` ficou com o conteúdo real, sem as capturas da fixture; o build de variante não reescreveu `tsconfig.json` nem `next-env.d.ts` (a única mudança no `tsconfig.json` é o `exclude` que a spec manda). `test:build`: 2 arquivos, 16 testes (`output.test.ts` com o caso de URL externa ajustado e `pages.test.ts`). Premissas "a medir": `spawnSync` do Next num `.mjs` no Windows e `distDir` com export funcionaram no repositório real. E-017: `"use client"` só nos 2 componentes novos (`NavLinks`, `EmailLink`) além dos 3 que já existiam da 001 (`LanguageSwitcher`, `ThemeToggle`, `(root)/page.tsx`); nenhum `NEXT_PUBLIC` em `src`, `next.config.ts`, `.env.example` nem nas saídas (a única menção é um comentário em `mode.ts`).
- **Verdict:** pass

## Scenario 3 — e2e (E-010 a E-015)

- **Executed:** 2026-11-26 / `npm run test:e2e`
- **Call / action:** `npm run test:e2e` (três servidores: 3200, 3201, 3202)
- **Expected:** todos passam, incluindo os da 001
- **Obtained:** `51 passed`. `pages.spec.ts` (E-010 a E-013): navegação e `aria-current`, troca de idioma em Sobre e Contato, Início real (h1, Ficha de 6 itens, GitHub e LinkedIn com `rel` e `target`, sem currículo nem destaques), Sobre real, Contato real com o e-mail do dono por JavaScript e só o aviso sem JavaScript, rodapé nas três páginas, 360 px sem rolagem em 4 páginas, 44 px nos links da navegação, link de pular. `variants/fixture.spec.ts` (E-014): 2 cartões em ordem com `alt`, `loading="lazy"`, `width` e `height` e título-link para `/pt/projetos/<slug>/`, hidratação do Contato sem `pageerror` nem `console.error`, `mailto:` com JavaScript e aviso sem, evidências (link no destaque, texto no não destaque). `variants/fixture-conservative.spec.ts` (E-015): 1 cartão e nada do projeto oculto nem da frase sobre IA em `/pt/`, `/en/`, `/pt/sobre/` e `/pt/contato/`.
- **Verdict:** pass

## Scenario 4 — Documentação, escopo e segurança (E-018, E-021)

- **Executed:** 2026-11-26 / manual
- **Call / action:** `npm run lint:md`; leitura de `docs/modelo-de-conteudo.md`, `README.md`, `.env.example`, `ci.yml`; `git diff --stat af82a4c` dos arquivos protegidos; `git ls-files '.env*'`; `grep -rIl` do endereço completo do dono em `content src messages docs tests out out-fixture out-fixture-conservative README.md .env.example`
- **Expected:** lint ok; docs completas; nada protegido mudou; só `.env.example` rastreado; o endereço completo em nenhum lugar
- **Obtained:** `lint:md` 0 problemas em 2 arquivos; `docs/modelo-de-conteudo.md` ganhou as seções "Modo conservador" e "Builds de variante", o campo `hideWhenConservative` e o formato do e-mail (exemplo `usuario@dominio`); `README.md` cita `SITE_CONSERVATIVE_MODE`, `.env.example` e `npm run build:variants`; `.env.example` bate com a spec (sem `SITE_CONTENT_DIR`); `ci.yml` roda `build:variants`; `not-found.tsx`, `(root)/*` e `[locale]/projetos/*` sem mudança; `package.json` só ganhou o script `build:variants` e o `verify` novo (nenhuma dependência); `git ls-files '.env*'` = `.env.example`; o endereço completo aparece em 0 arquivos (o e-mail só existe dividido em `content/site/*.json`; os testes o montam a partir dele). Nenhuma ação externa foi feita (sem Vercel, deploy nem push). Observação: o `npm run dev` criou um `AGENTS.md` não rastreado na raiz (gerado pelo Next); não foi commitado.
- **Verdict:** pass

## Scenario 5 — Teste local do modo e revisão visual (E-019, E-020)

- **Executed:** 2026-11-26 / manual
- **Call / action:** `npm run dev` com `SITE_CONSERVATIVE_MODE=false` em `.env.local`, `curl http://localhost:3000/pt/sobre/`; mudar para `true`, reiniciar o dev, `curl` de novo; devolver `false`. Capturas com o Playwright (Chromium) de `/pt/`, `/pt/sobre/` e `/pt/contato/` em 360 e 1280 px, claro e escuro, no conteúdo real e na fixture
- **Expected:** a frase sobre IA aparece com `false` e some com `true`; layout sem sobreposição nem texto cortado
- **Obtained:** com `false`, o HTML de `/pt/sobre/` contém "Uso assistentes de IA"; com `true` não contém, e o texto do método (`Trabalho com especificação`) continua; `.env.local` ficou de volta em `false`. Capturas lidas: faixa azul com a Ficha ao lado (1280 px) e abaixo do texto (360 px), botões em pílula, cabeçalho em linhas no celular, rodapé, cartões com capa, tags e título-link, Sobre com trajetória, método e stack por evidência, Contato com o e-mail e os dois perfis; nos dois temas, nada sobreposto nem cortado.
- **Verdict:** pass

## Scenario 6 — `npm run verify` completo (E-022)

- **Executed:** 2026-11-26 / `node -v` e `npm run verify`
- **Call / action:** `node -v`; `npm run verify` (lint, lint:md, typecheck, test, build, build:variants, test:build, test:e2e)
- **Expected:** v24.x; todas as etapas verdes numa só execução
- **Obtained:** `node -v` = v24.22.3; lint 0 problemas; lint:md 0 problemas; typecheck sem erro; 168 testes de unidade; 3 builds; 16 testes de build; 51 e2e; saiu com código 0 em cerca de 86 s. Depois de trocar os testes para montar o endereço do dono a partir de `content/site`, `lint`, `typecheck`, `test:build` e `pages.spec.ts` foram reexecutados e passaram.
- **Verdict:** pass
