# Frontend 02 — Autenticação

Status: não iniciada. Depende de: frontend 01.

## Objetivo

Cadastro, login e sessão compatíveis com o cookie da API.

## Decisões que amarram

D4 e [../../architecture/logging.md](../../architecture/logging.md).

## Entregas

- Telas de cadastro e login, em português, com React Hook Form e Zod.
- Access token só em memória. `sessionId` em `sessionStorage` na chave `autogest.sessionId`, enviado como `X-Session-Id`. O `X-Correlation-Id` continua sendo outro UUID, um por chamada.
- `RefreshTokenStore`: no web, `persist` não guarda refresh (o cookie já foi gravado pela API) e `clear` chama o logout. A interface fica pronta para o armazenamento seguro do Capacitor, sem dependência nativa nesta fase.
- Reload chama `POST /auth/refresh` com credencial e cabeçalho anti-CSRF. Sucesso restaura o access token e o `sessionId`.
- Logout limpa memória, `sessionStorage` e estado do TanStack Query.
- Rota privada no cliente redireciona para o login. Isso não substitui o guard da API.
- Erro de credencial inválida sem detalhar se o identificador existe.

## Testes

Formato do logger no login. Cliente não grava access token em `localStorage` nem em `sessionStorage`.

## Fora de escopo

Recuperação de senha e login social.
