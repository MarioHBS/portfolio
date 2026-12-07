# Lentes e gatilhos de auditoria — Portfólio

## Extra lenses

- Paridade entre idiomas (pt-BR, en e eo): todo texto novo está em messages/ ou content/ nos três idiomas, com as mesmas chaves e campos (§2, D-002, D-003) e o mesmo sentido? O que o teste de chaves não cobre tem critério próprio?
- Modo conservador (D-012): cada rota, link, destaque e asset novo tem comportamento definido nos builds normal e conservador, com teste? O que continua acessível por URL em public/ está registrado como limitação?
- Dados pessoais: página, metadado, sitemap, captura ou PDF de currículo expõe e-mail em claro, telefone, endereço ou dado de terceiros (D-008)?
- Sigilo de clientes: todo projeto, texto e imagem de cliente tem autorização confirmada pelo dono e não mostra dado sensível, nem no histórico do Git (D-009)?
- Veracidade: toda afirmação, data, tecnologia e número publicado está confirmado pelo dono? Dado não confirmado é omitido, nunca estimado.
- Terceiros: entrou script, fonte, pedido de rede, cookie ou host externo fora da lista permitida (§2, D-011)? Todo link externo tem rel="noopener noreferrer"?
- Acessibilidade: cada tela nova tem critério verificável de teclado, foco, nome acessível, largura de 360 px, prefers-reduced-motion e contraste WCAG 2.2 AA nos dois temas? O teste de tokens cobre só pares de cor.
- Desempenho: a spec diz quem mede o Lighthouse (≥ 90 nas quatro categorias, celular), em que URL e com qual perfil? Medição local não prova cabeçalhos nem compressão da Vercel.
- CSP e cabeçalhos: cada diretiva está nomeada, compatível com os scripts inline do export estático, e é medida no deploy, não só lida em arquivo?
- Export estático: a spec depende de recurso de servidor (middleware, cabeçalhos no Next, otimização de imagem, rota dinâmica sem parâmetros no build)? A API do Next usada foi conferida em node_modules/next/dist/docs/?
- Ações externas (§8): toda tarefa externa traz o passo exato, o efeito real conhecido, o que fica público e a reversão, e registra a evidência no todo.md? Faltando um item, é BLOCKER.
- Verificador do que o auditor não alcança (hand-off obrigatório, nunca "verificado" só por arquivo). Vercel: Mário autoriza e confere no painel; o executor mede com curl -sI. Lighthouse (CI bloqueado na conta do GitHub): o executor roda local sobre o build e Mário confere. DNS: Mário altera; o executor consulta com Resolve-DnsName. A evidência vai para o todo.md. Não medido: se curl -sI num deploy com Deployment Protection mostra os cabeçalhos da aplicação.

## Triggers

- `next.config.ts`
- `package.json`
- `.github/workflows/**`
- `scripts/**`
- `src/content/**`
- `src/i18n/**`
- `content/**`
- `public/**`
- Ação externa do §8 (deploy, configuração ou proteção na Vercel, push, visibilidade de repositório, DNS).
- Criação ou mudança de vercel.json (o arquivo ainda não existe).
- Decisão que outras etapas vão herdar.
- Premissa ainda não medida sobre sistema externo.
