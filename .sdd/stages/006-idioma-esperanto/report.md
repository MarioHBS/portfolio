# Report — Stage 006: idioma-esperanto

- **Started:** 2026-12-04 (especificação; spec travada em 2026-12-05) · **Closed:** 2026-12-07
- **Spec:** `spec.md` · **Final status:** done, com divergências (§7)
- **Locked-by-audit:** round 2 · 2026-12-05 · fixed 1/6 · dismissed 0. O que a auditoria deixou passar e só a implementação mostrou: (a) o Início e o Sobre carregam todos os projetos, então `/eo/` não abre antes dos 5 `eo.mdx` e a rodada A não tinha como ser vista no navegador; (b) a troca de idioma apagava o tema escolhido (defeito anterior a esta etapa, sem eval); (c) "Tipo" é a mesma palavra em português e em Esperanto, e o teste de cópia sem tradução o acusa.

---

## 1. What was delivered

O Esperanto como 3º idioma completo do site, em `/eo/`:

- **Interface** (`messages/eo.json`), **Início, Sobre e Contato** (`content/site/eo.json`) e os **5 estudos de caso** (`content/projects/<slug>/eo.mdx`), sem fallback para outro idioma.
- **Seletor** com `PT`, `EN` e `EO`; a raiz `/` reconhece navegador em `eo`; a raiz sem JavaScript e o 404 listam os três.
- **Testes novos:** cópia sem tradução, ortografia (sem sistema x, em NFC) e limites dos estudos de caso em `eo`; os testes de conteúdo, build e e2e passaram a cobrir os três idiomas.
- **Correção de defeito (emenda 1):** a escolha de tema continua valendo depois de trocar de idioma, e o aviso "Encountered a script tag" não aparece mais.
- **Aprovação do dono:** glossário, rodada A (interface e textos do site) e rodada B (estudos de caso), em 2026-12-07.

## 2. Ground-truth verification

| Claimed artifact | How it was verified | OK? |
| --- | --- | --- |
| `messages/eo.json`, `content/site/eo.json` e 5 `eo.mdx` | `git ls-files content messages` lista os 7 arquivos | yes |
| Páginas em `/eo/` | `out/eo/` tem Início, Projetos, os 5 estudos de caso, Sobre e Contato, com `<html lang="eo">` | yes |
| `npm run verify` verde | execução de 2026-12-07 sobre o conteúdo final, Node 24.22.3, de `P:\`, código 0: 340 testes de unidade em 21 arquivos, 57 de build e 136 e2e | yes |
| Palavras por estudo de caso em `eo` (250 a 600) | contagem pelo mesmo critério do teste: Biló 592, Fiado 507, App 60+ 463, sddkit 457, Hub 440 | yes |
| Letras do Esperanto nas fontes do site | medição no Chromium (`checklist.md`, Scenario 1) e e2e em `i18n.spec.ts` | yes |
| `conferir-conteudo` APTO | relatórios no `checklist.md`, Scenario 6 | yes |
| Nenhuma ação externa | `checklist.md`, Scenario 8 | yes |

## 3. Artifacts created/changed

- `messages/eo.json`, `content/site/eo.json`, `content/projects/{antologias-bilo,app-60-conexao-babacu,fiado,hub-gestao-projetos,sddkit}/eo.mdx`.
- `src/i18n/routing.ts` (`locales: ["pt","en","eo"]`, `HTML_LANG.eo`, `MESSAGES_FILE.eo`) e `src/i18n/languages.ts` (`LANGUAGE_NAMES.eo = "Esperanto"`).
- `src/app/(root)/page.tsx` e `src/app/not-found.tsx` com o 3º idioma.
- `src/components/ThemeScript/ThemeScript.tsx` (novo, usado pelos dois layouts e pelo 404) e `src/components/ThemeToggle/ThemeToggle.tsx`.
- `tests/unit/eo-{untranslated,orthography,projects}.test.ts` (novos); fixture `tests/fixtures/content-valid/` com `eo`.
- `docs/modelo-de-conteudo.md` (três idiomas e seção "Esperanto", com o glossário), `README.md` e `.claude/agents/conferir-conteudo.md`.

## 4. Acceptance criteria vs evidence

Evidência de cada `E-001` a `E-020` em `evals.md` e `checklist.md`. Todos atendidos.

## 5. Local decisions made during implementation

- `subsets` das fontes continua `["latin"]`: o `latin-ext` já vem autohospedado e é baixado quando a página usa ĉ ĝ ĥ ĵ ŝ ŭ.
- Termos: júnior = "juniora", remoto = "distance", honeypot = "mielkaptilo (honeypot)", servidor de logs = "servilo de protokoloj", commits = "commit-oj"; "Mobile" e "Web" ficam em inglês.
- Nomes: "Antologias Biló" fica como no original; o Hub é "Centro de Projektadministrado".
- No Hub, "pt-BR e en" está por extenso, porque "en" em Esperanto significa "em".

## 6. What this stage exposes to the future

- `routing.locales` tem três idiomas; código e testes novos devem iterar essa lista.
- `checkContent` exige `eo.mdx` e `eo.json`: projeto novo em `curriculo-e-github` precisa dos três arquivos, e o texto em Esperanto passa pela revisão do dono.
- `curriculo-e-github` decide com o dono se há PDF em Esperanto; `seo-a11y-desempenho` inclui `eo` em `hreflang`, `canonical`, Open Graph e sitemap (linhas já no `backlog.md`).

## 7. Divergences from the spec

- **Emenda 1** (tema apagado na troca de idioma): trabalho fora do escopo travado, registrado na spec, sem nova rodada de auditoria.
- **Rodada A vista em prévia temporária:** o conteúdo foi copiado para fora do repositório, com os textos em português no lugar dos `eo.mdx` que ainda não existiam. Nada disso entrou no repositório.
- **Conferente:** 3 chamadas em vez de uma por projeto (spec §4.4). Depois da última correção de texto, pedida pelo dono, ele não foi chamado outra vez: a frase usada é a que ele mesmo sugeriu.
- **Medição das fontes:** a cobertura de cada letra foi lida por `CSS.getPlatformFontsForNode`, não por `FontFace.load` nem `canvas` (spec §4.2).
- **Exceção no teste de cópia:** "Tipo" (duas chaves), que não é termo técnico nem placeholder (spec §4.5).
- **Nome do Hub traduzido**, contra a regra da spec §4.4 de não traduzir nome de projeto; mantido pelo dono na rodada B.

## 8. Known debt

- **Gramática do Esperanto não tem teste:** só a revisão do dono a cobre.
- **Biló a 8 palavras do teto de 600** em `eo`: texto novo ali pede corte em outro ponto.
- **WCAG 2.5.3 (Label in Name):** o texto visível `EO` não está contido no nome acessível "Esperanto" (o mesmo já vale para `PT`). Escolha do dono; a alternativa é "Esperanto (EO)".
- **Leitores de tela** podem não ter voz em Esperanto; o `lang="eo"` fica.
- **Fonte `latin-ext` sem `preload`:** pode haver troca de fonte visível na primeira visita a `/eo/`; medir com o Lighthouse em `seo-a11y-desempenho`.
