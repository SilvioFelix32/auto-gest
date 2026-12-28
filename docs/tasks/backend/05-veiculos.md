# Backend 05 — Veículos e VehicleAccess

Status: não iniciada. Depende de: backend 04.

## Objetivo

CRUD de veículos do usuário autenticado, com a primeira leitura de hodômetro e o port que as fases seguintes reutilizam.

## Decisões que amarram

D5 e D7.

## Contrato proposto

- `POST /vehicles`
- `GET /vehicles`
- `GET /vehicles/:id`
- `PATCH /vehicles/:id`
- `DELETE /vehicles/:id`

O corpo não traz `userId`. Campos: marca, modelo, ano de fabricação, ano do modelo, motorização, placa opcional, apelido opcional, quilometragem inicial.

## Entregas

- `VehicleAccess` em `vehicles/application`. A implementação Prisma filtra `userId` do JWT. Ausência de posse devolve 404.
- Criar veículo e a primeira `MileageRecord` (`source = vehicle_creation`) na mesma transação.
- Placa preenchida única por usuário. Placa vazia pode repetir.
- Quilometragem atual da resposta é a última leitura válida, não uma coluna solta.
- Módulos futuros recebem o port por injeção. Não copiam a query de dono.

## Testes

Dois usuários. O segundo não lê, altera nem apaga o veículo do primeiro, e recebe 404. Falha no meio da transação não deixa veículo sem leitura inicial.

## Fora de escopo

FIPE, foto e seleção de veículo ativo no servidor.
