# Portfólio

Site público, estático e bilíngue (pt-BR e en) de Mário Henrique Braga Santos, desenvolvedor Full-Stack / Backend. Next.js (App Router, exportação estática), TypeScript estrito e `next-intl`.

O projeto segue Spec-Driven Development: a especificação e as decisões ficam em `.sdd/`.

## Como rodar

Requer Node 24 (`.nvmrc`).

```text
npm ci
npm run dev
```

Para a verificação completa (lint, tipos, testes, build e e2e):

```text
npx playwright install chromium
npm run verify
```

O site construído fica em `out/` e é servido por `npm start`.
