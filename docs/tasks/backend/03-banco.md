# Backend 03 — Prisma 7.10.1 e modelo

Status: não iniciada. Depende de: backend 02.

## Objetivo

Criar a primeira migration com o modelo de [../../database/model.md](../../database/model.md).

## Decisões que amarram

D6, D7, D8 e D9. Versão travada: `prisma@7.10.1` e `@prisma/client@7.10.1`. Sem comando do Prisma 8. O CI usa `backend/node_modules/.bin/prisma`.

## Entregas

- `prisma/schema.prisma` e `prisma7.config.ts`. A URL fica no config, lida de `DATABASE_URL`, com `import "dotenv/config"`.
- `connection_limit=5` documentado no `.env.example` para o Aiven gratuito.
- Migration versionada das tabelas, chaves, índices e unicidades descritos no modelo.
- Papel de banco da aplicação sem superusuário, descrito no README do backend. A migration pode usar um papel de dono do schema; a API usa o papel limitado.
- Seed local, desligado em produção: categorias de sistema e nomes de manutenção de sistema, sem intervalo de km ou meses.
- Repositório Prisma ainda não implementa caso de uso. Só prova que a migration aplica.

## Fora de escopo

Endpoint de negócio e dados de demonstração que pareçam produção.

## Aceite

`prisma migrate deploy` aplica num banco vazio. O seed recusa rodar quando `NODE_ENV=production`. Uma segunda execução do seed não duplica categoria de sistema.
