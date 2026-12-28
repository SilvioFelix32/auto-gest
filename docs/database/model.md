# Modelo de dados

Data: 2026-12-28. Status: modelo acordado para a primeira migration. O Prisma ainda não está no repositório.

Identificadores são UUID. Dinheiro é inteiro em centavos. Quilometragem é inteira. Litro é `Decimal`. Toda tabela de negócio tem `createdAt` e `updatedAt`.

## Relações

```text
User 1---* RefreshToken
User 1---* Vehicle
User 1---* MaintenanceType          (tipo criado pelo usuário; tipo de sistema tem userId nulo)
User 1---* ExpenseCategory          (o mesmo critério)
Vehicle 1---* MileageRecord
Vehicle 1---* MaintenanceSchedule
Vehicle 1---* MaintenanceRecord
Vehicle 1---* FuelRecord
Vehicle 1---* Expense
Vehicle 1---* RecurringExpense
MaintenanceType 1---* MaintenanceSchedule
MaintenanceType 1---* MaintenanceRecord
ExpenseCategory 1---* Expense
ExpenseCategory 1---* RecurringExpense
FuelRecord 1---1 Expense            (despesa paga vinculada)
MaintenanceRecord 1---0..1 Expense  (ausente só quando o custo total é zero)
RecurringExpense 1---* Expense      (previsão ou pagamento da ocorrência)
```

## User

E-mail único e opcional. Telefone único e opcional. Pelo menos um dos dois. `passwordHash` nunca sai da API.

## RefreshToken

Hash do token, `familyId`, `expiresAt`, `revokedAt`, `replacedById`. O `familyId` é o `sessionId` devolvido ao frontend e reenviado em `X-Session-Id`. O valor cru do refresh não é persistido.

## Vehicle

`userId`, marca, modelo, ano de fabricação, ano do modelo, motorização, placa opcional, apelido opcional. Placa preenchida é única por usuário. Não há coluna editável de “km atual”: esse número é a última `MileageRecord` válida.

## MileageRecord

Veículo, data, km, origem (`vehicle_creation`, `manual`, `fuel`, `maintenance`, `adjustment`) e id da origem quando houver. Leitura anulada permanece, com `voidedAt` e motivo. Leituras válidas de um veículo são monotônicas com a data.

## MaintenanceType

Nome. Registro de sistema não tem intervalo e não tem `userId`. Registro do usuário pertence ao `userId`.

## MaintenanceSchedule

Veículo, tipo, `intervalKm` opcional, `intervalMonths` opcional. Pelo menos um intervalo. Único por veículo e tipo.

## MaintenanceRecord

Veículo, tipo, plano opcional, data, km opcional, indicador de km estimado, valor das peças, valor da mão de obra, oficina, observações. A soma positiva gera uma despesa paga na mesma transação.

## ExpenseCategory

Nome e slug. As categorias de sistema incluem combustível e manutenção, reservadas ao `ExpenseLedger`. O cadastro manual não as escolhe.

## Expense

Veículo, categoria, data, valor em centavos, descrição, status `paid`, `pending` ou `overdue`, `paidAt`, `source` (`manual`, `fuel`, `maintenance`, `recurring`) e `sourceId`.

Fato preenchido pelo usuário grava `paid`. Ocorrência recorrente ainda não paga grava `pending` e passa a `overdue` quando a data de vencimento fica para trás. O total do produto soma só `paid`.

Unicidade quando `sourceId` existe: `(source, sourceId)`. Para recorrência, a chave de período impede duas ocorrências do mesmo mês ou ano.

## RecurringExpense

Veículo, categoria, nome, valor, cadência mensal ou anual, dia de vencimento, início, ativo. É molde. Não entra no total enquanto a ocorrência não for paga.

## FuelRecord

Veículo, data, leitura de hodômetro, litros, valor total, tipo de combustível, tanque cheio ou parcial, posto opcional. Sempre gera despesa paga e leitura de hodômetro, na mesma transação do abastecimento.

## Transações

- Criar veículo e a primeira leitura.
- Anular uma leitura e gravar a correção.
- Abastecer: leitura, `FuelRecord` e despesa paga.
- Registrar manutenção com custo: leitura quando houver km, `MaintenanceRecord` e despesa paga.
- Gerar ocorrência recorrente e, no pagamento, atualizar essa mesma linha para paga.

O `ExpenseLedger` é o único escritor de `Expense`.
