# Audit — Stage 009: publicacao

## Round 1 — 2026-12-10

- **Mode:** full
- **Verdict:** NOT READY TO LOCK
- **Counts:** BLOCKER 1 · MAJOR 4 · MINOR 8
- **Custo:** 34 chamadas de ferramenta; 4,2 min

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-01 | BLOCKER | 11 Anti-regression | spec cabeçalho | fixed | ADR-004 e a pasta privada declarados em `Touches` |
| F-02 | MAJOR | 1 Traceability | E-008, §4.6 | fixed | E-008 compara com o SHA de X5; commits de fechamento ficam na `develop` |
| F-03 | MAJOR | 14 Premises | §1, §4.7 | fixed | evidência citada, conferência antes de X5 e item 6 do §4.7 |
| F-04 | MAJOR | 3 Ambiguity | §4.4 | fixed | lista de `out/` completa |
| F-05 | MAJOR | 11 Anti-regression | constitution §2 e §6 | fixed | §2 e índice da §6 atualizados |
| F-06 | MINOR | 10 Tests | §4.2, E-003 | fixed | teste exige 2 páginas |
| F-07 | MINOR | 13 Todo quality | todo 5 | fixed | `npm run build` antes |
| F-08 | MINOR | 2 Verifiability | §4.4, E-005 | fixed | link do próprio site fora do E-005 |
| F-09 | MINOR | 3 Ambiguity | §4.3 | fixed | formas Git Bash e PowerShell |
| F-10 | MINOR | 15 Ações externas | §4.6 X5 | fixed | efeito do Instant Rollback |
| F-11 | MINOR | 4 Behaviour | §4.4, §4.8 | fixed | saídas para as falhas; `/` e o segundo domínio |
| F-12 | MINOR | 15 Ações externas | §4.6 | fixed | medição de X2 e X6 |
| F-13 | MINOR | 12 Scope | backlog, todo 14 | fixed | linhas no backlog e pergunta do `og.png` |

## Premises

| Premise | State | Evidence or owner |
|---------|-------|-------------------|
| O nome `mariohbs` é aceito pela Vercel | untested | dono, em X1; 404 em 2026-12-10 |
| "Standard Protection" libera só os domínios de produção | verified | documentação da Vercel; medir após X7 |
| O build da Vercel usa `SITE_URL` | untested | executor, após X4 |
| A Vercel não tem `SITE_CONSERVATIVE_MODE` | verified | print do dono em 2026-12-09; conferir de novo antes de X5 |
| O link cabe sem 3ª página | untested | executor, em X3 |

## Round 2 — 2026-12-10

- **Mode:** delta
- **Verdict:** READY TO LOCK
- **Counts:** BLOCKER 0 · MAJOR 0 · MINOR 1
- **Custo:** 7 chamadas de ferramenta; cerca de 1,5 min

| Id | Severity | Lens | Where | State | Pointer |
|----|----------|------|-------|-------|---------|
| F-14 | MINOR | 4 Behaviour | §4.6 | fixed | segundo push na `main` permitido só em correção por emenda |
