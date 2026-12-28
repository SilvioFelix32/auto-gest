# Backend 09 — Abastecimentos

Status: não iniciada. Depende de: backend 08.

## Objetivo

Registrar o abastecimento e o consumo entre tanques cheios.

## Decisões que amarram

D6 e D7.

## Contrato proposto

- `POST /vehicles/:id/fuel-records`
- `GET /vehicles/:id/fuel-records`
- `GET /vehicles/:id/fuel-consumption`

Corpo: data, quilometragem, litros, valor total, tipo de combustível, tanque cheio ou parcial, posto opcional.

## Regras

Uma transação grava a leitura do hodômetro, o `FuelRecord` e a despesa `paid` com `source = fuel`. Falha em qualquer passo desfaz os três.

O valor da despesa é o valor total informado. O dashboard, depois, soma a despesa e não soma o abastecimento de novo.

Consumo: do tanque cheio anterior até o cheio atual, km dividido pelos litros do cheio atual mais os parciais do meio. Sem dois cheios, a resposta não traz média.

A leitura passa pela mesma validação da fase 06.

## Testes

Tanque cheio gera despesa única. Repetir a operação não duplica a despesa da mesma origem. Parcial no meio entra no denominador. Usuário alheio recebe 404. Log sem valor de token.

## Fora de escopo

Preço do litro como campo obrigatório. Ele pode ser derivado na leitura, valor dividido por litros, sem nova coluna se a divisão for exata o bastante para exibição.
