---
name: medir-desempenho
description: "Protocolo para critérios de aceite que dependem de medição instável (Lighthouse, tempo de resposta, teste intermitente). Use quando o desempenho do Lighthouse reprovar no `npm run verify`, antes de fechar etapa com critério de desempenho, e quando o dono disser 'medir desempenho', 'o Lighthouse falhou' ou 'testar no celular'."
---

# Medir desempenho

A medida depende do código e também de quem mede. Antes de dizer que o código piorou, confira quem mediu.

**Situação:** executado em 2026-12-28, no computador e em um aparelho Android 14. Antes de reiniciar o computador, ele media de 540 a 900 e reprovava; depois, de 1.820 a 2.775, e passou.

## 1. Três resultados, não dois

| Resultado | Quando | No `todo.md` e no `evals.md` |
|---|---|---|
| Passou | máquina calibrada e mediana no mínimo ou acima | `[x]` |
| Falhou | máquina calibrada e mediana abaixo do mínimo, repetindo | `[!]`, com o motivo |
| Inconclusivo | máquina fora da calibração | continua `[ ]`, com os números |

Regras fixas:

- Não baixar o mínimo nem tirar página da lista para passar.
- Não repetir até sair uma rodada verde e registrar só ela. Registre todas.

## 2. Calibrar quem mede

```text
npm run test:lighthouse
node .claude/skills/medir-desempenho/resumo.mjs .lighthouseci
```

O Lighthouse grava em cada relatório o `benchmarkIndex`, a velocidade da máquina naquela rodada. Neste computador, as rodadas com nota boa ficaram, em geral, entre 950 e 1.590, e as reprovadas em várias páginas, entre 540 e 900. Com mediana abaixo de 900, trate o resultado como **inconclusivo**. O corte é inicial, tirado de um dia e de uma máquina: ajuste com mais medições.

Se der inconclusivo, reinicie o computador, espere a CPU ficar abaixo de 30% e meça de novo. No aparelho, o `benchmarkIndex` é o do celular (cerca de 610 a 680 no testado) e o corte de 900 não se aplica.

Antes de medir: carregador ligado e computador parado.

## 3. Separar ruído de problema

- **TBT alto em páginas que mudam de uma rodada para outra:** ruído da máquina.
- **A mesma página e a mesma métrica ruins em toda rodada calibrada:** problema da página. Abra o relatório e veja qual elemento e qual fase.
- **Dúvida se a mudança piorou:** meça o commit anterior na mesma sessão, em outro `git worktree`.
- **Site publicado:** `LH_BASE_URL=<endereço> npm run test:lighthouse`. O servidor é outro (compressão e HTTP), então não compare direto com o local.

## 4. Em um aparelho Android

O celular executa a página, e o computador só serve os arquivos e calcula a nota. O resultado é evidência extra: o critério da spec usa o perfil simulado, e trocar isso pede emenda.

O dono faz antes: ativa a depuração USB, conecta o cabo, aceita o computador na tela do celular e fecha as abas pessoais do Chrome (a porta de depuração as expõe ao computador).

Se o dono for sair, peça a autorização dele para mudar a tela. **Anote os valores atuais antes** e restaure ao terminar, mesmo que o teste falhe. Ele fica ciente de que o aparelho permanece desbloqueado.

```text
adb shell settings get system screen_off_timeout
adb shell settings get global stay_on_while_plugged_in
adb shell svc power stayon usb
adb shell settings put system screen_off_timeout 1800000
```

Isso não destrava um aparelho já bloqueado.

```text
adb devices                      (precisa listar o aparelho como "device")
npm run build
npm start                        (serve out/ na porta 3000, em outro terminal)
adb reverse tcp:3000 tcp:3000
adb shell am start -a android.intent.action.VIEW -d http://localhost:3000/pt/ com.android.chrome
adb shell "cat /proc/net/unix | grep devtools"
adb forward tcp:9222 localabstract:<nome que apareceu>
```

O nome da porta pode vir com sufixo (`chrome_devtools_remote_20662`): use o nome exato, sem o `@`.

Para cada página, 3 vezes, mudando o número do arquivo:

```text
npx lighthouse http://localhost:3000/pt/projetos/ --port=9222 --form-factor=mobile --screenEmulation.disabled --no-emulated-user-agent --throttling.cpuSlowdownMultiplier=1 --only-categories=performance --output=json --output-path=.lighthouseci/aparelho/lhr-projetos-1.json
node .claude/skills/medir-desempenho/resumo.mjs .lighthouseci/aparelho
```

Ao terminar:

```text
adb forward --remove tcp:9222
adb reverse --remove tcp:3000
adb shell settings put global stay_on_while_plugged_in <valor anotado>
adb shell settings put system screen_off_timeout <valor anotado>
```

Depois, pare o `npm start` e lembre o dono de desativar a depuração USB.

A tela do aparelho tem outro tamanho que a simulada, e o maior elemento da página pode ser outro. Compare `lcp-breakdown-insight` nos dois relatórios antes de comparar o LCP.

## 5. Registrar

No `todo.md` da etapa ativa: onde foi medido (computador, aparelho ou site publicado), `benchmarkIndex`, nota por página, mínimo e o resultado da tabela da seção 1.
