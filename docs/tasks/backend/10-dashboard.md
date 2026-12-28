# Backend 10 — Dashboard

Status: não iniciada. Depende de: backend 09.

## Objetivo

Um endpoint com os números do veículo, já separados entre pago e previsão.

## Decisões que amarram

D6, D7 e D8.

## Contrato proposto

`GET /vehicles/:id/dashboard`

## Resposta

- Quilometragem atual.
- Km do mês e do ano.
- Gastos pagos do mês e do ano.
- Previsão: pendentes e vencidas, fora do total pago.
- Próximas manutenções e manutenções vencidas.
- Consumo médio, ou ausência de referência.
- Custo médio por km, ou ausência de km.
- Séries mensais de despesa paga e de km, para o gráfico do frontend.

Tudo passa por `VehicleAccess`. A geração da ocorrência recorrente do período roda aqui também, com o correlation id da requisição.

## Testes

Veículo com abastecimento, manutenção e IPVA pendente. O total pago não inclui o IPVA. O segundo usuário recebe 404.

## Fora de escopo

Montar SVG ou escolher cor de gráfico no backend.
