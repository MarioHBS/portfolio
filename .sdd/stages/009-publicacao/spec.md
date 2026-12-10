# Spec — Stage 009: publicacao

- **Status:** locked
- **Locked-by-audit:** round 2 · 2026-12-10 · fixed 1/4 · dismissed 0
- **Created:** 2026-12-10
- **Amendment 1:** 2026-12-10 · Origin: mudanca-do-cliente · o dono tirou da página da Biló a menção a um trecho do texto; ver "Emenda 1" no fim. Critérios afetados: E-004, E-007 e E-014 (novo)
- **Origin:** escopo-original
- **Depends on:** 008 · **Enables:** abrir-repositorio, dominio-proprio, vitrine-dinamica
- **Touches:**
  - paths: `content/cv/**`, `tests/unit/cv.test.ts`, `lighthouserc.cjs`, `README.md`, `docs/modelo-de-conteudo.md`, `.sdd/decisions/ADR-004-hospedagem-e-deploy-vercel-com-deploy-automatico-por-push-na.md`
  - fora do repositório: `Curriculo_site_PT.md`, `Resume_site_EN.md` e `dist/` em `P:\Projects\PERSONAL\gerenciamento_curriculo\` (X3)
  - sequences: nenhuma
  - runtime: `dev-server`
  - stability-sensitive: yes
- **Supersedes (partially):** D-009 — a abertura do repositório sai desta etapa e vai para `abrir-repositorio`. O repositório continua privado.

---

## 1. Embedded context

### Decisões travadas que valem aqui

- **D-005:** Vercel, deploy automático por push na `main` (produção), preview por branch, cabeçalhos em `vercel.json`.
- **D-008:** contato só por `mailto` ofuscado, GitHub e LinkedIn; telefone e endereço fora do site.
- **D-009:** repositório privado; só abre depois da checklist de segurança no histórico.
- **D-010:** Lighthouse ≥ 90 nas quatro categorias, celular.
- **D-012:** o site publicado é o **modo normal**; `SITE_CONSERVATIVE_MODE` não está definida na Vercel (o print do dono de 2026-12-09 mostrava o projeto sem nenhuma variável; todo da 008, tarefa 11). Conferir de novo os nomes antes de X5.
- **D-013:** Vercel Web Analytics, só em build na Vercel, declarado no rodapé.
- **Q-002 (2026-12-10):** publica em `mariohbs.vercel.app`. Domínio próprio depois (`mariohbs.dev.br` ou `mariohbs.dev`).
- **§8 da constitution:** cada ação externa tem os quatro itens, autorização na hora e medição registrada. Até esta etapa, a proteção é "All Deployments"; voltar para "Standard Protection" é passo dela.

### O que já existe

- Etapa 008: `resolveSiteUrl` em `src/content/site-url.ts` (`SITE_URL` vence; senão `VERCEL_PROJECT_PRODUCTION_URL`), `vercel.json` com os 4 cabeçalhos, `lighthouserc.cjs` (6 caminhos, mediana de 3, sobre `out/`), `<Analytics />` e nota no rodapé.
- Etapa 007: 4 PDFs em `content/cv/{pt-BR,en}[.conservador].pdf`, 2 páginas cada, de 89 a 103 KB; `src/content/cv.ts`; `tests/unit/cv.test.ts` lê texto, título e links de cada PDF. Os textos de origem são `Curriculo_site_PT.md` e `Resume_site_EN.md` em `P:\Projects\PERSONAL\gerenciamento_curriculo\`, gerados lá por `scripts/build.ps1`.
- Vercel (projeto `mariohbs-projects/portfolio`, medido em 2026-12-10): ligado a `MarioHBS/portfolio`, `productionBranch main`, Node 24.x, proteção em "All Deployments", Web Analytics ligado. Domínios de produção: `portfolio-steel-omega-94.vercel.app` e `portfolio-mariohbs-projects.vercel.app`. A produção atual ainda é o deploy da etapa 001.
- Git (2026-12-10): `origin/main` em `aa20933` (etapa 001), 69 commits atrás da `develop`; a `main` local está em `358731e`, ancestral da `develop`.
- `https://mariohbs.vercel.app/` respondeu 404 `DEPLOYMENT_NOT_FOUND` em 2026-12-10 (provavelmente livre).

### Já cumprido, sem tarefa aqui

- **K Entre Nós:** o dono declarou em 2026-12-03 e 2026-12-04 que a empresa viu o texto do cargo, em pt e en (checklist da 005). Mudar esse texto exige nova declaração.
- **Clientes autorizados (Q-003):** Antologias Biló, App 60+, IESM e Reserva Lugar.
- **Links externos:** `rel="noopener noreferrer"` já é testado no build e no e2e.

---

## 2. Stage goal

Deixar o site público em `https://mariohbs.vercel.app`, com o conteúdo conferido, os currículos trazendo esse endereço e o Lighthouse medido na produção.

---

## 3. Scope

**Included:**

- Domínio `mariohbs.vercel.app` e `SITE_URL` na Vercel.
- Endereço do site nos 4 PDFs, com teste.
- `lighthouserc.cjs` capaz de medir um endereço publicado.
- Conferência de conteúdo, dados pessoais e links antes de publicar.
- `main` atualizada, deploy de produção, proteção em "Standard Protection".
- Conferência da produção, antes e depois de ficar pública.
- `README.md`, `docs/modelo-de-conteudo.md` e Amendment no ADR-004.

**Frozen-scope gate:** depois de `locked`, nada entra sem emenda com `Origin` própria.

**Explicitly out of scope:**

- Abrir o repositório, varrer o histórico com `gitleaks` e limpar menções internas (`abrir-repositorio`).
- Desbloquear o GitHub Actions (`abrir-repositorio`); o `verify` local é a barreira.
- Comprar ou configurar domínio próprio (`dominio-proprio`).
- Cadastro em buscadores (Search Console) e JSON-LD (linhas no backlog).
- Mudar texto do site ou do currículo além da linha do endereço.
- Refazer `og.png`: só se o dono pedir, por emenda.

---

## 4. Technical detail (already decided)

### 4.1 Nome e endereço

- Endereço canônico: `https://mariohbs.vercel.app`, definido por `SITE_URL` na Vercel (Production e Preview). Nenhum código muda para isso.
- `SITE_URL` é obrigatória aqui porque o projeto terá mais de um domínio `.vercel.app` e a escolha automática da Vercel entre eles não foi conferida.
- Se a Vercel recusar o nome em X1, **parar** e perguntar ao dono outro nome. O nome escolhido substitui `mariohbs.vercel.app` em toda a spec, por emenda.

### 4.2 Currículos

Na linha de contato (a que começa com "São Luís"), inserir **antes** de `[github.com/MarioHBS]`, seguido de um espaço:

| Arquivo (pasta privada) | Texto inserido |
| --- | --- |
| `Curriculo_site_PT.md` | `[mariohbs.vercel.app](https://mariohbs.vercel.app/pt/) ·` |
| `Resume_site_EN.md` | `[mariohbs.vercel.app](https://mariohbs.vercel.app/en/) ·` |

Geração, dentro da pasta privada:

```text
pwsh -NoProfile -Command "./scripts/build.ps1 -Arquivos 'Curriculo_site_PT.md','Resume_site_EN.md'"
```

Copiar de `dist/` para `content/cv/`: `Curriculo_site_PT.pdf` → `pt-BR.pdf`, `Curriculo_site_PT_conservador.pdf` → `pt-BR.conservador.pdf`, `Resume_site_EN.pdf` → `en.pdf`, `Resume_site_EN_conservador.pdf` → `en.conservador.pdf`.

Regras: os 4 PDFs continuam com 2 páginas e até 300 KB; a data dos 4 arquivos em `dist/` precisa avançar; os originais (`Curriculo_Mario_Henrique_PT.md`, `Resume_Mario_Henrique_EN.md`) não mudam. Se um PDF passar de 2 páginas, parar e mostrar ao dono.

Teste novo em `tests/unit/cv.test.ts`, nas 4 combinações: os links do PDF incluem exatamente `https://mariohbs.vercel.app/pt/` (fonte `pt-BR`) ou `https://mariohbs.vercel.app/en/` (fonte `en`). O mesmo teste exige `totalPages === 2`.

O dono lê os 4 PDFs inteiros antes do commit.

### 4.3 Lighthouse na produção

`lighthouserc.cjs` passa a aceitar `LH_BASE_URL`:

- sem a variável: comportamento atual (`staticDistDir: "out"`, `outputDir: ".lighthouseci/reports"`);
- com a variável (sem barra final; a barra, se vier, é removida): `url` = base + cada um dos 6 caminhos, sem `staticDistDir`, `outputDir: ".lighthouseci/producao"`.

Mesmos limites e mesmas 3 execuções. Comando:

```text
Git Bash:    LH_BASE_URL=https://mariohbs.vercel.app npm run test:lighthouse
PowerShell:  $env:LH_BASE_URL='https://mariohbs.vercel.app'; npm run test:lighthouse; Remove-Item Env:LH_BASE_URL
```

A variável não pode ficar na sessão: um `verify` posterior mediria a produção.

Nunca usar `upload.target: "temporary-public-storage"`.

### 4.4 Conferência antes de publicar

1. Agente `conferir-conteudo` sobre `content/`, `messages/`, `public/` e os 4 PDFs novos: veredito **APTO**, com os itens da §10 do `BRIEFING.md` que valem para o site (dado pessoal de terceiros, capturas com dado fictício, autorização de cliente, telefone e endereço).
2. Rodar `npm run build` e listar o que vai ao ar em `out/`. Esperado: `_next/**`, `pt/**`, `en/**`, `eo/**` (HTML e payloads `__next.*` e `.txt`), `404.html`, `404/**`, `_not-found/**`, `index.html`, `index.txt`, `__next.*`, `cv/` (2 PDFs), `projects/**`, `og.png`, `icon.svg`, `theme-init.js`, `sitemap.xml`, `robots.txt`. Arquivo fora dessa lista para a tarefa.
3. Todo link `http(s)` externo das páginas de `out/` e dos 4 PDFs (fora `mariohbs.vercel.app`, conferido no §4.8 depois de X7) responde 2xx ou 3xx (`curl -sIL`, e `GET` quando o servidor recusar `HEAD`). O LinkedIn recusa clientes automáticos: o dono confere no navegador.

Se o `conferir-conteudo` der NÃO APTO ou um link falhar e a correção pedir mudança de texto: parar, mostrar ao dono e só corrigir por emenda.

### 4.5 Documentação

- `README.md`: endereço público; `SITE_URL` definida na Vercel; **como tirar o site do ar** (Deployment Protection em "All Deployments"); comando do §4.3.
- `docs/modelo-de-conteudo.md`, "Currículo em PDF": a linha do endereço e o teste.
- `ADR-004`, Amendment 1: endereço `mariohbs.vercel.app` e proteção em "Standard Protection" depois de publicado.

### 4.6 Ações externas

Todas seguem a skill `acao-externa`. Estar aqui não autoriza. Ordem: X1, X2, X3, X4, X5, X6, X7. Nenhuma usa `vercel link`.

| Id | Passo exato | Efeito real | O que fica público | Reversão |
| --- | --- | --- | --- | --- |
| X1 | Dono: painel → Settings → Domains → Add Domain → `mariohbs.vercel.app`, ambiente Production | Reserva o nome; o domínio passa a servir a produção atual (página da etapa 001), pedindo login | Nada, com "All Deployments" | Remover o domínio, o que libera o nome para outros (confirmação separada) |
| X2 | Dono: Settings → Environment Variables → `SITE_URL` = `https://mariohbs.vercel.app`, em Production e Preview | Vale nos próximos builds | Nada além do que o HTML já mostrará | Apagar a variável |
| X3 | Executor: editar a linha do §4.2 nos 2 arquivos e rodar o `build.ps1` na pasta privada | Altera 2 textos e regrava 4 PDFs e 4 DOCX em `dist/`, fora do repositório; originais intactos | Nada | Apagar o trecho inserido e gerar de novo |
| X4 | `git push -u origin etapa-009-publicacao` | Envia a branch (inclui os PDFs novos); gera preview; roda o CI se liberado | Nada: preview protegido, repositório privado | Apagar branch e deploy (confirmação separada); o enviado não se considera apagado |
| X5 | `git switch main`, `git merge --ff-only develop` (locais) e `git push origin main` | A `main` do GitHub recebe tudo o que está na `develop`; a Vercel faz o **deploy de produção** do site completo | Nada ainda: a proteção segue em "All Deployments" | Instant Rollback para o deploy anterior (no Hobby, só o imediatamente anterior). Ele desliga a atribuição automática dos domínios: para publicar de novo, é preciso **Promote** o deploy corrigido. Nunca `push --force` |
| X6 | Dono: Settings → Domains → `portfolio-steel-omega-94.vercel.app` → Edit → Redirect to `mariohbs.vercel.app` (308) | O domínio antigo passa a redirecionar | Nada ainda | Remover o redirecionamento |
| X7 | Dono: Settings → Deployment Protection → Vercel Authentication → **Standard Protection** → Save | Os domínios de produção ficam públicos **na hora**; previews e endereços de deploy seguem pedindo login (a medir) | O site inteiro, com os currículos e as capturas, para qualquer pessoa e para buscadores | Voltar a "All Deployments" corta o acesso na hora; cópias e indexações já feitas **não se desfazem** |

Condições:

- **X4:** `npm run verify` verde, PDFs aprovados pelo dono e `conferir-conteudo` APTO.
- **X5:** o dono confere no painel que a única variável do projeto é `SITE_URL`; preview conferido (canonical, `og:url` e sitemap com `https://mariohbs.vercel.app`), branch mesclada na `develop` e evidências registradas.
- **X7:** §4.7 aprovado e uma **confirmação separada** do dono, com a palavra `publicar`.

Os commits de registro e de fechamento feitos depois de X5 ficam na `develop` e vão para a `main` só na próxima publicação: esta etapa não faz um segundo push na `main`, salvo correção por emenda, que traz os quatro itens da §8 e atualiza o SHA do E-008. Registrar no `todo.md` o SHA enviado em X5.

Cada novo push pede nova autorização. Depois de cada ação, medir e registrar no `todo.md`: X2, os nomes das variáveis no painel e o efeito no preview; X6, `curl -sI` no domínio antigo (esperado 308 ou, enquanto protegido, 302; o 308 é conferido de novo no §4.8).

### 4.7 Conferência da produção ainda protegida

No navegador do dono, logado na Vercel, em `https://mariohbs.vercel.app`:

1. Os 4 cabeçalhos de `vercel.json`.
2. Navegação, filtros, tema e idioma sem violação de CSP (evento `securitypolicyviolation` e `ReportingObserver` com `buffered: true`) e sem resposta 4xx.
3. Script de analytics e envio da visita com 200, no próprio domínio.
4. Canonical em `https://mariohbs.vercel.app/…`; nota de visitas no rodapé.
5. O currículo baixa, abre e mostra o endereço do site.
6. Modo normal: a frase sobre IA aparece em Sobre, o sddkit está nos destaques e o PDF baixado é a variante normal.

### 4.8 Conferência pública

Sem sessão (`curl` e janela anônima):

1. `/`, `/pt/`, `/en/`, `/eo/`, `/sitemap.xml`, `/robots.txt` e `/cv/curriculo-mario-henrique-pt.pdf` respondem 200.
2. Os 4 cabeçalhos presentes e **sem** `X-Robots-Tag: noindex`.
3. O preview, o endereço do deploy de produção e o deploy antigo da etapa 001 não respondem 200.
4. `portfolio-steel-omega-94.vercel.app` responde 308 para o endereço novo; `portfolio-mariohbs-projects.vercel.app` pode responder pedindo login ou 200; se for 200, o canonical aponta para o endereço novo.
5. Lighthouse do §4.3: mediana ≥ 90 nas quatro categorias nas 6 URLs, com as notas no checklist.
6. O dono, no celular e sem login: os 3 idiomas, o currículo, o e-mail em Contato, o LinkedIn e a visita no painel (ambiente Production).

Se os itens 1, 2 ou 3 falharem, o dono volta a "All Deployments" na hora e o executor mostra o que falhou. Defeito que peça mudança de código ou texto: emenda antes de publicar de novo.

---

## 5. Acceptance criteria

See evals.md.

---

## 6. Risks / watch points

- **Nome ocupado:** ver §4.1.
- **Lighthouse abaixo de 90 na produção:** fechar o navegador e repetir uma vez. Se persistir, mostrar as notas e opções ao dono, que decide entre manter público ou voltar a "All Deployments". O limite não muda sem o dono.
- **Visitas das medições:** as 18 cargas do Lighthouse podem contar como visitas na produção.
- **Endereço antigo indexado:** por isso X6 vem antes de X7.
- **GitHub Actions bloqueado:** sem CI; o `verify` local é a barreira.
- **PDFs já baixados:** guardam o endereço antigo; `mariohbs.vercel.app` deve continuar existindo depois do domínio próprio.

### To measure before implementing

| Measurement | Owner | When | Outcome |
| --- | --- | --- | --- |
| `mariohbs.vercel.app` está livre | dono | em X1 | 404 `DEPLOYMENT_NOT_FOUND` em 2026-12-10 |
| `lhci` mede um endereço sem `staticDistDir` (testar contra servidor local) | executor | tarefa 3 | sim, 2026-12-10 |
| O build do preview usa `SITE_URL` | executor | após X4 | sim, 2026-12-10 |
| Os 4 PDFs continuam com 2 páginas | executor | após X3 | sim, 2026-12-10 |
| "Standard Protection" deixa os domínios de produção públicos e o resto protegido | executor | após X7 | `mariohbs.vercel.app` público; o resto `302`, inclusive `portfolio-mariohbs-projects.vercel.app`, 2026-12-10 |

---

## Emenda 1 — 2026-12-10

- **Origin:** mudanca-do-cliente. **Motivo:** o dono pediu para tirar um trecho da página do cliente antes de publicar.
- **Mudança:** em `content/projects/antologias-bilo/{pt-BR,en,eo}.mdx`, na seção "O que faria diferente hoje", sai só a expressão sobre esse ponto. É exceção ao "não mudar texto do site" do §3, e esses 3 arquivos entram em Touches.
- **Critérios:** E-004 passa a valer sobre o texto novo; E-007 é refeito; E-014 prova que a expressão saiu nos 3 idiomas.
- **Sem nova rodada de auditoria:** a emenda só apaga uma expressão e não cria mecanismo.
