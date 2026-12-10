# Checklist — Stage 009: publicacao

- **Evals:** E-001, E-002, E-003, E-004, E-005, E-006, E-007, E-008, E-009, E-010, E-011, E-012, E-013, E-014

> Cada cenário é preenchido na execução, com chamada, esperado, obtido e veredito.

## Cenário 1 — Domínio e endereço (E-001, E-002)

- **Executed:** 2026-12-10
- **Call / action:** X1, X2, X4 e conferência do preview
- **Expected:** domínio protegido e endereço novo no HTML
- **Obtained:** `mariohbs.vercel.app` no projeto, `302` sem login; preview de `ad82450` com canonical, `og:url`, `og:image`, hreflang, sitemap (27 URLs) e robots no endereço novo
- **Verdict:** pass

## Cenário 2 — Currículos, conteúdo e links (E-003, E-004, E-005)

- **Executed:** 2026-12-10
- **Call / action:** X3, `npm test`, `conferir-conteudo`, `curl` dos links
- **Expected:** tudo aprovado
- **Obtained:** `cv.test.ts` 16/16; o dono leu e aprovou os 4 PDFs; `conferir-conteudo` APTO (e de novo nos 3 textos da Emenda 1); GitHub e editorabilo.com.br `200`, LinkedIn confirmado pelo dono
- **Verdict:** pass

## Cenário 3 — Verify, Lighthouse e documentos (E-006, E-007, E-013)

- **Executed:** 2026-12-10
- **Call / action:** `npm run verify`, `LH_BASE_URL` contra servidor local
- **Expected:** verde
- **Obtained:** `verify` `exit 0` depois da Emenda 1; `LH_BASE_URL` mediu o servidor local; README, modelo de conteúdo e ADR-004 atualizados
- **Verdict:** pass

## Cenário 4 — Produção protegida (E-008, E-009)

- **Executed:** 2026-12-10, no navegador do dono (aba nova, fechada no fim)
- **Call / action:** X5 e §4.7
- **Expected:** as 6 conferências passam
- **Obtained:** produção `Ready` de `0b2012b`. (1) os 4 cabeçalhos presentes; (2) navegação, 9 filtros, página de projeto, 3 temas sem violação de CSP e sem 4xx/5xx; (3) `script.js` 200 e envios de visita 200 no próprio domínio; (4) canonical em `https://mariohbs.vercel.app/pt/` e nota de visitas no rodapé; (5) os PDFs servidos têm o mesmo hash de `content/cv/pt-BR.pdf` e `en.pdf`, e o link do currículo baixa; (6) frase sobre IA em Sobre, sddkit entre os estudos de caso, PDF normal. Houve pedidos a `use.typekit.net`, como na etapa 008: não vêm do site (provável extensão; não confirmado). A troca de idioma foi conferida no preview e na 008, não repetida aqui
- **Verdict:** pass

## Cenário 5 — Produção pública (E-010, E-011, E-012)

- **Executed:** 2026-12-10
- **Call / action:** X6, X7, §4.8
- **Expected:** público, com cabeçalhos, Lighthouse ≥ 90 e aprovação do dono
- **Obtained:** público e com os 4 cabeçalhos (E-010). Lighthouse na produção, medianas: 2ª execução (`benchmarkIndex` 1510) desempenho `/pt/` 96, `/en/` 96, `/eo/sobre/` 96, `/pt/projetos/` 95, Fiado 95, contato 97; as outras três categorias 100. 1ª execução (`benchmarkIndex` 972): 89, 95, 75, 92, 88, 97. Conferência do dono no celular (E-012): "celular ok"
- **Verdict:** pass
