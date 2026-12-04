# Perguntas ao dono — Stage 005: conteudo-destaques

Responda abaixo de cada pergunta, depois de "R:". Cada uma tem um **padrão**: escreva só "ok" para aceitá-lo. O que não tiver fonte nem resposta fica fora do site. Não escreva dado de terceiros nas respostas.

## Fiado

- **F-01.** O currículo diz Android/Java → Compose → Flutter, mas o repositório não tem nenhum app em Java. Existiu essa versão? Padrão: contar a história pela evidência (Flutter 2022–2023, Kotlin/Compose 2023–2025, Flutter 2026).
  - R: ok (não existiu versão em Java; contar pela evidência).
- **F-02.** Suas anotações dizem "publiquei" em 2022; o projeto não registra publicação em loja. Alguma versão foi distribuída a alguém? Há uso hoje? Padrão: não afirmar.
  - R: Sim, foi distribuída em 2022 para teste com uma pessoa conhecida (informal, sem loja). Uso hoje: não afirmar.
- **F-03.** Por que a v1 parou em 2023, por que a v2 voltou ao Flutter, e por que trocou SQLite por Hive e Cloudinary por Firebase Storage? Que alternativas avaliou? Padrão: o que não for respondido não aparece.
  - R: tinha parado por conta de conflitos de bibliotecas e a versão estava em teste com uma pessoa em um comércio pequeno. Tentei ir para Compose, porém o visual e as funcionalidades não eram fornecidas do mesmo jeito, então voltei para Flutter. Troquei SQLite por Hive e Cloudinary por Firebase Storage por conta de limitações de cada uma das bibliotecas, que não atendiam às necessidades do projeto. (Confirmado em 2026-12-03: a pessoa que testou deu a ideia do app e foi só testadora; o Hive era instável e fraco em relações complexas; a v1 não tinha sincronização online porque ela não queria; o teste foi com uma pessoa; na v2 o Firebase passou a servir ao modo Nuvem.)
- **F-04.** O modo Nuvem funciona hoje? Padrão: dizer que existe e que fica fora dos testes automatizados.
  - R: Funciona, mas sem teste recente. Escrever "funcionava na última verificação", sem data; fora dos testes automatizados.
- **F-05.** As capturas saíram de código ainda sem commit (com correções visuais). Podem ser usadas? Padrão: sim.
  - R: ok (sim).
- **F-06.** Tipo `produto` ou `cliente` (o currículo diz que foi feito para um comércio específico)? Padrão: `produto`.
  - R: ok (`produto`).
- **F-07.** O que faria diferente hoje no Fiado?
  - R: A parte de funcionalidade já está no plano de melhorias, mas a principal mudança seria a implementação de testes automatizados para o modo Nuvem, garantindo que todas as funcionalidades estejam funcionando corretamente e evitando regressões futuras. Além disso, consideraria uma revisão na arquitetura do código para facilitar futuras manutenções e atualizações.

## Hub de Gestão de Projetos

- **H-01.** A verificação em duas etapas já está em produção? A etapa dela consta aberta. Padrão: "implementada e testada".
  - R: Ainda não está pronta. Não listar como entregue.
- **H-02.** Posso dizer que a base está no ar desde 07/11/2026, sem mostrar o endereço? Padrão: sim.
  - R: Não. Não citar que está no ar nem a data.
- **H-03.** As capturas de 10/11/2026 ainda representam o sistema? Padrão: sim.
  - R: ok (sim).
- **H-04.** O que faria diferente hoje no Hub?
  - R: nada, ainda em desenvolvimento.

## sddkit

- **S-01.** Área do filtro: `dados-ia` ou `backend-dados`? Padrão: `dados-ia`.
  - R: ok (`dados-ia`).
- **S-02.** O README do repositório público diz que a versão mais recente é a 4.2.1, mas há tag até a 4.10.0. Você corrige no repositório antes de o site apontar para ele? Padrão: o texto do site não cita número de versão.
  - R: ok (o texto do site não cita número de versão).
- **S-03.** Alguém além de você usa a ferramenta? Padrão: não afirmar.
  - R: não, só eu uso.
- **S-04.** Por que criou a ferramenta, e que alternativas descartou (além de "CLI simples, raciocínio no agente" e "Python, não npm")?
  - R: O kit veio da ideia de outro SDD já existente; criei o meu, com mais funcionalidades, comandos e processos, para chegar a um resultado mais preciso. Usei Python para facilitar o uso local; ainda posso considerar publicar no npm.
- **S-05.** O que faria diferente hoje no sddkit?
  - R: olhe as melhorias que estão no backlog do repositório, que são as mesmas que eu faria diferente hoje.

## App 60+ Conexão Babaçu

- **A-01.** Tipo `produto` ou `cliente`? O projeto veio do edital Centelha II: foi feito para a Editora Biló ou outra organização? Posso nomeá-la? Padrão: `produto`, citando só o edital.
  - R: Foi feito para o edital, mas fui eu quem desenvolveu. Não foi feito patenteamento, até onde sei. (Tipo `produto`, citando só o edital.)
- **A-02.** O edital é o de 2021/2022 (como no currículo) e o desenvolvimento, 2023–2024? Há commits de manutenção até 09/2026. Padrão: período 2023–2024.
  - R: ok (2023–2024).
- **A-03.** O app foi testado ou usado por alunos? Padrão: não afirmar.
  - R: Só foi testado por poucos alunos focando em usabilidade, mas não foi testado a efetividade pedagógica e nem se um professor conseguiria usar como ferramenta auxiliar.
- **A-04.** Por que Flutter, `flutter_modular` e conteúdo local no código? Que alternativas avaliou?
  - R: Usei Flutter por sua capacidade de criar aplicativos nativos para múltiplas plataformas com um único código. `flutter_modular` foi escolhido para facilitar a organização e manutenção do código. O conteúdo local no código foi utilizado para garantir que os dados estejam disponíveis offline e também porque o produto estava na fase de testes iniciais, quanto menos dependências externas melhor.
- **A-05.** O que faria diferente hoje no App 60+?
  - R: olhe as melhorias que estão no backlog do repositório, que são as mesmas que eu faria diferente hoje.

## Antologias Biló

- **B-01.** O que faria diferente hoje no Biló? (Os fatos vêm da sessão do `prompt-bilo.md`.)
  - R: olhe as melhorias que estão no backlog do repositório, que são as mesmas que eu faria diferente hoje.

## Linha do tempo e stack

- **T-01.** Os cinco textos da spec §4.7 estão corretos? Em especial a entrada 4, "projetos próprios e freelas", que não estava no backlog e fecha o intervalo de 2018 a 2022 em diante. Padrão: como está.
  - R: ok (como está, inclusive a entrada 4).
- **T-02.** A dissertação do orientador diz que o honeypot foi o primeiro em nível de aplicação no Android. Incluir? Padrão: não.
  - R: Incluir, atribuído à dissertação do orientador.
- **T-03.** O texto do cargo de CTO (entrada 5) já pode ser mostrado à empresa? Informe aqui quando tiver mostrado. Padrão: fica fora até lá.
  - R: Já mostrei à empresa; pode entrar.
- **T-04.** A lista de tecnologias da spec §4.8 está certa? Falta ou sobra algo? Padrão: como está.
  - R: ok (como está).

## Todos os projetos

- **G-01.** Em algum deles houve colaboração de outra pessoa? Padrão: desenvolvedor único.
  - R: No App 60+ houve contribuição externa: foi contratado um designer. Nos demais, desenvolvedor único.

## Respostas da implementação (2026-12-04)

- **T-03 (detalhe).** Qual texto da entrada 5 a empresa viu, e o inglês também?
  - R: o texto proposto na spec §4.7, em pt e em en.
- **T-02 (confirmação).** O honeypot da entrada 1 é o HoneypotLabsac da dissertação (UFMA, 2012)?
  - R: sim, é o mesmo.
- **F-02 (detalhe).** O teste informal do Fiado foi até 2023 ou só em 2022?
  - R: foi até meados de 2025. O texto diz "de 2022 até meados de 2025".
- **F-06 (detalhe).** A frase "a intenção é torná-lo um produto mais amplo, para outras pessoas" é sua?
  - R: sim, é minha.
- **A-05 (confirmação).** O `TODO.md` do App 60+ é o backlog das "melhorias que eu faria diferente hoje"?
  - R: sim, é o `TODO.md` (2026-12-04). A 7ª seção cita só as melhorias de qualidade, em termos gerais.
- **Biló, ficha §7 (respostas de 2026-12-04).** Cobrança, marca, colaboração, produção e 7ª seção.
  - R: (1) mostrar o valor não quer dizer cobrar no envio; manter as capturas, que o texto já avisa serem de exemplo. (2) A identidade visual e as telas foram feitas pelo dono, com o Claude Design; o texto segue só com "contratado para site, sistema e identidade visual", sem citar IA (§4.2). (3) Único desenvolvedor. (4) O endereço está no ar. (5) A 7ª seção em áreas gerais serve.
