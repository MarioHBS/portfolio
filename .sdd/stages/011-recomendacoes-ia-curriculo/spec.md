# Spec — Stage 011: recomendacoes-ia-curriculo

- **Status:** locked
- **Locked-by-audit:** round 3 · 2026-12-27 · fixed 2/3 · dismissed 0
- **Created:** 2026-12-27
- **Origin:** mudanca-do-cliente
- **Depends on:** 010 · **Enables:** linkedin-perfil, melhorias-pagina-principal
- **Supersedes (partially):** 005 (status do Hub e resultado do Fiado); 007 e 010-A (texto do currículo: itens do Hub, do Fiado e do Biló, competências e linha "Outros"). O resto dessas etapas permanece.
- **Touches:**
  - paths: `cv/*.md`, `content/cv/**`, `content/projects/fiado/**`, `content/projects/hub-gestao-projetos/**`; `content/site/**` só no caso de D4
  - fora do repositório: `../gerenciamento-curriculo/Curriculo_Mario_Henrique_PT.md` e `../gerenciamento-curriculo/Resume_Mario_Henrique_EN.md` (D10)
  - sequences: nenhuma
  - runtime: `dev-server` (build e e2e do `npm run verify`)
  - stability-sensitive: no

---

## 1. Embedded context

**Decisões travadas que valem aqui:**

- D-003: conteúdo em `content/`; pt-BR, en e eo com os mesmos projetos, campos e sentido.
- D-012: o modo conservador vale também para o currículo (blocos `.ia` saem pela `cv/filtro_conservador.lua`). Nenhum texto desta etapa fala de IA, então entra nas duas variantes.
- D-009: o repositório é público desde 2026-12-26. Tudo o que entra no Git, inclusive em `.sdd/`, é publicação.
- Posicionamento (`BRIEFING.md`): Desenvolvedor Full-Stack / Backend júnior com TypeScript e PostgreSQL, com mobile (Flutter/Android) como segundo eixo.
- Q-003: sobre o K Entre Nós só entra o cargo de CTO, sem código, arquitetura, funcionalidade não lançada, dado comercial ou material não público, e com o texto mostrado antes à empresa.
- Modo conservador de conteúdo: só afirmação, data e número que o dono confirmou.

**O que já existe:**

- Fontes do currículo: `cv/Curriculo_site_PT.md` e `cv/Resume_site_EN.md`. Não há currículo em Esperanto: `/eo/` baixa o inglês.
- `npm run cv:build` (`cv/build.ps1`, pandoc + Chrome) gera 4 PDFs em `cv/dist/` e só copia para `content/cv/` se os 4 passarem (até 300 KB cada).
- `tests/unit/cv.test.ts`: cada PDF tem **2 páginas**, não tem telefone nem e-mail, tem o link do site e cita o empregador atual uma única vez, com o **título e a frase iguais aos da linha do tempo** em `content/site/<idioma>.json`.
- A página do Antologias Biló já diz que o sistema reúne em um só lugar inscrição, pagamento, estado editorial e operação: não muda.
- A stack de `content/site/*.json` só aceita tecnologia com projeto listado como evidência.
- `.claude/agents/conferir-conteudo.md`: conferência de conteúdo, só leitura.

**Estado real do Hub** (conferido em 2026-12-27, só leitura, na constituição e nos relatórios do repositório privado do Hub): estão fechadas a verificação em duas etapas do administrador, os temas por projeto e os pagamentos com extrato para o cliente. Estão pendentes: questionários, progresso, arquivos de cliente e link público. O texto do site é anterior a essas etapas. Continua valendo a resposta H-02 da etapa 005: o texto não diz que o Hub está "no ar" nem "em produção" e não cita datas do histórico dele.

**Ligações:**

- Consome: textos e PDFs das etapas 005, 007 e 009.
- Entrega: métricas e textos confirmados para `linkedin-perfil`; lista de projetos decidida para `melhorias-pagina-principal`.

**Origem das sugestões.** Uma ferramenta de currículos de terceiros sugeriu, em duas execuções: métricas de impacto, condensar os projetos, título de especialista mobile e destaque de CI/CD, testes e segurança mobile. O currículo gerado pela ferramenta **não** é fonte: ele traz afirmações que o dono não fez. As capturas ficam fora deste repositório. A execução mais nova substitui a antiga; as sugestões não capturadas da primeira não serão buscadas.

---

## 2. Stage goal

Atualizar o currículo e as duas páginas de projeto com os fatos que o dono confirmou em 2026-12-27, sem número, competência ou frase que ele não possa sustentar. A frase do cargo de CTO é condicional (D4).

---

## 3. Scope

**Included:**

- Hub: verificação em duas etapas e pagamentos com extrato passam a constar como funcionando, no site e no currículo; os temas por projeto, só no site.
- Fiado: volume de transações do período de teste e situação da versão atual.
- Antologias Biló: benefício de centralização, só no currículo.
- Currículo: competências mobile e CI/CD; a linha "Outros" sem o Pac-Man Party.
- Currículo pessoal, no repositório privado irmão: período da Quatro Consultoria.
- Os 4 PDFs.
- Condicional (D4): a frase do cargo de CTO, em `content/site/` e nos currículos.

**Explicitly out of scope:**

- Mudar título, posicionamento ou a busca por vaga júnior.
- Criar métrica para o Hub, o Antologias Biló ou o Rebalanceamento (não há número confirmado).
- Qualquer texto novo sobre o K Entre Nós sem a condição de D4.
- Tirar ou criar página de projeto, mudar destaques ou a tabela do site.
- Reescrever o currículo pessoal além do período de D5, ou regenerar os PDFs e DOCX dele.
- Refazer as capturas do Hub, anteriores ao visual atual dele (seção `hub-capturas-novas` do backlog).
- Falar do recibo na tela do cliente ou de qualquer dado financeiro de cliente.
- LinkedIn (etapa `linkedin-perfil`).

---

## 4. Technical detail

### Decisões desta etapa

| ID | Decisão | Situação |
|----|---------|----------|
| D1 | Título, resumo e vaga júnior ficam como estão | confirmada pelo dono em 2026-12-27 |
| D2 | Pac-Man Party sai só da linha "Outros" do currículo (pt e en); o site não muda | confirmada pelo dono em 2026-12-27 |
| D3 | CI/CD entra na linha "Qualidade e entrega", sem nomear projeto: o dono usou em outros projetos | confirmada pelo dono em 2026-12-27 |
| D4 | Frase adicional sobre o cargo de CTO só entra depois que o dono confirmar que a empresa a viu e aprovou, em pt-BR e en. Até lá o texto fica **fora deste repositório** | travada por Q-003 |
| D5 | O período da Quatro Consultoria é 07/2018 a 11/2019; o currículo do site já está certo | confirmada |
| D6 | O status do Hub no site e no currículo segue o estado real do Hub (§1) | confirmada pelo dono em 2026-12-27 |
| D7 | Fiado: centenas de transações por mês no período de teste; a versão atual tem pouco uso | fato confirmado pelo dono em 2026-12-27 |
| D8 | Antologias Biló: centraliza as operações financeiras e o processo de submissão | fato confirmado pelo dono em 2026-12-27 |
| D9 | Segurança mobile, testes automatizados e publicação em loja: experiência do dono em projeto não listado | fato confirmado pelo dono em 2026-12-27 |
| D10 | D5 vale para os dois currículos pessoais, em pt e en, uma linha em cada; os PDFs e DOCX deles não são regenerados nesta etapa | decisão da spec; o dono pode pedir a regeneração à parte |

### Textos

Currículo, `cv/Curriculo_site_PT.md` e `cv/Resume_site_EN.md`:

1. Hub, primeiro item: acrescentar ao fim.
   - pt: ` Inclui pagamentos com extrato para o cliente.`
   - en: ` It includes payments with a statement for the client.`
2. Hub, terceiro item.
   - pt: `Testes automatizados, incluindo testes de banco para o isolamento entre clientes, e verificação em duas etapas para o administrador.`
   - en: `Automated tests, including database tests for isolation between clients, and two-step verification for the administrator.`
3. Antologias Biló, segundo item (novo).
   - pt: `Centraliza numa só plataforma as operações financeiras e o processo de submissão de textos.`
   - en: `Brings financial operations and the text submission process together in a single platform.`
4. Fiado, primeiro item: acrescentar ao fim da segunda frase.
   - pt: `..., de 2022 até meados de 2025, com centenas de transações registradas por mês.`
   - en: `..., from 2022 until mid-2025, with hundreds of transactions recorded per month.`
5. Fiado, segundo item: fim da frase.
   - pt: `..., e a atual de novo em Flutter, em desenvolvimento e ainda com pouco uso.`
   - en: `..., and the current one in Flutter again, in development and still with little use.`
6. Competências, linha Mobile: acrescentar ao fim.
   - pt: `, segurança mobile, testes automatizados e publicação em loja`
   - en: `, mobile security, automated testing and app store release`
7. Competências, linha "Qualidade e entrega" ("Quality and delivery"): `Git/GitHub, Vercel` passa a `Git/GitHub, CI/CD, Vercel`.
8. Linha "Outros" (D2): fica só o Reserva Lugar.

Medido em 2026-12-27, com uma cópia das fontes fora do repositório: com os itens 1 a 8, os 4 PDFs têm 2 páginas e até 107 KB.

Páginas do Hub (`content/projects/hub-gestao-projetos/{pt-BR,en,eo}.mdx`, seção de status): substituir o parágrafo inteiro. O resto da página não muda.

- pt: `Em desenvolvimento. Já funcionam o login pelo Google restrito a e-mails autorizados, a verificação em duas etapas do administrador, a central do administrador, a gestão de acesso por projeto, a área do cliente, os pagamentos com extrato para o cliente, os temas por projeto e a troca entre pt-BR e en. Ainda não existem questionários, progresso, arquivos de cliente nem link público.`
- en: `Under development. Google sign-in restricted to authorized e-mails, two-step verification for the administrator, the administrator hub, per-project access management, the client area, payments with a statement for the client, per-project themes and the switch between pt-BR and en already work. Questionnaires, progress, client files and a public link do not exist yet.`
- eo: `En programado. Jam funkcias la ensaluto per Google limigita al rajtigitaj retadresoj, la dupaŝa kontrolo de la administranto, la centro de la administranto, la administrado de aliro por ĉiu projekto, la spaco de la kliento, la pagoj kun kontoeltiro por la kliento, la aspektoj por ĉiu projekto kaj la ŝanĝo inter la brazila portugala kaj la angla. Ankoraŭ ne ekzistas demandaroj, progreso, dosieroj de klientoj, nek publika ligilo.`

Páginas do Fiado (`content/projects/fiado/{pt-BR,en,eo}.mdx`, seção de status): substituir as duas frases sobre o teste e a nova versão. A frase sobre o futuro do produto e a seção de contexto ficam.

- pt: `O app foi testado informalmente por uma pessoa, em um pequeno comércio, de 2022 até meados de 2025, com centenas de transações registradas por mês. A nova versão ainda tem pouco uso e, em 27/11/2026, não havia registro de publicação em loja.`
- en: `The app was tested informally by one person, in a small shop, from 2022 until mid-2025, with hundreds of transactions recorded per month. The new version still has little use and, as of 27 Nov 2026, there was no record of publication in a store.`
- eo: `Unu persono neformale testis la aplikaĵon, en eta butiko, de 2022 ĝis la mezo de 2025, kun centoj da registritaj transakcioj monate. La nova versio ankoraŭ estas malmulte uzata kaj, la 27-an de novembro 2026, ne ekzistis registro pri publikigo en aplikaĵvendejo.`

### D4, se a condição for cumprida

A frase entra ao mesmo tempo em `about.timeline` de `content/site/{pt-BR,en,eo}.json` e nos dois currículos, igual, porque o `cv.test.ts` compara os textos. O dono fornece o texto aprovado pela empresa em pt-BR e en; o executor usa os dois sem reescrever. Só o eo é traduzido, sem acrescentar detalhe.

### Fluxo

1. Editar as fontes e as páginas.
2. `npm run cv:build`.
3. `npm test` e `npm run verify`, de `P:\` maiúsculo, com Node 24.
4. `conferir-conteudo` até `APTO`.
5. O dono lê os 4 PDFs e as páginas e aprova.
6. Commit no branch `etapa-011-recomendacoes-ia-curriculo`, só quando o dono pedir.

### Publicação (ação externa, §8)

- **Passo:** com autorização própria do dono e o trabalho já commitado no branch da etapa:

```bash
git switch develop && git merge --ff-only etapa-011-recomendacoes-ia-curriculo
git switch main && git merge --ff-only develop
git push origin develop main
```

- **Efeito real:** o push de `develop` cria um deploy `Preview` na Vercel, atrás da proteção de deploy (Standard Protection: só a produção é pública; definida e medida na etapa 009, e a 010 não mudou a proteção). O push de `main` cria o deploy `Production` em `mariohbs.vercel.app`. Os commits ficam no repositório público.
- **Reversão:** `git revert` dos commits desta etapa e novo push dos dois branches. O texto antigo e o novo continuam no histórico público.
- **Verificação**, registrada no `todo.md`: `git ls-remote` igual ao local; os dois deploys `Ready`; `https://mariohbs.vercel.app/cv/curriculo-mario-henrique-pt.pdf` igual, byte a byte, a `content/cv/pt-BR.pdf`; `https://mariohbs.vercel.app/cv/resume-mario-henrique-en.pdf` igual a `content/cv/en.pdf`; páginas do Hub e do Fiado em `/pt/`, `/en/` e `/eo/` com os textos novos.

---

## 5. Acceptance criteria

See evals.md.

---

## 6. Risks / watch points

- **Currículo passar de 2 páginas** com os textos novos: o `cv.test.ts` falha. A medição da §4 não inclui a frase de D4. Não encurtar os textos da §4 nem cortar outro conteúdo por conta própria: perguntar ao dono e registrar emenda na §4. O texto aprovado pela empresa só muda com nova aprovação dela.
- **Número público:** "centenas por mês" é declaração do dono sobre o período de teste. Não trocar por número exato nem estender à versão atual.
- **Competência sem projeto listado** (itens 6 e 7): vem de experiência do dono em projeto não listado. Não nomear o projeto, nem ligar a competência a um dos listados.
- **K Entre Nós:** o histórico é público e não se apaga com um novo commit. Nada entra antes da aprovação.
- **Currículo pessoal:** fica em outro repositório, privado. Mudar só a linha do período em cada um dos dois arquivos, sem commit sem pedido.
- **PDFs e DOCX pessoais antigos:** até serem regenerados, continuam com o período antigo da Quatro Consultoria. Avisar o dono no fecho, para não enviar um deles.
- **Capturas antigas do Hub:** a página vai dizer que os pagamentos funcionam ao lado da captura do cliente ainda "Em construção". Limitação aceita nesta etapa; a troca fica em `hub-capturas-novas`.

---

## Emenda 1 (2026-12-28)

- **Origin:** mudanca-do-cliente. **Motivo:** o dono trouxe uma revisão externa (texto do Fiado genérico, sem impacto nem motivo das mudanças) e confirmou fatos novos.
- **Fatos confirmados pelo dono em 2026-12-28:** a primeira versão segue em uso hoje (a ficha do projeto, de 27/11/2026, já a dava como em uso, e a nova versão como ainda não usada); antes do app as vendas eram anotadas em folhas de caderno; o dia a dia do negócio é muito dinâmico e a informação precisa aparecer rápido; o app centralizou as anotações, deu histórico completo, melhorou bastante a busca por nome e dispensou somar as dívidas à mão.
- **Substitui:** D7 ("versão atual tem pouco uso" passa a "em fase de testes"; o uso deixa de terminar em meados de 2025), os itens 4 e 5 de §4 e o texto de status do Fiado. A seção de contexto das três páginas do Fiado passa a poder mudar.
- **Textos:** os três itens do Fiado em `cv/*.md` e os parágrafos de contexto, gerações e resultado e o item "Voltar ao Flutter" de `content/projects/fiado/*.mdx`, como estão no commit desta etapa.
- **Limites:** sem número de clientes nem volume exato; "centenas por mês" vale só para a primeira versão. Os backups de exemplo não entram no repositório nem servem de métrica.
- **Critérios:** E-002 passa a valer assim: os dois currículos e as três páginas citam centenas de transações por mês só para a primeira versão, dizem que ela está em uso desde 2022 e que a nova está em fase de testes. E-008, E-009 e E-010 são refeitos.
- **Sem nova rodada de auditoria:** a emenda só troca texto e não cria mecanismo.

---

## Emenda 2 (2026-12-28)

- **Origin:** mudanca-do-cliente. **Motivo:** o dono, ao ler o currículo, considerou o Rebalanceamento Inteligente um projeto simples e pessoal, sem relevância para o currículo.
- **Mudança:** o item sai de `cv/Curriculo_site_PT.md` e `cv/Resume_site_EN.md`. A página do projeto, a tabela e a página Sobre do site não mudam, como na D2.
- **Consequência:** na variante conservadora, Python fica só nas competências.
- **Critérios:** nos dois currículos e nos 4 PDFs não aparece o Rebalanceamento Inteligente; `content/projects/` não perde nenhum projeto. E-008 e E-009 valem sobre os PDFs novos.
- **Sem nova rodada de auditoria:** a emenda só apaga um item.

