# Backend 08 — Despesas, livro-caixa e recorrências

Status: não iniciada. Depende de: backend 07.

## Objetivo

Concentrar o dinheiro em `Expense` e separar o que já foi pago da previsão.

## Decisões que amarram

D6 e D8.

## Contrato proposto

- `GET /expense-categories`
- `POST /vehicles/:id/expenses` somente categorias manuais, sempre `paid`.
- `GET /vehicles/:id/expenses` com filtro de período, categoria e status.
- `POST /vehicles/:id/recurring-expenses`
- `POST /vehicles/:id/recurring-expenses/:recurringId/occurrences/:expenseId/pay`

## Regras

- `ExpenseLedger` é o único insert e a única troca de status para `paid`.
- Unicidade `(source, sourceId)` quando há origem.
- Categorias `fuel` e `maintenance` recusam cadastro manual.
- Compra de peças avulsa é despesa manual paga.
- A fase completa o vínculo da manutenção iniciada na fase 07.
- Molde recorrente não entra no total.
- Abrir a lista ou o dashboard gera a ocorrência do período em transação. A segunda chamada não duplica.
- Ocorrência nova fica `pending` e vira `overdue` depois do vencimento. Pagar atualiza a mesma linha para `paid`, com `paidAt`.
- Totais mensal e anual, comparação entre anos e custo por km usam só `paid`. O km do período vem das leituras válidas. Sem km no período, o custo por km não é inventado.
- Previsão é a soma de `pending` e `overdue`, em campo separado.

## Testes

Despesa manual, categoria reservada recusada, ocorrência duplicada, pagamento repetido, total que ignora pendência, e isolamento entre usuários.

## Fora de escopo

Gráfico. A API devolve números.
