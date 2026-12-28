# Backend 07 — Manutenções

Status: não iniciada. Depende de: backend 06.

## Objetivo

Catálogo, plano por veículo e registro da manutenção feita, com a próxima data ou o próximo km.

## Decisões que amarram

D6 e D7. O `ExpenseLedger` ainda não existe. Nesta fase, a manutenção persiste o fato e o custo. A despesa paga vinculada entra na fase 08, na mesma transação, assim que o port existir. Até lá, o caso de uso já depende do port, com uma implementação que só a fase 08 completa. Se isso quebrar a executabilidade, a fase 08 sobe imediatamente em seguida e a 07 não é dada como fechada sem a despesa vinculada.

O fechamento desta fase exige a despesa paga. A implementação do port mora na fase 08 e é puxada para cá se a ordem estrita deixar a manutenção sem a despesa. Não se publica a fase 07 sem esse vínculo.

## Contrato proposto

- `GET /maintenance-types` e `POST /maintenance-types` para tipos do usuário.
- `POST /vehicles/:id/maintenance-schedules` e `GET` correspondente.
- `POST /vehicles/:id/maintenance-records` e `GET` correspondente.

## Regras

- Tipo de sistema não carrega intervalo.
- Plano exige `intervalKm`, `intervalMonths` ou os dois. Não se calcula intervalo a partir de marca, modelo ou ano.
- Registro pode omitir km. A resposta marca o cálculo como estimado ou sem referência suficiente.
- Próxima manutenção: a data limite e o km limite. Vence o que ocorrer primeiro.
- Status: em dia, próxima do vencimento, vencida, sem referência suficiente. O limiar de “próxima” permanece o da premissa (30 dias ou 1.000 km) até decisão explícita em contrário.
- Custo de peças mais mão de obra, quando a soma é positiva, gera uma despesa `paid` com `source = maintenance`. Soma zero não gera despesa.
- Km informado gera `MileageRecord` na mesma transação, sujeito à validação da fase 06.

## Testes

Plano sem intervalo é rejeitado. Registro sem km não finge precisão. Dois usuários não se enxergam. Soma positiva e despesa nascem juntas ou nenhuma das duas fica gravada.

## Fora de escopo

Anexo de nota fiscal.
