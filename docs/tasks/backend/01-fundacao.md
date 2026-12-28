# Backend 01 — Fundação, logger e correlation id

Status: não iniciada. Depende de: nada.

## Objetivo

Subir o NestJS 12 com a árvore da Clean Architecture enxuta e com o log obrigatório, antes de banco e de regra de veículo.

## Decisões que amarram

D1, D5 e D12. Pacotes do Nest em 12.7.6. Sem Prisma nesta fase.

## Entregas

- `backend/package.json` independente, com scripts `start`, `start:dev`, `build`, `test` e `lint`.
- Pastas `src/common`, `src/config`, `src/database` e `src/modules/{auth,users,vehicles,mileage,maintenance,expenses,recurring-expenses,fuel,dashboard}`.
- Em cada módulo de negócio, as pastas `domain`, `application`, `infrastructure` e `interface`, mais `<modulo>.module.ts`. Módulos vazios de regra não expõem endpoint fictício.
- `AppLogger` em `src/common/logging/app-logger.ts`, módulo global.
- `CorrelationMiddleware` e `AsyncLocalStorage`. Cabeçalhos `X-Correlation-Id` e `X-Session-Id`. UUID inválido no correlation id é descartado e outro é gerado. `X-Session-Id` inválido é ignorado. O primeiro log da requisição cita a sessão na mensagem quando ela existe.
- Teste unitário do formato: `[correlationId=<uuid>] Classe.funcao() - mensagem`.
- Teste do middleware: header válido é preservado; header ausente gera UUID.

## Fora de escopo

Auth, Prisma, Docker, Swagger e qualquer CRUD.

## Aceite

`npm test`, `npm run lint` e `npm run build` passam em `backend/`. O processo sobe e encerra sem chamar regra de negócio inexistente.
