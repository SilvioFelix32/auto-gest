# Frontend 01 — Fundação estática, logger e cliente HTTP

Status: não iniciada. Depende de: backend 11.

## Objetivo

Publicar um Next.js estático que só fala com o NestJS e já emite o log no formato obrigatório.

## Decisões que amarram

D2, D3 e D12.

## Entregas

- `frontend/package.json` independente.
- `output: 'export'`, `trailingSlash: true`, imagens sem otimizador.
- Pastas `src/app`, `src/features/{auth,vehicles,mileage,maintenance,expenses,fuel,dashboard}`, `src/components/ui`, `src/hooks`, `src/lib`, `src/services`, `src/types`, `src/utils`.
- `AppLogger` em `src/lib/logger.ts`, com o mesmo formato do backend.
- `ApiClient` em `src/services`. É o único `fetch`. Cada chamada gera um `X-Correlation-Id` novo e envia `credentials: 'include'`.
- Quando existir `autogest.sessionId` no `sessionStorage`, a mesma chamada envia `X-Session-Id`. A fase 02 passa a gravar essa chave.
- `NEXT_PUBLIC_API_URL` no `.env.example`.
- `frontend/Dockerfile` serve o diretório `out` com um servidor de arquivo estático. Sem runtime do Next.
- Uma página inicial em português, sem número de veículo inventado.

## Fora de escopo

Server Action, Route Handler, middleware de auth, Tailwind além do necessário para a página inicial, e telas de domínio.

## Aceite

`npm run build` gera `out/`. A página abre por arquivo estático. Um teste do logger cobre o formato. Não há import de arquivo do `backend/`.
