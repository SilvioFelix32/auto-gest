# Backend 04 — Autenticação

> **Data:** 2026-12-28  
> **Autor:** Engineering Team  
> **Status:** Published

---

## Objetivo

Expor cadastro, login, refresh rotativo, logout e perfil do usuário autenticado, com refresh em cookie `HttpOnly`, access token JWT curto e `sessionId` (`familyId`) no JSON para o cabeçalho `X-Session-Id`.

---

## Visão funcional

- O cliente registra ou autentica com e-mail ou telefone e senha.
- A API devolve `accessToken` e `sessionId`; o refresh fica só no cookie.
- Cada refresh emite novo access token e novo cookie, mantendo o mesmo `sessionId`.
- Reuso de refresh já substituído revoga a família inteira.
- Logout revoga o refresh atual e limpa o cookie.
- `GET /auth/me` devolve id, e-mail e telefone — nunca senha ou hash.

---

## Documentação técnica

### Rotas

| Método | Caminho | Auth | Observação |
|---|---|---|---|
| POST | `/auth/register` | Pública | 201; define cookie de refresh |
| POST | `/auth/login` | Pública | 200 |
| POST | `/auth/refresh` | Pública | Exige cookie + `X-Autogest-Client: web` |
| POST | `/auth/logout` | Pública | 204; cookie + `X-Autogest-Client: web` |
| GET | `/auth/me` | Bearer JWT | Perfil do token |

### Componentes principais

| Componente | Descrição |
|---|---|
| `modules/auth/application/*` | Casos de uso e ports |
| `modules/auth/infrastructure/*` | Prisma, Argon2, JWT, cookie, hash SHA-256 do refresh |
| `modules/auth/interface/*` | Controller, `JwtAuthGuard` global, `@Public()`, `ClientOriginGuard` |
| `database/prisma.module.ts` | `PrismaService` compartilhado |

### Variáveis de ambiente

| Variável | Uso |
|---|---|
| `JWT_ACCESS_SECRET` | Assinatura do access token (mín. 32 chars em produção) |
| `JWT_ACCESS_TTL_SECONDS` | Vida do access token (padrão 900) |
| `REFRESH_TTL_SECONDS` | Vida do refresh (padrão 30 dias) |

Cookie: `autogest_refresh`, `path=/auth`, `SameSite=Lax` em desenvolvimento, `SameSite=None; Secure` em produção.

### Fora de escopo

SMS, recuperação de senha, login social e telas.

---

## Como validar

```bash
cd backend
npm test
RUN_PRISMA_INTEGRATION=1 npm test   # fluxos HTTP com Postgres
npm run lint && npm run build
```