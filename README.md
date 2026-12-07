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

O site construído fica em `out/` e é servido por `npm start`.

O conteúdo (projetos e textos do site) vive em `content/`; veja [docs/modelo-de-conteudo.md](docs/modelo-de-conteudo.md) para adicionar um projeto e para o **modo conservador** (`SITE_CONSERVATIVE_MODE`, modelo em `.env.example`; lido no build, então mudar exige novo deploy). Antes de escrever um estudo de caso, leia [como ele aparece e o que o corpo aceita](docs/modelo-de-conteudo.md#como-o-estudo-de-caso-aparece).

O e2e precisa dos sites construídos (`out/` e as variantes): rode `npm run build && npm run build:variants` antes de `npm run test:e2e`. `npm run build:variants` gera também `out-conservative/`, o conteúdo real em modo conservador, que os testes de build conferem.
