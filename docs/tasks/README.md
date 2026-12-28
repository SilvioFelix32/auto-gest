# Tarefas de implementação

Data: 2026-12-28. Nenhuma fase foi iniciada. O código da aplicação ainda não existe.

A ordem é o backend inteiro, e só depois o frontend. Cada fase deixa a API (ou, nas fases finais, a interface) executável. Não se antecipa dependência de uma fase posterior.

Contrato HTTP abaixo é proposta de implementação. Não há endpoint no ar.

## Backend

| Fase | Arquivo | Entrega |
|---|---|---|
| 01 | [backend/01-fundacao.md](backend/01-fundacao.md) | NestJS 12, pastas da Clean Architecture, `AppLogger`, correlation id |
| 02 | [backend/02-ambiente.md](backend/02-ambiente.md) | Docker, variáveis, health check |
| 03 | [backend/03-banco.md](backend/03-banco.md) | Prisma 7.10.1 e migration do modelo |
| 04 | [backend/04-autenticacao.md](backend/04-autenticacao.md) | Cadastro, login, refresh, logout |
| 05 | [backend/05-veiculos.md](backend/05-veiculos.md) | Veículos e `VehicleAccess` |
| 06 | [backend/06-quilometragem.md](backend/06-quilometragem.md) | Hodômetro e cálculos |
| 07 | [backend/07-manutencoes.md](backend/07-manutencoes.md) | Planos, registros e próxima manutenção |
| 08 | [backend/08-despesas.md](backend/08-despesas.md) | `ExpenseLedger` e recorrências |
| 09 | [backend/09-abastecimentos.md](backend/09-abastecimentos.md) | Abastecimento, despesa paga e consumo |
| 10 | [backend/10-dashboard.md](backend/10-dashboard.md) | Agregados do veículo |
| 11 | [backend/11-testes.md](backend/11-testes.md) | Integração entre usuários e revisão da suíte |

## Frontend

Começa depois da fase 11 do backend.

| Fase | Arquivo | Entrega |
|---|---|---|
| 01 | [frontend/01-fundacao.md](frontend/01-fundacao.md) | Export estático, `AppLogger`, `ApiClient` |
| 02 | [frontend/02-autenticacao.md](frontend/02-autenticacao.md) | Sessão em memória e cookie |
| 03 | [frontend/03-veiculos.md](frontend/03-veiculos.md) | Cadastro e seleção do veículo |
| 04 | [frontend/04-quilometragem.md](frontend/04-quilometragem.md) | Leituras e histórico |
| 05 | [frontend/05-manutencoes.md](frontend/05-manutencoes.md) | Planos e registros |
| 06 | [frontend/06-despesas.md](frontend/06-despesas.md) | Despesas pagas e previsão |
| 07 | [frontend/07-abastecimentos.md](frontend/07-abastecimentos.md) | Abastecimentos e consumo |
| 08 | [frontend/08-dashboard.md](frontend/08-dashboard.md) | Painel e gráficos |
| 09 | [frontend/09-pwa.md](frontend/09-pwa.md) | Manifesto, service worker, offline |
| 10 | [frontend/10-capacitor.md](frontend/10-capacitor.md) | Preparação do empacotamento, sem AAB |

## Regra comum

Toda função que registra fato ou falha de negócio chama `AppLogger` no formato de [../architecture/logging.md](../architecture/logging.md). A fase não termina com `console.log` solto.
