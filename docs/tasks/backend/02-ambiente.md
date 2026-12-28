# Backend 02 — Ambiente, Docker e health check

Status: não iniciada. Depende de: backend 01.

## Objetivo

Rodar a API e o PostgreSQL local sem acoplar o código a Render ou Aiven.

## Decisões que amarram

D9 e D10. Disco da API não guarda dado de negócio.

## Entregas

- `backend/Dockerfile` e `backend/.env.example` com `PORT`, `DATABASE_URL`, `CORS_ORIGINS`, `NODE_ENV`.
- `docker-compose.yml` na raiz com PostgreSQL e a API. A URL do banco aponta para o serviço do Compose.
- `GET /health` consulta o banco com `SELECT 1` e responde 503 quando a conexão falha. A consulta usa timeout curto e não segura o processo em loop infinito.
- Log do health pelo `AppLogger`, com correlation id gerado na entrada, porque essa chamada pode não vir do frontend.
- Nova tentativa de conexão na subida, com limite, para aguentar o Postgres ainda iniciando.

## Fora de escopo

Schema Prisma, usuário de privilégio mínimo (entra na fase 03) e frontend.

## Aceite

`docker compose up` sobe os dois serviços. `/health` responde 200 com o banco no ar e 503 com o banco parado. Nenhum arquivo de usuário é escrito no container.
