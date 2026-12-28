# Propostas de melhoria do kit

Atritos sentidos ao usar o kit SDD neste projeto. Observados em 2026-11-26, 2026-11-27,
2026-12-20 e 2026-12-21. IP-001 a IP-008 foram conferidas em 2026-11-27 contra o `sdd-cli` v4.10.0
(`main`, `cddba2b`); **IP-009 a IP-012 não foram conferidas contra o código do `sdd-cli`** (o
checkout não estava nesta máquina), por isso estão como `proposta`. Os caminhos `src/...` são do
repositório do `sdd-cli`.

## IP-001 — `fix --dry-run` diz qual arquivo mudaria, mas não mostra a mudança

- **Data:** 2026-11-27
- **Status:** aberta
- **Fase afetada:** manutenção do kit (`fix --weight`)
- **O que aconteceu:** `sddkit fix --weight --dry-run` imprimiu só
  `would fix weight_column: .sdd/constitution.md`. Para aprovar a mudança em um arquivo do dono é
  preciso ver o que entra.
- **Esperado:** o diff, ou ao menos as linhas das tabelas antes e depois.
- **No código:** `src/sdd_cli/cli.py:1706-1724` já calcula `new_text` antes de decidir se grava;
  a saída (linha 1769) usa só `kind` e `path`.
- **Solução provável:** com `--dry-run`, imprimir um diff unificado para os reparos que reescrevem
  arquivo do dono (`--weight`, `--links`, `--slim`).

## IP-002 — `abs_file_links` acusa texto entre crases e sugere um comando que não faz nada

- **Data:** 2026-11-27
- **Status:** aberta
- **Fase afetada:** `doctor`
- **O que aconteceu:** a constituição tem, em um comentário de orientação do modelo, a palavra
  `file:///` entre crases, para proibir o uso. O `doctor` avisa `abs_file_links` e indica
  `sddkit fix --links`. Esse comando não encontra o que reparar, então o aviso não sai nunca sem
  editar o texto à mão.
- **Esperado:** ignorar código entre crases e `file:///` sem destino.
- **No código:** `src/sdd_cli/cli.py:1219` procura a substring `file:///` na linha inteira;
  `_FILE_LINK_RE` (linha 1455), usada pelo `fix`, exige ao menos um caractere de destino.
- **Reprodução:** `sddkit fix --links --dry-run` sobre uma cópia da constituição responde
  `clean — nothing deterministic to repair`.
- **Solução provável:** o `doctor` usar o mesmo critério do `fix` (`_FILE_LINK_RE`) e pular
  trechos entre crases.

## IP-003 — `accent-loss` não mostra a linha por padrão e acusa regex em código

- **Data:** 2026-11-27
- **Status:** aberta
- **Fase afetada:** `doctor`
- **O que aconteceu:** o `doctor` informou arquivo e contagem (1 ocorrência), sem linha. O agente
  procurou o `?` à mão, apontou o caractere errado (um cabeçalho de coluna que termina em
  interrogação) e deu o aviso por analisado. `doctor --all` mostra que a ocorrência é outra:
  linha 178, coluna 75, o quantificador opcional de uma expressão regular de extensões de imagem,
  escrita entre crases. Citar o trecho neste arquivo disparou o mesmo aviso.
- **Esperado:** `arquivo:linha` na saída padrão, ou a indicação de `doctor --all`; trechos de
  código fora da detecção.
- **No código:** `src/sdd_cli/cli.py:965-980`: linha e trecho só saem com `--all`, e a dica
  sobre `--all` só aparece quando há mais de 20 arquivos. A detecção está em
  `src/sdd_cli/_mojibake.py`.
- **Solução provável:** mostrar a dica de `--all` sempre que houver ocorrência (ou imprimir a
  linha direto quando forem poucas) e ignorar código entre crases.

## IP-004 — o resumo final do `doctor` conta menos avisos do que os mostrados

- **Data:** 2026-11-27
- **Status:** aberta
- **Fase afetada:** `doctor`
- **O que aconteceu:** com dois avisos na tela (`accent-loss` e `abs_file_links`), o fecho disse
  `1 kind(s) of finding to review`.
- **Esperado:** contar os dois, ou dizer o que o número conta.
- **No código:** `src/sdd_cli/cli.py:1056-1058` conta só os avisos do bloco `findings`; os
  códigos de `_DOCTOR_PRINTED_ABOVE` (linha 1064), entre eles `mojibake_v1`, ficam de fora. Pela
  leitura, os avisos de higiene entram na condição, mas não no número, que pode sair 0 (não
  reproduzido).
- **Solução provável:** contar todos os tipos de aviso impressos.

## IP-005 — `audit.md` identifica as lentes só pelo número

- **Data:** 2026-11-27
- **Status:** aberta
- **Fase afetada:** auditoria de travamento (`sdd-audit`)
- **O que aconteceu:** ao levantar quais lentes renderam nas etapas 001 a 003, a coluna `Lens`
  tinha só números; foi preciso cruzar cada um com a skill.
- **Esperado:** número e nome na mesma célula, por exemplo `3 <nome da lente>`.
- **No código:** `src/sdd_cli/content/sdd/templates/audit.template.md:15-17` e a seção `Record`
  de `src/sdd_cli/content/sdd/skills/sdd-audit/SKILL.md`.
- **Solução provável:** mudar o exemplo do modelo e o texto da skill; conferir que as checagens do
  `doctor` sobre `audit.md` aceitam a célula com nome.

## IP-006 — `audit-lenses.md` não tem lugar para os verificadores

- **Data:** 2026-11-27
- **Status:** aberta
- **Fase afetada:** auditoria de travamento (`sdd-audit`)
- **O que aconteceu:** o projeto precisava registrar quem verifica o que o auditor não alcança
  (deploy, medição em ambiente publicado, DNS) e como. O formato só tem `## Extra lenses` e
  `## Triggers`; o registro entrou como se fosse uma lente.
- **Esperado:** uma seção própria, que o auditor leia ao nomear o verificador no relatório.
- **No código:** `src/sdd_cli/content/sdd/skills/sdd-audit/SKILL.md`, seção "Project lenses and
  triggers"; o `doctor` só lê `## Triggers` (`src/sdd_cli/_index_checks.py:251`).
- **Solução provável:** seção opcional `## Verifiers` na skill e no agente de auditoria.

## IP-007 — `hooks install` não permite escolher o hook

- **Data:** 2026-11-27
- **Status:** aberta
- **Fase afetada:** hooks
- **O que aconteceu:** o projeto tem trilhas desligadas e só o `post-edit` tinha utilidade. A
  instalação registrou também o `pre-edit`, que roda a cada edição e, sem trilha ativa, não tem
  o que dizer.
- **Esperado:** escolher quais hooks instalar, ou pular o `pre-edit` quando as trilhas estão
  desligadas.
- **No código:** `src/sdd_cli/cli.py:4184-4193` (opções `--local`, `--dry-run` e `--json`);
  `src/sdd_cli/_hooks.py:209` instala todos os de `EVENTS`.
- **Solução provável:** opção `--only pre-edit|post-edit` (repetível); `status` deixa de exigir os
  dois para dizer que há instalação.

## IP-008 — a versão no atalho global da skill `sdd` parece defasada

- **Data:** 2026-11-27
- **Status:** proposta
- **Fase afetada:** `update` e skill global
- **O que aconteceu:** o atalho global traz `<!-- sddkit-shim: v4.8.0 -->` com o projeto e o CLI
  na v4.10.0, e foi lido como atalho desatualizado.
- **Conferido:** não é defeito. O arquivo instalado é igual ao do pacote 4.10.0 (comparação sem
  CR), e a marca é a versão em que o texto do atalho mudou pela última vez. O `doctor` compara as
  duas marcas e, corretamente, não avisa.
- **Esperado:** que a marca não pareça ser a versão do kit.
- **No código:** `src/sdd_cli/cli.py:3419-3446` e
  `src/sdd_cli/content/shims/claude-global-skill.md:11`.
- **Solução provável:** uma frase junto da marca ("versão da última mudança deste atalho, não do
  kit"). Prioridade baixa; descartar também é uma saída aceitável.

## IP-009 — `acao-externa` só dispara depois da autorização e não diz se vale para outro repositório

- **Data:** 2026-12-20
- **Status:** proposta
- **Fase afetada:** ações externas (skill de projeto `acao-externa` e §8 da constituição; não é do
  `sdd-cli`)
- **O que aconteceu:** ao publicar o README de outro repositório do dono (um app Flutter), o agente
  propôs o push, recebeu "pode publicar" e só então carregou a skill. Os itens "o que fica
  público" e "reversão" foram escritos **depois** da autorização, não antes. Nada além do
  autorizado foi publicado. A descrição da skill dispara com as palavras do dono ("publica",
  "sobe", "faz o push"), não quando o agente vai propor a ação. A §8 e a skill falam do portfólio:
  não dizem se um push em outro repositório entra, e "registre no `todo.md` da etapa ativa" não
  tem lugar quando a ação não pertence a nenhuma tarefa (aqui, a etapa ativa era a 010).
- **Esperado:** a skill disparar também quando o agente for propor push, deploy ou mudança de
  visibilidade; dizer se vale para outros repositórios; dizer onde registrar quando não há tarefa
  correspondente.
- **No código:** não conferido (o texto está em `.claude/skills/acao-externa/SKILL.md` e na §8 do
  projeto).
- **Solução provável:** ampliar a descrição da skill ("antes de pedir autorização para qualquer
  ação externa") e acrescentar à §8 uma linha sobre outros repositórios e sobre o registro fora de
  tarefa (por exemplo, o `CHANGELOG.md`).

## IP-010 — backlog, spec e verificação supõem um único repositório

- **Data:** 2026-12-21
- **Status:** proposta
- **Fase afetada:** roadmap, `sdd-specify` e `sdd-implement`
- **O que aconteceu:** a etapa `placar-limitacoes` corrige um app que vive em outro repositório.
  Os `Footprints` não existem neste repositório, a verificação padrão do projeto (`npm run verify`,
  §7 e D-010) não se aplica, e não há campo para dizer onde o trabalho acontece nem como
  verificá-lo. A seção do backlog precisou carregar isso em texto livre no `Context`.
- **Esperado:** campo opcional `Target repo` e um comando de verificação na seção do backlog e na
  spec.
- **No código:** não conferido.
- **Solução provável:** `sdd-specify` pedir a verificação do alvo quando o campo existir, e
  `doctor` e `sddkit track check` não tratarem como erro um footprint de outro repositório.

## IP-011 — o modelo de backlog não traz `Origin` nem `Footprints`, que o projeto usa

- **Data:** 2026-12-21
- **Status:** proposta
- **Fase afetada:** roadmap (`templates/backlog.template.md`)
- **O que aconteceu:** o modelo tem só `Context` e `Tasks`; as seções reais do backlog do projeto
  usam `Origin`, `Context` e `Footprints`. Ao criar a seção nova, a referência foi o backlog do
  projeto, não o modelo.
- **Esperado:** o modelo trazer `Origin` e `Footprints` (e dizer onde mora o `Weight`, que hoje
  fica na fila), ou a skill dizer que esses campos não existem.
- **No código:** não conferido (o arquivo do projeto é `.sdd/templates/backlog.template.md`).
- **Solução provável:** acrescentar os campos ao modelo, marcados como opcionais.

## IP-012 — acrescentar uma etapa provisória exige editar cinco lugares à mão

- **Data:** 2026-12-21
- **Status:** proposta
- **Fase afetada:** roadmap
- **O que aconteceu:** uma etapa nova mexe na fila da §5, na tabela do `roadmap.md`, nas contagens
  do Summary (Pending e Total, feitas à mão), na seção do backlog e no `CHANGELOG.md`. As linhas da
  §5 do projeto também não trazem o `See backlog.md#slug` que as do `roadmap.md` trazem (010,
  dominio-proprio e vitrine-dinamica), embora o modelo do backlog o peça.
- **Esperado:** um comando que escreva os lugares de forma coerente, e o `doctor` conferir as
  contagens do Summary e o ponteiro.
- **No código:** não conferido.
- **Solução provável:** por exemplo `sddkit roadmap add <slug> --after <slug> --note "..."`.

## IP-013 — critério que depende de medição instável só tem "passou" ou "não passou"

- **Data:** 2026-12-28
- **Status:** proposta
- **Fase afetada:** `sdd-specify` (evals) e `sdd-close`; skill `sdd-qa`
- **O que aconteceu:** na etapa 011, que só mudou textos, o desempenho do Lighthouse reprovou em
  várias rodadas, em páginas diferentes a cada vez, com o índice de velocidade da máquina variando
  de 540 a 1.590. Em `/en/`, sem mudança nenhuma, o tempo travado foi de 0,2 s a 3 s. O kit só
  oferece `[x]`, `[!]` e `[-]`: nada distingue "o código piorou" de "o medidor não estava em
  condição de medir", e a saída fácil é repetir até passar.
- **Esperado:** o kit dizer como tratar esse tipo de critério: a spec declara quem mede, em que
  perfil e como calibrar o medidor; existe o resultado "inconclusivo", que não fecha o item; todas
  as rodadas ficam registradas; o mínimo não muda para passar.
- **No código:** não conferido.
- **Solução provável:** uma seção na skill `sdd-qa` (ou uma skill própria) e um campo opcional no
  modelo de evals. Exemplo neste projeto: `.claude/skills/medir-desempenho/SKILL.md`, que também
  cobre a medição em aparelho Android (executada em 2026-12-28). Depois de reiniciar o computador,
  a mesma suíte passou: o medidor era o problema nas outras páginas. Vale além do Lighthouse:
  tempo de resposta, teste intermitente e qualquer limite numérico.
