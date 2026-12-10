# Evals — Stage 008: seo-a11y-desempenho

## Acceptance evaluations

- [x] E-001 — `resolveSiteUrl` cumpre as 4 regras da §4.1, inclusive os erros e a variável vazia — type: test — phase: build — evidence: Vitest
- [x] E-002 — toda rota do sitemap tem, no HTML de `out-fixture`, um único canonical para si mesma, os 4 hreflang, `description` não vazia e `og:title`, `og:description`, `og:url`, `og:locale` e `og:image`, absolutos com `https://exemplo.test`; `og.png` existe, tem 1200 × 630 e até 150 KB — type: test — phase: build — evidence: `npm run test:build`
- [x] E-003 — a raiz tem `<title>`, `description`, canonical `/`, hreflang, Open Graph (com `og:image`) e `twitter:card`; o 404 tem `<title>`; o HTML de todas as páginas, inclusive raiz e 404, tem `<link rel="icon">` — type: test — phase: build — evidence: `test:build`
- [x] E-004 — `sitemap.xml` lista exatamente os caminhos × 3 idiomas, sem `/`, `/cv/`, 404 nem `_vazio`; nas saídas conservadoras não aparece o projeto oculto; `robots.txt` aponta o sitemap — type: test — phase: build — evidence: `test:build`
- [x] E-005 — axe sem violações nas rotas, temas e larguras da §4.4 — type: test — phase: build — evidence: `a11y.spec.ts`
- [x] E-006 — sem rolagem horizontal a 360 px, teclado com foco visível (rádios por setas) e movimento reduzido respeitado (§4.4) — type: test — phase: build — evidence: e2e
- [x] E-007 — com os cabeçalhos de `vercel.json`, zero violações de CSP nos cenários da §4.6, com e sem analytics — type: test — phase: build — evidence: `csp.spec.ts`
- [x] E-008 — em `out-fixture` o script de analytics é pedido ao próprio domínio e a nota aparece nos 3 idiomas; em `out` e `out-fixture-conservative` não há pedido; em `out`, `out-conservative` e `out-fixture-conservative` não há a nota no HTML fora de `<script>`; nenhuma página pede recurso a outro host; nenhum cookie é gravado; o teste de terceiros segue reprovando outros hosts — type: test — phase: build — evidence: Vitest, `test:build` e e2e
- [x] E-009 — `npm run test:lighthouse` passa: mediana ≥ 90 nas quatro categorias nas 6 URLs — type: test — phase: build — evidence: saída do comando, com as notas anotadas no checklist
- [x] E-010 — `npm run verify` verde em Node 24, de `P:\` — type: test — phase: close — evidence: saída
- [x] E-011 — o dono aprovou os 5 textos novos nos 3 idiomas, `og.png` e o ícone; `conferir-conteudo` deu APTO — type: inspection — phase: build — evidence: resposta do dono e saída do agente
- [x] E-012 — projeto ligado ao GitHub, Node 24.x, preview da branch `Ready` gerado pelo push, com `npm ci` no log do build; sem sessão, produção e preview não dão 200 — type: inspection — phase: close — evidence: Settings → Git, `vercel project inspect`, `vercel ls`, log do build, `curl`
- [x] E-013 — no preview, as 4 conferências da §4.10 passam (CSP, analytics, canonical e nota, cabeçalhos) — type: inspection — phase: close — evidence: saída do console e da rede anotada no checklist
- [ ] E-014 — com o analytics ligado, o dono visita o preview e vê a visita no painel — type: inspection — phase: close — evidence: confirmação do dono
- [ ] E-015 — o dono confere `/pt/`, `/en/` e `/eo/` no preview, pelo celular, e baixa e abre o currículo — type: inspection — phase: close — evidence: confirmação do dono
- [!] E-016 — CI verde na branch da etapa; se a conta seguir bloqueada, marcar `[!]` com a evidência — type: inspection — phase: close — evidence: `gh run list` vazio em 2026-12-10, após o push, com `ci.yml` disparando em todo push: GitHub Actions bloqueado na conta; o `verify` local é a barreira
- [x] E-017 — `README.md` documenta `SITE_URL`, `SITE_ANALYTICS` (só teste), `test:lighthouse` e onde ver as visitas — type: inspection — phase: build — evidence: leitura do arquivo
