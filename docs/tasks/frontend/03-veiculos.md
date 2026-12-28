# Frontend 03 — Veículos

Status: não iniciada. Depende de: frontend 02.

## Objetivo

Cadastrar e escolher o veículo ativo na interface.

## Decisões que amarram

D2 e D7. O veículo ativo fica no cliente. A API continua recebendo o id.

## Entregas

- Lista, formulário e detalhe em `/veiculos/detalhe/?id=`.
- Campos do contrato da fase backend 05, rótulos em português.
- Placa e apelido opcionais.
- Quilometragem exibida é a que a API devolve.
- TanStack Query para a lista e as mutações. Sem Redux e sem Context para dado de servidor.
- Log em `VehiclesApi.create()` e nas falhas de validação da API.

## Aceite

Criar, editar, listar e abrir o detalhe contra a API local. Recarregar a página no detalhe não cai na home.

## Fora de escopo

FIPE e foto.
