# Frontend 05 — Manutenções

Status: não iniciada. Depende de: frontend 04.

## Objetivo

Deixar o usuário informar o intervalo e registrar a manutenção feita.

## Decisões que amarram

D7. A tela não sugere intervalo por marca, modelo ou ano.

## Entregas

- Tipos do usuário, plano com km, meses ou ambos, e registro.
- Km do registro é opcional. Se vazio, a tela mostra que o cálculo é estimado ou está sem referência, conforme a API.
- Status em dia, próxima, vencida e sem referência, com os rótulos da API.
- Valores de peças e mão de obra em reais na digitação e em centavos no envio.

## Aceite

Salvar um plano sem intervalo não passa da validação Zod. Salvar uma manutenção com custo mostra, na fase seguinte, a despesa paga correspondente. Nesta fase, a lista da API já devolve o vínculo.

## Fora de escopo

Anexo.
