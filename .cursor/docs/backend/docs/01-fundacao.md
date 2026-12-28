# Backend 01 — Fundação, logger e correlation id

> **Data:** 2026-12-28  
> **Autor:** Engineering Team  
> **Status:** Published

---

## Objetivo

Foi criada a base do serviço REST em NestJS 12.7.6, com a árvore da Clean Architecture enxuta e o logger obrigatório com correlation id. Isso permite evoluir módulos de negócio nas fases seguintes sem refatorar infraestrutura transversal. Auth, banco, Docker e CRUD ficaram de fora desta entrega.

---

## Visão funcional

- A API sobe como processo independente em `backend/`, sem expor endpoints fictícios nos módulos de negócio.
- Cada requisição HTTP recebe um correlation id (do cabeçalho `X-Correlation-Id` ou gerado no servidor) e propaga esse valor no contexto da execução.
- Quando o cliente envia `X-Session-Id` válido, o primeiro log da requisição associa explicitamente a sessão à operação.
- Logs de aplicação seguem um formato único, com classe, função e mensagem objetiva.

---

## Documentação técnica

### Componentes criados

| Componente | Tipo | Descrição |
|---|---|---|
| `backend/package.json` | Manifest | Scripts `start`, `start:dev`, `build`, `test`, `lint` e dependências Nest 12.7.6 |
| `src/main.ts` | Bootstrap | Sobe o Nest na porta `PORT` ou 3000 |
| `src/app.module.ts` | Módulo raiz | Importa módulos de negócio vazios e aplica `CorrelationMiddleware` |
| `src/common/logging/app-logger.ts` | Logger | Formata linhas `[correlationId=…] Classe.funcao() - mensagem` |
| `src/common/logging/logging.module.ts` | Módulo global | Exporta `AppLogger` para toda a API |
| `src/common/correlation/correlation.middleware.ts` | Middleware | Valida cabeçalhos, abre `AsyncLocalStorage` e registra o primeiro log |
| `src/common/correlation/request-context.ts` | Contexto | Armazenamento assíncrono de correlation e session id |
| `src/modules/*` | Módulos vazios | Pastas `domain`, `application`, `infrastructure`, `interface` por contexto |
| `src/config/`, `src/database/` | Placeholders | Reservados para ambiente e Prisma nas fases 02 e 03 |

### Mudanças de API

Nenhum endpoint HTTP de negócio foi exposto nesta fase.

### Mudanças de banco

Sem mudanças de banco.

### Regras de negócio / observabilidade

- UUID inválido em `X-Correlation-Id` é descartado; o backend gera outro id e devolve em `X-Correlation-Id` na resposta.
- UUID inválido em `X-Session-Id` é ignorado; a operação segue só com correlation id.
- Se `AppLogger` for chamado sem contexto prévio, gera um correlation id e fixa no armazenamento da execução atual.
- Módulos de negócio não registram controllers nesta fase.

### Decisões arquiteturais

- **D1:** `backend/` com `package.json` próprio, sem monorepo.
- **D5:** Clean Architecture enxuta por módulo (`domain`, `application`, `infrastructure`, `interface`).
- **D12:** Logger único e correlation id conforme `docs/architecture/logging.md`.

### Notas para quem mantém

- Testes unitários: `src/common/logging/app-logger.spec.ts` e `src/common/correlation/correlation.middleware.spec.ts`.
- O CLI Nest gerou Vitest e oxlint; os scripts do card usam essa pilha.

---

## Recursos relacionados

- Card: `docs/tasks/backend/01-fundacao.md`
- Logging: `docs/architecture/logging.md`
- Decisões: `docs/architecture/decisions.md` (D1, D5, D12)