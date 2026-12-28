# Backend 11 — Testes de integração

Status: não iniciada. Depende de: backend 10.

## Objetivo

Fechar a rede de segurança antes de qualquer tela.

## Entregas

- Suíte de integração com PostgreSQL de teste, subido pelo Compose ou por serviço efêmero do workflow.
- Percurso de dois usuários: veículo, leitura, manutenção, despesa, abastecimento e dashboard.
- Casos de transação interrompida: não pode sobrar abastecimento sem despesa, nem manutenção com custo sem despesa.
- Correlation id presente nos logs desses percursos, no formato obrigatório.
- Workflow de GitHub Actions só do backend: lint, teste e build. Sem deploy automático obrigatório.

## Fora de escopo

Teste de interface e publicação na Play Store.

## Aceite

O workflow passa num banco limpo. A suíte não depende de Vercel, Render ou Aiven.
