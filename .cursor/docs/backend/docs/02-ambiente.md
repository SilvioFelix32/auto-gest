# Backend 02 — Ambiente, Docker e health check

> **Data:** 2026-12-28  
> **Autor:** Engineering Team  
> **Status:** Published

---

## Objetivo

Permitir rodar a API e o PostgreSQL localmente via Docker Compose, sem acoplar o código a Render ou Aiven. O health check expõe se o banco está acessível, com timeout curto e log padronizado.

---

## Visão funcional

- Desenvolvedores sobem Postgres e API com `docker compose up` na raiz do repositório (Postgres só na rede interna do Compose, para não disputar a porta 5432 do host).
- `GET /health` responde 200 quando o banco responde a `SELECT 1`, e 503 quando não.
- Na subida, a API tenta conectar ao Postgres várias vezes antes de aceitar tráfego lento do container.
- CORS da API é configurável por variável de ambiente.

---

## Documentação técnica

### Componentes criados ou alterados

| Componente | Tipo | Descrição |
|---|---|---|
| `backend/Dockerfile` | Imagem | Build multi-stage, usuário `node`, sem gravar dados de negócio em disco |
| `backend/.env.example` | Config | `PORT`, `DATABASE_URL`, `CORS_ORIGINS`, `NODE_ENV` |
| `docker-compose.yml` | Orquestração | Serviços `postgres` e `api` |
| `src/config/app-environment.ts` | Config | Leitura tipada das variáveis de ambiente |
| `src/config/config.module.ts` | Módulo global | Disponibiliza `AppEnvironment` |
| `src/database/database.service.ts` | Serviço | Pool `pg`, retry na subida, `ping` com timeout |
| `src/database/health.controller.ts` | Controller | `GET /health` |
| `src/database/database.module.ts` | Módulo | Registra health e pool |
| `src/main.ts` | Bootstrap | CORS e shutdown hooks |

### API

| Método | Caminho | Descrição |
|---|---|---|
| `GET` | `/health` | 200 `{ status: 'ok' }` se Postgres responde; 503 `{ status: 'unavailable' }` caso contrário |

### Banco

Sem schema nem migration nesta fase. Apenas conectividade com `SELECT 1`.

### Regras

- Timeout do ping de health: 2 segundos.
- Até 10 tentativas de conexão na subida, intervalo de 2 segundos.
- Logs do health via `AppLogger` (correlation id do middleware quando a requisição chega sem cabeçalho do frontend).
- `connection_limit` no pool do cliente: 5 (alinha com D9 para uso futuro do Aiven).

### Decisões

- **D9/D10:** Postgres genérico, URL por ambiente, sem SDK de provedor.
- Disco da API não persiste dado de usuário.

### Fora de escopo nesta entrega

Prisma, papel de banco mínimo, frontend.

---

## Recursos relacionados

- Card: `docs/tasks/backend/02-ambiente.md`
- Próximo: `docs/tasks/backend/03-banco.md`