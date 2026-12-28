# Backend 06 — Quilometragem

Status: não iniciada. Depende de: backend 05.

## Objetivo

Histórico do hodômetro, rejeição de leitura inconsistente e números do mês e do ano.

## Decisões que amarram

D7.

## Contrato proposto

- `GET /vehicles/:id/mileage`
- `POST /vehicles/:id/mileage`
- `POST /vehicles/:id/mileage/:readingId/void` com a leitura correta

Todas passam por `VehicleAccess`.

## Regras

- Leitura válida não pode ter km menor que a leitura válida anterior, nem maior que a seguinte, quando a data está no meio.
- Anular grava `voidedAt` e a nova leitura com `source = adjustment`, na mesma transação.
- Km do mês e do ano, média mensal e média anual usam só leituras válidas.
- Estimativa futura usa o histórico real. Com menos de duas leituras válidas em dias diferentes, a estimativa não é inventada: a resposta diz que falta referência.
- Log de leitura aceita, recusada e anulada.

## Testes

Leitura coerente, leitura que volta no tempo, leitura de outro usuário, anulação, e estimativa sem histórico suficiente.

## Fora de escopo

Gráficos e abastecimento. Abastecimento passará a criar leitura na fase 09.
