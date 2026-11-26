# Discovery — Portfólio

> Revisão humana do levantamento. O contrato lido pela CLI é `discovery.json` (`sdd-discovery/v1`); os dois arquivos devem dizer a mesma coisa.
> Base: `BRIEFING.md` (23/11/2026) + respostas do dono em 25/11/2026.

## 1. Visão

- **O que é:** site público estático e bilíngue (pt-BR e en) que prova com projetos reais o que o currículo afirma. Quatro áreas: Início, Projetos (lista e estudo de caso), Sobre e Contato.
- **Para quem:** quem avalia candidatos a desenvolvedor júnior (recrutadores, líderes técnicos, clientes de freela). A decisão apoiada: "vale chamar para entrevista?".
- **Dono:** Mário Henrique Braga Santos, desenvolvedor Full-Stack/Backend júnior (TypeScript, PostgreSQL), com mobile como segundo eixo.
- **Pronto quando:**
  1. No celular, o visitante entende quem é o dono em até 10 segundos e chega ao código ou a um estudo de caso em até 3 toques.
  2. pt-BR e en têm o mesmo conteúdo e a mesma navegação.
  3. Os 5 destaques têm estudo de caso completo (uma captura e uma decisão técnica, no mínimo).
  4. Lighthouse ≥ 90 nas quatro categorias, no celular.
  5. Checklist de segurança (seção 10 do briefing) sem pendências.
  6. Adicionar um projeto exige só arquivos de conteúdo.

## 2. Escolhas de instalação

| Escolha | Resposta | Motivo |
|---|---|---|
| `edd` | **ligado** | Os critérios de aceite já são testáveis (chaves i18n iguais, Lighthouse ≥ 90, navegação nos dois idiomas); `evals.md` por etapa dá evidência de "pronto". |
| `documentation` | **ligado** | O repositório será lido por recrutadores; README, arquitetura e checklist de publicação fazem parte do produto. |
| `estimation` | desligado | Não há prazo nem cliente cobrando previsão. Pode ser ligado depois. |
| `tracks` | desligado | O trabalho é em sessões sequenciais. Pode ser ligado depois. |
| Idioma | **pt-BR** | Confirmado. |
| Providers | **claude, kilo, copilot** | Confirmado; um único `.sdd/` serve os três. |
| Dashboard | não decidido | Escolher quando precisar. |
| Protótipo visual | **Claude Design, antes do init** | Stitch descartado; o dono escolhe tema, cores e UX. |

Comando de instalação sugerido:

```text
sddkit init . --provider claude --provider kilo --provider copilot --language pt-BR --docs --edd --discovery discovery.json
```

Os booleanos também estão em `discovery.json > features`; os flags `--docs` e `--edd` garantem que fiquem ligados no `init`.

## 3. Decisões travadas (25/11/2026)

| Decisão | Escolha | ADR |
|---|---|---|
| Framework | Next.js (App Router), export estático, TypeScript estrito, Node 24 | sim (alternativa: Astro) |
| Estilo | CSS Modules com variáveis CSS para os tokens de tema | sim (alternativas: styled-components, Tailwind) |
| Hospedagem | Vercel: deploy por push, preview por branch, cabeçalhos de segurança em `vercel.json` | sim (alternativa: GitHub Pages) |
| Tema | Sistema na primeira visita + botão (claro/escuro/sistema), escolha lembrada, sem flash, AA nos dois temas | não |
| Direção visual | **C · Faixa azul** com a Ficha resumida ao lado do posicionamento (seção 4) | sim (alternativas: A, B) |
| i18n | `next-intl`, rotas `/pt` e `/en`, mesmas chaves nos dois catálogos (teste) | não |
| Conteúdo | MDX/JSON em `content/`, um arquivo por projeto e idioma | sim (alternativa: CMS) |
| Contato | só `mailto` ofuscado + GitHub + LinkedIn, sem formulário (Q-004) | não |
| Repositório | privado até a etapa publicacao (Q-009 do briefing) | não |
| Testes e qualidade | Vitest, Playwright, Lighthouse no CI, ESLint, markdownlint | não |
| Fronteira do MVP | MVP sóbrio, sem login, backend, blog, analytics invasivo, formulário nem área privada; a vitrine dinâmica é pós-MVP (etapa vitrine-dinamica) | não |

Q-002, Q-004 e Q-009 (numeração do briefing) estão resolvidas por estas decisões.

## 4. Direção visual (travada: C · Faixa azul)

Protótipo no Claude Design, com três direções da página Início em claro e escuro e uma folha de paletas com as razões de contraste: <https://claude.ai/artifact/91YZbrNo7Qrvs38C8BDstt> (privado; só você abre). **O dono escolheu a C, com a Ficha resumida da B dentro da faixa azul.**

Valores travados, para a etapa 001 criar os tokens:

| Token | Claro | Escuro |
|---|---|---|
| Fundo | `#FFFFFF` | `#0A1220` |
| Cartão | `#F1F4F8` | `#111C2E` |
| Texto | `#0F1B2D` | `#E7ECF4` |
| Texto secundário | `#475569` | `#9DB0C8` |
| Acento | `#1F3A5F` | `#7FA3DB` |
| Faixa do topo | `#1F3A5F` | `#16294A` |
| Linha | `#D5DCE6` | `#223049` |

Space Grotesk nos títulos, Inter no texto, botões em pílula, cantos de 12 px. A Ficha traz Foco, Stack, Mobile, Método, Local e Vaga; o conteúdo final dela é decidido na etapa paginas-base.

| Direção | Ideia | Tipografia |
|---|---|---|
| A · Sóbrio azul | O que o briefing descreve: muito espaço em branco, azul `#1f3a5f`, cartões de borda fina | IBM Plex Sans + Plex Mono |
| B · Ficha técnica | Tom de documento de engenharia (SDD/ADR): ficha ao lado do nome, grade nas capturas, um segundo tom verde-água | Inter + JetBrains Mono |
| C · Faixa azul | Faixa azul cheia no topo com a frase de posicionamento; resto neutro e arredondado | Space Grotesk + Inter |

As capturas são espaços reservados, e os três destaques do protótipo são K Entre Nós, Hub e Fiado, porque o Biló ainda depende de autorização do cliente (Q-003).

## 5. Questões em aberto

**Bloqueiam o gate:** nenhuma. Todas as questões estruturais estão resolvidas.

**Não bloqueiam o gate (bloqueiam etapas específicas):**

> Nota: os IDs abaixo seguem o `BRIEFING.md`. Os IDs canônicos estão em `.sdd/constitution.md` §4, que traz a tabela de correspondência (briefing Q-001 → Q-002, Q-005 → Q-004, Q-006 → Q-005, Q-007 → Q-006, Q-008 → Q-007; Q-003 não muda). Os números de etapa (003, 005, 007, 008, 009) também são os do plano original; valem os slugs da constitution §5.

| Questão | Bloqueia |
|---|---|
| Q-001 Domínio próprio ou subdomínio da Vercel | publicacao |
| Q-003 Projetos de cliente autorizados (Biló? App 60+?) | conteudo-destaques |
| Q-005 Entram os trabalhos de ML/dados? | conteudo-destaques |
| Q-006 Anos de PIBIC, App 60+ e vínculo com a Smart Mobile Pro | conteudo-destaques |
| Q-007 Versão conservadora (sem destaque a IA/`sddkit`) ou só no currículo | paginas-base |
| Q-008 Demonstrações ao vivo (APK, site no ar) | conteudo-destaques |
| Métrica de acesso: nenhuma ou sem cookies declarada | seo-a11y-desempenho |
| Quais recursos dinâmicos a vitrine pós-MVP vai demonstrar | vitrine-dinamica |

## 6. Ordem das etapas

| Ordem no plano original | Slug | Resultado |
|---|---|---|
| 001 (ativa) | `fundacao` | Next.js estático, TS, i18n, tema, CI, deploy de preview |
| 002 | `modelo-de-conteudo` | Esquema dos arquivos e validação de chaves iguais |
| 003 | `paginas-base` | Início, Sobre, Contato, 404, navegação, rodapé |
| 004 | `projetos` | Lista com filtros e estudo de caso |
| 005 | `conteudo-destaques` | Os 5 estudos de caso com capturas e diagramas |
| 006 | `curriculo-e-github` | PDFs, projetos públicos e secundários |
| 007 | `seo-a11y-desempenho` | Metadados, sitemap, WCAG AA, Lighthouse ≥ 90 |
| 008 | `publicacao` | Checklist de segurança, domínio, produção |
| 009 (pós-MVP) | `vitrine-dinamica` | Visual mais chamativo, em que o próprio site demonstra os recursos dinâmicos de desenvolvimento web do dono |

As etapas de 001 a publicacao têm origem `escopo-original`; a vitrine-dinamica tem `mudanca-do-cliente`, porque nasceu de um pedido do dono depois do briefing. Mudei os slugs para kebab-case e mantive a ordem sugerida no briefing.

**Sobre a vitrine-dinamica:** o briefing pede visual sóbrio, sem carrossel nem animação decorativa, e o MVP segue assim. A vitrine-dinamica é a exceção planejada: começa com um protótipo e uma nova decisão de design (com ADR), e mantém Lighthouse ≥ 90, WCAG AA, `prefers-reduced-motion` e nenhum script de terceiros.

## 7. Riscos

1. **A etapa conteudo-destaques depende de terceiros.** Autorização de clientes (Q-003) e dados fictícios nas capturas podem atrasar tudo. Sugestão: pedir as autorizações agora, em paralelo às quatro primeiras etapas (fundacao, modelo-de-conteudo, paginas-base e projetos).
2. **Vazamento em capturas e histórico.** Mitigado por repositório privado até a publicacao e pela checklist da seção 10.
3. **Lighthouse ≥ 90 no celular** com Next.js: exige disciplina com JS no cliente e imagens. Avaliado na 001 (CI) e fechado na etapa seo-a11y-desempenho. Se não fechar, Astro volta a ser opção via nova decisão.
4. **Conteúdo sem data confirmada** fica de fora (regra de curadoria), o que pode esvaziar a seção de secundários.
5. **Tratamento de IA no texto de Sobre** (Q-007 do briefing; Q-006 na constitution) tem que ser resolvido antes da etapa paginas-base.

## 8. Referências externas

Nenhuma consultada: as decisões vieram do briefing e das respostas do dono, e a busca na web não foi necessária.

## 9. Próximos passos

1. Revisar este arquivo e o `discovery.json` uma última vez.
2. Validar: `sddkit discover --check discovery.json` (já passou: 11 decisões, 5 com ADR, 9 etapas).
3. Instalar: `sddkit init . --provider claude --provider kilo --provider copilot --language pt-BR --docs --edd --discovery discovery.json`. O estado inicial será `DECIDING`.
