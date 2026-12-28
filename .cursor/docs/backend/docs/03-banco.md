# Backend 03 — Prisma 7.10.1 e migration do modelo

> **Data:** 2026-12-28  
> **Autor:** Engineering Team  
> **Status:** Published

---

## Objetivo

Introduzir a camada de persistência do AutoGest com Prisma 7.10.1 fixado, o modelo relacional acordado em `docs/database/model.md`, uma migration versionada aplicável em banco vazio e seed local de catálogos de sistema. Isso desbloqueia as fases de autenticação e CRUD sem improvisar schema na hora do caso de uso.

---

## Visão funcional

- O banco passa a ter tabelas para usuários, tokens de refresh, veículos, hodômetro, manutenção, despesas, abastecimentos e recorrências.
- Em ambiente local ou de desenvolvimento, `npm run prisma:seed` cadastra categorias de despesa de sistema (`fuel`, `maintenance`) e nomes de manutenção sem intervalo de km ou meses.
- O seed não roda em produção (`NODE_ENV=production`).
- Rodar o seed duas vezes não duplica categorias de sistema.
- Migrations e seed usam o CLI local em `backend/node_modules/.bin/prisma`, não `npx prisma` sem versão.

---

## Documentação técnica

### Componentes criados ou alterados

| Componente | Tipo | Descrição |
|---|---|---|
| `backend/prisma/schema.prisma` | Schema | Modelo completo (UUID, centavos, `Decimal` para litros, enums de origem/status) |
| `backend/prisma7.config.ts` | Config Prisma 7 | `DATABASE_URL` via `dotenv/config`; caminho de migrations e comando de seed |
| `backend/prisma/migrations/20261228164202_initial_model/` | Migration | Tabelas, FKs, índices, checks e índices únicos parciais para catálogo de sistema |
| `backend/prisma/seed.ts` | Seed | Categorias e tipos de manutenção de sistema, idempotente |
| `backend/prisma/seed-policy.ts` | Regra | Bloqueia seed quando `NODE_ENV=production` |
| `backend/prisma/prisma-migration.repository.ts` | Repositório | Confirma que a migration criou todas as tabelas de negócio (sem caso de uso) |
| `backend/package.json` | Scripts | `prisma:generate`, `prisma:migrate:deploy`, `prisma:seed`; `build` chama `prisma generate` |
| `backend/README.md` | Doc | Papéis de banco (owner vs app), pool `connection_limit=5`, comandos Prisma |
| `backend/.env.example` | Env | `DATABASE_URL` com `connection_limit=5` documentado para Aiven gratuito |
| `backend/Dockerfile` | Build | Gera o client Prisma antes do `nest build` |

### Alterações de API

Nenhuma rota de negócio nova. Endpoints futuros consumirão o client gerado em `backend/generated/prisma`.

### Alterações de banco

- Migration inicial `20261228164202_initial_model` com 11 tabelas de negócio.
- Constraints `CHECK`: usuário com e-mail ou telefone; cronograma de manutenção com `intervalKm` ou `intervalMonths`.
- Índices únicos parciais: `ExpenseCategory.slug` e `MaintenanceType.name` quando `userId` é nulo (catálogo de sistema).
- Unicidade de despesa por `(source, sourceId, periodKey)` para origens vinculadas e recorrência por período.

### Regras de negócio preservadas no schema

- Dinheiro em centavos (`Int`); litros em `Decimal`.
- Placa única por usuário quando preenchida.
- Tipos e categorias de sistema sem `userId`.
- `FuelRecord` e `MaintenanceRecord` ligados a `Expense` conforme o modelo (despesa paga gerada nas fases futuras).

### Fora de escopo (confirmado)

- Endpoints de negócio e dados de demonstração que pareçam produção.
- `PrismaService` NestJS e repositórios por módulo (fases seguintes).

---

## Como validar

```bash
cd backend
npm run prisma:generate
./node_modules/.bin/prisma migrate deploy   # banco vazio
npm run prisma:seed                         # NODE_ENV ≠ production
RUN_PRISMA_INTEGRATION=1 npm test           # integração (requer Postgres acessível)
```

Exemplo na rede do Compose: `RUN_PRISMA_INTEGRATION=1 DATABASE_URL=postgresql://autogest:autogest@postgres:5432/autogest?connection_limit=5`.