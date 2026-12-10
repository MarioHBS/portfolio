# Report — Stage 008: seo-a11y-desempenho

- **Started:** 2026-12-08 · **Closed:** 2026-12-10
- **Spec:** `spec.md` · **Final status:** done, com divergências (§7)
- **Locked-by-audit:** round 3 · 2026-12-09 · fixed 2/7 · dismissed 0. A auditoria pagou: barrou um teste de terceiros que reprovaria o próprio canonical, um `vercel link` que alteraria o `.env.local` do dono e a raiz sem metadados. O que só a execução mostrou: (a) o desempenho fica perto do limite na máquina local; (b) o rótulo da opção de variáveis de sistema no painel mudou.

---

## 1. What was delivered

- **Metadados** por página nos três idiomas (descrição, canonical, hreflang, Open Graph), `sitemap.xml`, `robots.txt`, ícone e imagem de compartilhamento.
- **Acessibilidade:** nome acessível dos botões de idioma inclui o texto visível; axe, teclado, 360 px e movimento reduzido testados.
- **Contagem de visitas** sem cookies (Vercel Web Analytics), só em build na Vercel, declarada no rodapé.
- **Cabeçalhos de segurança** em `vercel.json` (CSP, nosniff, Referrer-Policy, Permissions-Policy).
- **Lighthouse** como último passo do `verify` e do CI (mediana ≥ 90 em 6 URLs).
- **Vercel ligada ao GitHub**, Node 24.x, preview protegido gerado por push.
- **Aprovação do dono:** textos, `og.png` e ícone (2026-12-09); preview no celular, currículo e visitas no painel (2026-12-10).

## 2. Ground-truth verification

| Claimed artifact | How it was verified | OK? |
| --- | --- | --- |
| 19 arquivos novos de código e teste, e a skill `acao-externa` | `git ls-files`: 20 de 20 | yes |
| `npm run verify` verde | 2026-12-09, Node 24, de `P:\`: 379 de unidade, 84 de build, 272 e2e, Lighthouse aprovado; depois dele, nada mudou fora de `.sdd/` (`git diff 8df5239 HEAD`) | yes |
| Branch no GitHub e preview `Ready` | `git ls-remote` em `1c43587`; `vercel ls` e `vercel inspect`; log com `npm ci` | yes |
| Projeto ligado ao GitHub, Node 24.x, proteção total | API do projeto, só leitura: `MarioHBS/portfolio`, `productionBranch main`, `ssoProtection all` | yes |
| Preview e produção protegidos | `curl` sem sessão: 302 | yes |
| Cabeçalhos, canonical, nota e envio da visita no preview | navegador do dono (checklist, cenário 4) | yes |
| Preview no celular, currículo e painel de visitas | confirmação do dono ("ok", 2026-12-10); não medido pelo executor | dono |
| CI | `gh run list` vazio após o push | não (E-016 `[!]`) |

## 3. Artifacts created/changed

- `src/content/site-url.ts` (`resolveSiteUrl`), `analytics.ts` (`isAnalyticsEnabled`), `routes.ts` (`listPaths`, `localePath`, `languageAlternates`), `src/i18n/metadata.ts` (`pageMetadata`).
- `src/app/{sitemap.ts,robots.ts,icon.svg}`, `scripts/gerar-og.mjs`, `public/og.png`.
- `vercel.json` (`installCommand: npm ci` e cabeçalhos), `lighthouserc.cjs`.
- Layouts, `generateMetadata` das páginas, `not-found.tsx`, `LanguageSwitcher`, `Footer`, `ProjectCard` (prop `eager`), `messages/*.json`.
- `scripts/build-variant.mjs`: variáveis fixas em toda variante.
- Testes: `tests/unit/{site-url,analytics}`, `tests/build/{seo.test,helpers}`, `tests/e2e/{a11y,csp,analytics}.spec.ts`.
- Dependências: `@vercel/analytics` ^2.0.1; de desenvolvimento, `@axe-core/playwright` e `@lhci/cli`.
- `.claude/skills/acao-externa/SKILL.md`, `README.md`, `.env.example`, ADR-008 (Amendment 1).

## 4. Acceptance criteria vs evidence

`evals.md` e `checklist.md`: E-001 a E-015 e E-017 atendidos; E-016 `[!]` (§7).

## 5. Local decisions made during implementation

- A capa do primeiro cartão em Projetos carrega de imediato (`eager`, `fetchPriority="high"`), para o desempenho. Capas menores foram testadas numa cópia, sem ganho.
- Os laços longos dos testes de CSP e analytics usam limite de 180 s.
- A raiz `/` tem canonical próprio.
- `.markdownlint.json`, arquivo solto que já existia, ficou fora do Git; o `lint:md` passa sem ele.

## 6. What this stage exposes to the future

- `SITE_URL` define o endereço em canonical, sitemap e Open Graph; sem ela, na Vercel vale o domínio de produção do projeto (`portfolio-steel-omega-94.vercel.app`).
- Página nova: usar `pageMetadata` e entrar em `listPaths`.
- Todo push gera deploy: `main` é produção; as outras branches, preview. A proteção está em "All Deployments".
- Visitas: painel → Analytics; as de preview aparecem com o filtro **Preview**.

## 7. Divergences from the spec

- **E-016 não atendido:** o GitHub Actions segue bloqueado na conta. O `verify` local é a única barreira. Vai para `publicacao`.
- **X0 não foi necessária:** a opção já estava marcada; no painel o rótulo é "Enable access to System Environment Variables".
- **X4:** o push não foi executado pelo executor depois do pedido de autorização; o dono informou o preview já gerado.
- **§4.10:** feita pelo executor no navegador do dono (Brave), com a extensão do Chrome.
- **`git status` limpo antes de X4:** havia um arquivo solto não rastreado, que o push não envia.
- **Medições previstas:** ligar o Git não disparou deploy; o plano Hobby aceitou os commits com `Co-Authored-By`; o `.env.local` só tem `SITE_CONSERVATIVE_MODE`; o ícone está nas três árvores; `lhci` no `ubuntu-latest` **não medido** (CI bloqueado).
- **Teste intermitente da 007** ("clicar em Projetos"): não se repetiu.

## 8. Known debt

- **Desempenho com pouca folga:** `/pt/projetos/` teve mediana 91 na execução aprovada e 88 e 89 em outras; a nota cai com a máquina carregada. Medir na produção, em `publicacao`.
- **`og.png`:** o sobrenome fica sozinho na segunda linha; o dono aceitou "por enquanto".
- **404 de `__PAGE__.txt`** em build local no Windows (defeito do Next); no preview respondem 200.
- **Boas práticas 96** no Lighthouse local, em todas as URLs.
