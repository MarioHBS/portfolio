# Report — Stage 009: publicacao

- **Started:** 2026-12-10 · **Closed:** 2026-12-10
- **Spec:** `spec.md` · **Final status:** done, com divergências (§7)
- **Locked-by-audit:** round 2 · 2026-12-10 · fixed 1/4 · dismissed 0. A Emenda 1, posterior, não passou por nova rodada. A auditoria não previu que um domínio já existente poderia sair do projeto ao se acrescentar o novo (§7).

---

## 1. What was delivered

- **O site está público** em <https://mariohbs.vercel.app>, com os três idiomas e os currículos em PDF.
- `main` atualizada da etapa 001 para o trabalho completo, com deploy de produção por push.
- Currículos (4 PDFs) com o endereço do site no idioma de cada um.
- Endereço antigo (`portfolio-steel-omega-94.vercel.app`) redirecionando com 308.
- `lighthouserc.cjs` mede um endereço publicado (`LH_BASE_URL`).
- README com a publicação e como tirar o site do ar.
- Página da Biló sem a menção a um trecho do texto (Emenda 1).

## 2. Ground-truth verification

| Claimed artifact | How it was verified | OK? |
| --- | --- | --- |
| Site público | 2026-12-10, `curl` sem sessão: `/`, `/pt/`, `/en/`, `/eo/`, sitemap, robots e os 2 PDFs `200`; 4 cabeçalhos; sem `X-Robots-Tag` | yes |
| Previews e deploys antigos protegidos | `curl` sem sessão: `302` | yes |
| Domínio antigo redireciona | `308` para `https://mariohbs.vercel.app/pt/` | yes |
| `main` no SHA mesclado e produção desse commit | `git ls-remote` → `0b2012b`; `vercel inspect` → `dpl_FFnJQasfr3UxDDGS6pyABUosQVPC`, `Ready`; log com `npm ci` | yes |
| Uma só variável, `SITE_URL`, em Preview e Production | `vercel env ls` | yes |
| 4 PDFs com o link e 2 páginas | `cv.test.ts`; hash dos PDFs servidos igual ao de `content/cv/` (conferido em `pt-BR.pdf` e `en.pdf`) | yes |
| `npm run verify` verde | Node 24, de `P:\`, depois da Emenda 1: 383 de unidade, 84 de build, 272 e2e, Lighthouse aprovado; depois dele, nada mudou fora de `.sdd/` | yes |
| Lighthouse na produção | 2ª execução, `exit 0`: desempenho 95 a 97, as outras três categorias 100, nas 6 URLs | yes |
| Conferência no celular e painel de visitas | confirmação do dono ("celular ok", 2026-12-10); não medido pelo executor | dono |

## 3. Artifacts created/changed

- `content/cv/{pt-BR,en}[.conservador].pdf`; fora do repositório, `Curriculo_site_PT.md`, `Resume_site_EN.md` e `dist/`.
- `tests/unit/cv.test.ts`: constante `SITE_LINKS`; link do idioma e `totalPages === 2`.
- `lighthouserc.cjs`: `LH_BASE_URL`, saída em `.lighthouseci/producao`.
- `content/projects/antologias-bilo/{pt-BR,en,eo}.mdx` (Emenda 1).
- `README.md` (seção "Publicação"), `docs/modelo-de-conteudo.md`, `ADR-004` (Amendment 2).
- Na Vercel: domínio `mariohbs.vercel.app` (Production), `portfolio-steel-omega-94.vercel.app` (redirect 308), `SITE_URL`, Deployment Protection em "Standard Protection".

## 4. Acceptance criteria vs evidence

- [x] E-001 a E-014 — *evidence:* anotada em cada item de `evals.md` e nos 5 cenários de `checklist.md`.

## 5. Local decisions made during implementation

- O dono manteve, na página da Biló, o item sobre a verificação em duas etapas opcional para a equipe.
- O dono não pediu mudança em `og.png` (sobrenome sozinho na 2ª linha).
- O domínio antigo foi acrescentado de novo, já como redirecionamento, em vez de editado.

## 6. What this stage exposes to the future

- **Push na `main` publica no site público na hora.** Não há mais proteção de produção.
- Para tirar o site do ar: Deployment Protection em "All Deployments" (README).
- Medir a produção: `LH_BASE_URL=https://mariohbs.vercel.app npm run test:lighthouse`.
- `mariohbs.vercel.app` está nos PDFs já baixados: o endereço precisa continuar existindo depois de um domínio próprio.
- O próximo `git push` da `develop` ou da branch da etapa envia commits que só existem localmente.

## 7. Divergences from the spec

- **Emenda 1:** texto da página da Biló mudado, fora do "só a linha do endereço" do §3 (decisão do dono).
- **Domínio antigo fora do projeto entre X1 e X6** (`404 DEPLOYMENT_NOT_FOUND`). Causa provável, não confirmada: editado em vez de acrescentado na X1. Ele nunca tinha sido público. A X6 virou "Add Domain" com redirecionamento. Classe: observable reality.
- **ADR-004:** a emenda saiu como Amendment 2; a Amendment 1 já existia. Classe: observable reality.
- **X4:** o push e o preview foram informados pelo dono; o executor só mediu o resultado.
- **§4.7:** a troca de idioma não foi repetida na produção protegida (conferida no preview e na etapa 008).
- **Lighthouse na produção:** a 1ª execução reprovou no desempenho (`/pt/` 89, `/eo/sobre/` 75, Fiado 88), com a máquina lenta; a repetição prevista no §6 passou.
- `node_modules` não existia no início da tarefa 3; reinstalado com `npm ci --offline`.

## 8. Known debt

- Repositório privado; varredura do histórico e limpeza de menções internas: `abrir-repositorio`.
- GitHub Actions bloqueado na conta; o `verify` local é a única barreira antes de um push na `main`, que agora publica.
- Domínio próprio e cadastro em buscadores: `dominio-proprio` e backlog.
- A página do Hub e os currículos dizem que a verificação em duas etapas do administrador é o próximo passo; o dono foi avisado antes de publicar e não pediu mudança.
- Capturas do sddkit acessíveis por URL no modo conservador (limitação já registrada).
- As medições desta etapa (Lighthouse e conferências) contam como visitas no painel.
