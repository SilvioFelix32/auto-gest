# Frontend 10 — Preparação para o Capacitor

Status: não iniciada. Depende de: frontend 09.

## Objetivo

Deixar a troca para o AAB pequena, sem gerar o pacote Android agora.

## Decisões que amarram

D3 e D10. O AAB e a conta da Play Store ficam para quando o MVP estiver estável.

## Entregas

- Documento curto em `docs/architecture/capacitor.md` com: diretório web `out`, origens `https://localhost` e `capacitor://localhost` no CORS, e o ponto em que `RefreshTokenStore` passa a guardar o refresh no armazenamento seguro.
- A API já aceita, nesta fase, o refresh pelo cookie ou, quando o cabeçalho de cliente nativo existir, pelo corpo, sem mudar o hash, a rotação nem a revogação.
- Nenhuma URL da Vercel ou do Render escrita no fonte. Continua valendo `NEXT_PUBLIC_API_URL`.
- Checklist da VPS: Compose, Nginx, mesmo domínio pai, health check, `DATABASE_URL` e papel mínimo do banco.

## Aceite

O frontend ainda gera export estático. Não há projeto `android/` no repositório.

## Fora de escopo

Bubblewrap, AAB, ficha da Play Store e compra dentro do aplicativo.
