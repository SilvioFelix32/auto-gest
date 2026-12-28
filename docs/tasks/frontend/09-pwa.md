# Frontend 09 — PWA

Status: não iniciada. Depende de: frontend 08.

## Objetivo

Permitir instalar o site no celular sem depender de servidor Next.

## Entregas

- Manifesto com nome, `start_url`, `display` standalone, cor e ícones, inclusive 512 px.
- Service worker compatível com `output: 'export'`.
- Página offline própria. Sem ela, o Capacitor e o navegador mostram o erro cru de rede.
- O worker não cacheia resposta autenticada de outro usuário.

## Aceite

O build estático continua gerando `out/`. Com a rede desligada, a casca abre a página offline em vez da tela padrão do navegador.

## Fora de escopo

Publicar na Play Store.
