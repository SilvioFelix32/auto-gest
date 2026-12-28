# Logger e correlation id

Data: 2026-12-28. Status: regra de implementação, ainda sem código.

Vale para o frontend e para o backend. Os dois lados usam uma classe única, `AppLogger`. Módulo de negócio não formata log por conta própria.

## Formato obrigatório

```text
[correlationId=<uuid>] ClasseOuModulo.funcao() - mensagem objetiva
```

Exemplo de forma, vindo do pedido original:

```text
[correlationId=…] ResultsBO.publishResults() - Lote publicado no Kafka
```

Exemplo no AutoGest:

```text
[correlationId=3f1c2a40-7b6e-4d1a-9c2e-0a6b5d4e8f10] RegisterFuel.execute() - Abastecimento gravado
```

Regras da linha:

- Um único par de colchetes, com a chave `correlationId`.
- O segundo campo é `Classe.funcao()`, com os parênteses.
- A mensagem vem depois de ` - ` e diz o resultado, sem despejar payload.
- A classe chama o logger com o próprio nome e o nome da função. O logger monta a linha. Quem chama não concatena o prefixo.

`AppLogger` expõe pelo menos `info`, `warn` e `error`. O formato dos três é o mesmo.

## O que não entra no log

Senha, hash, access token, refresh token, valor do cookie, cabeçalho `Authorization` e corpo cru de credencial. Id de veículo e id de usuário podem entrar quando a mensagem ficar ambígua sem eles.

## Um id por operação, preso à sessão

O `correlationId` identifica uma operação, do clique até o banco. Ele não é o id da sessão. Usar o mesmo UUID a sessão inteira misturaria login, abastecimento e dashboard num rastro só.

1. Cada chamada do frontend gera um UUID novo e envia em `X-Correlation-Id`.
2. Com usuário autenticado, a mesma chamada envia `X-Session-Id`. Esse valor é o `sessionId` da família do refresh, estável até o logout ou até a revogação da família.
3. Login e cadastro devolvem `accessToken` e `sessionId`. O refresh segue só no cookie `HttpOnly`. O `sessionId` fica em `sessionStorage`, na chave `autogest.sessionId`. O access token fica só em memória.
4. No reload, `POST /auth/refresh` devolve o `sessionId` da família ainda válida. O correlation id dessa chamada é outro UUID.
5. Logout limpa memória e `sessionStorage`, e revoga o refresh.
6. Sem sessão, o frontend manda só o `X-Correlation-Id` da tentativa.

O primeiro log da requisição, no middleware, inclui o `sessionId` na mensagem quando o cabeçalho existe: `Sessão <uuid> associada`. As linhas seguintes da mesma operação repetem o `correlationId`, e a sessão se recupera por essa primeira linha. O colchete obrigatório não ganha um segundo campo.

## Quando o backend gera o id

Se a operação não chegou de uma chamada explícita do frontend, o ponto de entrada gera um UUID e o coloca no contexto antes de qualquer log ou acesso ao banco. Casos previstos:

- geração preguiçosa não dispara sozinha: ela roda dentro de uma requisição e herda o id do frontend;
- health check interno, seed e um futuro agendador externo geram o próprio id;
- cabeçalho ausente, vazio ou que não seja UUID. O backend descarta o valor e gera outro. Isso impede lixo e quebra de linha no log.

O id gerado no servidor segue o mesmo caminho do id recebido: contexto da requisição, casos de uso, repositórios, transação e logger.

## Propagação

No backend, um middleware lê `X-Correlation-Id` e `X-Session-Id`, valida os dois como UUID e grava o par em `AsyncLocalStorage`. Cabeçalho de sessão inválido é descartado; a operação segue com o correlation id. Guards, controllers, casos de uso, ports e o Prisma daquela execução leem o contexto. Função assíncrona disparada ali dentro continua no mesmo armazenamento.

O logger, se for chamado sem contexto, gera um UUID, fixa esse valor no armazenamento da execução atual e registra a linha. O objetivo é não emitir log sem `correlationId`. O ponto de entrada continua obrigado a abrir o contexto, para um único fluxo não ganhar vários ids.

No frontend, só `ApiClient` adiciona o cabeçalho. Tela não chama `fetch` direto.

## Onde a classe mora

- Backend: `backend/src/common/logging/app-logger.ts`, módulo global.
- Frontend: `frontend/src/lib/logger.ts`.

As tarefas que introduzem essas classes são a fase 01 de cada aplicação.
