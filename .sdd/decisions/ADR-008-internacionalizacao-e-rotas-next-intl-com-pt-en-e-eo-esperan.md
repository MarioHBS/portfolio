---
id: ADR-008
status: implementada
date: 2026-12-04
stage: 006-idioma-esperanto
decision: D-002
supersedes: [ADR-006]
superseded_by: []
implemented_in: 006-idioma-esperanto
reconstructed: false
source:
---

# ADR-008 — Internacionalização e rotas: next-intl com /pt, /en e /eo (Esperanto) e redirecionamento da raiz no cliente

<!-- The body is immutable once the record is accepted: an adjustment becomes an
     "Amendment N" section at the end of this file; a changed decision becomes a new
     record (`sddkit adr new --supersedes ADR-008`), and this one only changes status. -->

## Context

O dono pediu o Esperanto como 3º idioma do site em 2026-12-04 (Q-010). Isso muda a lista de idiomas travada em D-002 e no ADR-006, e atinge D-003 (arquivos por idioma) e D-010 (testes dos dois idiomas).

## Decision

`next-intl` com rotas `/pt/`, `/en/` e `/eo/` (prefixo sempre presente; `pt` continua o padrão). O Esperanto (`eo`) é um idioma completo: interface, Início, Sobre, Contato e os estudos de caso, com as mesmas chaves e os mesmos campos dos outros dois. Mensagens em `messages/{pt-BR,en,eo}.json`; conteúdo em `content/projects/<slug>/{pt-BR,en,eo}.mdx` e `content/site/{pt-BR,en,eo}.json`. Tudo o mais do ADR-006 vale como estava: caminhos iguais nos três idiomas (`/eo/projetos/`, `/eo/sobre/`, `/eo/contato/`), `trailingSlash`, raiz `/` que redireciona no cliente sem middleware.

Escolhas do dono em 2026-12-04 (Q-010):

- **Revisão:** o dono revisa a tradução (ele estuda a língua); eu escrevo o rascunho e rodo checagens automáticas (paridade de chaves, campos e seções). A etapa só fecha com a aprovação registrada do dono.
- **Escopo:** tudo vira Esperanto, sem fallback para outro idioma.
- **Seletor:** botão `EO`, nome acessível "Esperanto" (endônimo, igual em qualquer idioma, como "Português" e "English"), `lang="eo"` no link e `<html lang="eo">`.
- **Detecção:** a raiz `/` reconhece `eo` entre os idiomas do navegador, com a mesma regra de hoje (escolha salva, depois navegador, depois pt).
- **Letras:** o texto usa as letras reais ĉ ĝ ĥ ĵ ŝ ŭ, nunca o sistema x (cx, gx…) nem h.

## Alternatives considered

- Esperanto só na interface, com os estudos de caso caindo para en: exige regra de fallback no modelo de conteúdo (ADR-002) e deixa o idioma incompleto
- Caminhos traduzidos (/eo/projektoj/): já recusados no ADR-006 por risco no export estático
- Não detectar eo na raiz: exigiria exceção em resolveInitialLocale

## Consequences

- Fica mais fácil: o código já deriva os idiomas de `routing.locales` (rotas, `generateStaticParams`, `checkContent`, `loadProject`, `loadSite`, `LanguageSwitcher`), então `eo` entra por configuração e arquivos de dados, sem rota nova.
- Fica mais difícil: cada texto novo passa a ter três versões e uma delas depende de revisão humana do dono; toda etapa futura que lista idiomas (PDFs do currículo, `hreflang`, `canonical`, sitemap, Open Graph) precisa incluir `eo` ou decidir por escrito o que fazer com ele; o 404 estático e a raiz passam a listar três idiomas.
- Rever se: a revisão do Esperanto se mostrar um custo contínuo alto (então reduzir o escopo com um novo registro que supere este) ou se o Esperanto virar obrigação de manutenção de todo texto novo sem alguém que o revise.
- Efeito sobre outras decisões: D-003 passa a listar `eo` nos arquivos por idioma; D-010 ("dois idiomas") lê-se "todos os idiomas do site".

## Amendment 1 — 2026-12-08 (etapa 008)

O nome acessível dos botões de idioma passa a começar pelo texto visível: "PT – Português", "EN – English" e "EO – Esperanto". Motivo: WCAG 2.5.3 (o nome precisa conter o rótulo visível). Escolha do dono em 2026-12-08. O texto visível, o `lang` do link e o resto da decisão não mudam.
