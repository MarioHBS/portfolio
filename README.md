# Portfólio

Site público, estático e em três idiomas (pt-BR, en e Esperanto) de Mário Henrique Braga Santos, desenvolvedor Full-Stack / Backend. Next.js (App Router, exportação estática), TypeScript estrito e `next-intl`.

O projeto segue Spec-Driven Development: a especificação e as decisões ficam em `.sdd/`.

## Como rodar

Requer Node 24 (`.nvmrc`). O Node padrão da máquina pode ser outro (hoje o 25); com o fnm, rode `fnm use 24` antes e confira com `node -v`.

```text
npm ci
npm run dev
```

Rode os testes sempre pelos scripts do `package.json` (`npm test`, `npm run test:build`, `npm run test:e2e`, `npm run verify`), e não chamando o Vitest por um caminho absoluto, `--root` ou extensão do editor.

Para a verificação completa (lint, tipos, testes, build e e2e):

```text
npx playwright install chromium
npm run verify
```

A verificação antes de publicar é o `npm run verify`, local: o CI do GitHub está bloqueado nesta conta, então o workflow de `.github/workflows/ci.yml` não roda.

O `verify` termina no Lighthouse (`npm run test:lighthouse`, mediana de 3 execuções no perfil celular, ≥ 90 nas quatro categorias), sobre o `out/` já construído. Os relatórios ficam em `.lighthouseci/`.

## Publicação

- Endereço público: <https://mariohbs.vercel.app>.
- Na Vercel, `SITE_URL` vale `https://mariohbs.vercel.app` em Production e Preview.
- Push na `main` publica em produção; push em outra branch gera um preview, que pede login.
- **Para tirar o site do ar:** no painel da Vercel, em Settings → Deployment Protection → Vercel Authentication, escolha **All Deployments**. O site passa a pedir login. Cópias e páginas já indexadas por terceiros continuam existindo.
- **Lighthouse na produção** (mesmos limites do `verify`; os relatórios ficam em `.lighthouseci/producao/`):

  ```text
  Git Bash:    LH_BASE_URL=https://mariohbs.vercel.app npm run test:lighthouse
  PowerShell:  $env:LH_BASE_URL='https://mariohbs.vercel.app'; npm run test:lighthouse; Remove-Item Env:LH_BASE_URL
  ```

  Não deixe `LH_BASE_URL` definida na sessão: o `verify` seguinte mediria a produção em vez do `out/`.

## Currículo

Os PDFs que o site oferece (`content/cv/`, 4 arquivos: `pt-BR`, `en` e as variantes `.conservador`) saem dos textos de `cv/`:

- `cv/Curriculo_site_PT.md` e `cv/Resume_site_EN.md`: o texto público, em Markdown do pandoc. O que a variante conservadora deve omitir vai marcado com `.ia`.
- `cv/resume.css` e `cv/filtro_conservador.lua`: estilo da página e filtro que tira os trechos `.ia`. São a cópia usada pelo site; o currículo pessoal, em uma pasta irmã privada (`gerenciamento-curriculo`), tem a sua.
- `cv/build.ps1`: gera os PDFs em `cv/dist/` (ignorado pelo git) e, só se os 4 saírem bons, copia para `content/cv/`.

Para atualizar, edite o texto em `cv/`, rode `npm run cv:build` e leia os PDFs antes de commitar (o que entra no histórico do git fica). O comando precisa de Windows, `pwsh` 7, `pandoc` 3.9 e Google Chrome; o CI e a Vercel não o rodam, usam os PDFs já versionados. Os detalhes de conteúdo estão em `docs/modelo-de-conteudo.md`.

## Variáveis e visitas

- `SITE_URL`: endereço público, usado em canonical, sitemap e Open Graph. Vazio, vale o domínio de produção na Vercel e `http://localhost:3000` fora dela.
- `SITE_ANALYTICS`: só para teste. Na Vercel não é preciso definir esta variável: a contagem exige o Web Analytics ligado no painel do projeto e as variáveis de sistema expostas no build.
- `SITE_CONSERVATIVE_MODE`: ver abaixo.

As visitas são contadas pelo Vercel Web Analytics, sem cookies, e aparecem na aba **Analytics** do projeto no painel da Vercel. No plano gratuito, só o último mês fica disponível para consulta.

O site construído fica em `out/` e é servido por `npm start`.

O conteúdo (projetos e textos do site) vive em `content/`; veja [docs/modelo-de-conteudo.md](docs/modelo-de-conteudo.md) para adicionar um projeto e para o **modo conservador** (`SITE_CONSERVATIVE_MODE`, modelo em `.env.example`; lido no build, então mudar exige novo deploy). Antes de escrever um estudo de caso, leia [como ele aparece e o que o corpo aceita](docs/modelo-de-conteudo.md#como-o-estudo-de-caso-aparece).

O e2e precisa dos sites construídos (`out/` e as variantes): rode `npm run build && npm run build:variants` antes de `npm run test:e2e`. `npm run build:variants` gera também `out-conservative/`, o conteúdo real em modo conservador, que os testes de build conferem.
