# Backend 04 — Autenticação

Status: não iniciada. Depende de: backend 03.

## Objetivo

Cadastro e sessão própria, com rotação de refresh. O `sessionId` volta no JSON para o cabeçalho `X-Session-Id`. O correlation id continua sendo um UUID por operação.

## Decisões que amarram

D4 e a seção de sessão em [../../architecture/logging.md](../../architecture/logging.md).

## Contrato proposto

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`
- `GET /auth/me`

Register e login devolvem `accessToken` e `sessionId`. O refresh vai só no cookie `HttpOnly`. Refresh devolve novo access token e o mesmo `sessionId` da família. Logout exige o cabeçalho anti-CSRF e o cookie.

## Entregas

- Argon2, JWT curto, refresh longo com hash e `familyId`.
- Rotação. Reapresentar um refresh já substituído revoga a família e responde não autorizado.
- Rate limit nas cinco rotas. CORS por `CORS_ORIGINS`, com credencial.
- `SameSite` conforme o ambiente, descrito em D4.
- Validação: e-mail ou telefone, senha mínima, telefone normalizado. Credencial inválida usa a mesma resposta para usuário inexistente e senha errada.
- Nenhum DTO de saída contém senha ou hash.
- Logs de sucesso e de falha pelo `AppLogger`, sem segredo.

## Testes

Cadastro, login, refresh, logout, credencial inválida, refresh reutilizado, cookie ausente, e ausência de hash no JSON.

## Fora de escopo

SMS, recuperação de senha, login social e tela.
