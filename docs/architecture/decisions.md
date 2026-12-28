# Decisões do AutoGest

Data: 2026-12-28. Status: acordado, não implementado.

O AutoGest é um MVP gratuito e open source, de uso pessoal, para quilometragem, manutenções, abastecimentos e despesas de veículos. Quando estiver estável, a hospedagem pode sair da Vercel, do Render e do Aiven para uma VPS, no exemplo citado a Hostinger, sem reescrever regra de negócio.

## D1. Dois aplicativos, um repositório, sem monorepo

- `frontend/` e `backend/` têm `package.json`, variáveis, build, teste e deploy próprios.
- Não há import de código entre as pastas.
- Não há workspace npm, Turborepo nem pacote compartilhado.
- A extração futura do backend é mover a pasta `backend/` para outro repositório, levar `backend/.env.example` e o serviço no Compose. O frontend continua apontando para `NEXT_PUBLIC_API_URL`.

## D2. Frontend estático, API no NestJS

- Next.js com App Router e `output: 'export'`.
- `trailingSlash: true` e imagens sem otimizador, porque o export não tem servidor de imagens.
- Sem SSR dinâmico, Server Actions, Route Handlers e proxy/middleware de autenticação.
- Tela de detalhe usa query string (`/veiculos/detalhe/?id=`). Rota `[id]` com id criado pelo usuário quebra no Capacitor: o arquivo não existe no build e o container devolve a home.
- Toda regra de negócio é chamada REST no NestJS.
- A proteção de rota no frontend organiza a navegação. A autorização real é o guard do NestJS.

## D3. Capacitor fica previsto, o AAB fica para depois

- O frontend já nasce compatível com empacotamento estático.
- O projeto Android não entra nas fases atuais.
- A preparação futura cobre CORS de `https://localhost` e `capacitor://localhost`, e o `RefreshTokenStore`.

## D4. Autenticação própria

- E-mail e senha, ou telefone e senha. Pelo menos um identificador.
- Sem Supabase Auth, Auth0, Firebase, SMS, confirmação de telefone e recuperação automática de senha no MVP.
- O telefone é identificador de login, não prova de posse. Quem cadastra primeiro fica com o número.
- Argon2 no hash. A API não devolve senha nem hash.
- Access token JWT curto, só em memória no cliente.
- Refresh token longo, cookie `HttpOnly`. No browser local, `SameSite=Lax`. Em produção com sites diferentes, `SameSite=None; Secure`.
- Rotação a cada refresh. O banco guarda só o hash. Reuso de token já rotacionado revoga a família inteira. Logout revoga o refresh atual.
- `userId` sai do JWT. O corpo e a query não são fonte de dono.
- Rate limit nas rotas de autenticação. CORS por variável de ambiente, com `credentials` para o cookie.
- Refresh e logout exigem um cabeçalho próprio, além do cookie, para reduzir CSRF quando `SameSite=None`.

O cookie de refresh fica no domínio da API. Com frontend em `vercel.app` e API em `onrender.com`, o navegador trata o cookie como de terceiro. A migração para um domínio pai único (`app.` e `api.`, ou o mesmo host atrás do Nginx) é o arranjo estável. A VPS da Hostinger entra nesse papel. Hospedagem compartilhada só de PHP não mantém o processo do NestJS.

## D5. Clean Architecture enxuta

Cada módulo de negócio usa quatro pastas:

```text
modules/<contexto>/
├── domain/             regras puras, sem NestJS e sem Prisma
├── application/        casos de uso e ports
├── infrastructure/     Prisma e adaptadores externos
├── interface/          controller e DTO
└── <contexto>.module.ts
```

O caso de uso depende de port, não da classe do Prisma. O `module.ts` faz a ligação. Ficam de fora CQRS, barramento de eventos, microserviços e um pacote de domínio compartilhado com o frontend.

Dois ports atravessam os módulos:

- `VehicleAccess`: recebe o id do veículo e o `userId` do token. Recurso de outro usuário responde 404.
- `ExpenseLedger`: único caminho para gravar despesa. Garante centavos, origem e unicidade.

## D6. Dinheiro

Tudo o que o usuário preenche como fato ocorrido nasce despesa paga, na mesma transação do fato:

- abastecimento;
- manutenção realizada;
- compra de peças;
- despesa manual.

O total financeiro soma somente despesas pagas. O dashboard não soma de novo o valor do abastecimento nem o da manutenção.

Previsão fica separada. Revisão ainda não feita, IPVA ainda não pago, seguro do mês que vem. Quando o usuário registra o pagamento da ocorrência, nasce uma despesa paga, uma vez.

Categorias `fuel` e `maintenance` existem para a despesa vinculada. O formulário manual não as oferece. Peça comprada dentro da oficina entra no valor das peças da manutenção. Peça avulsa é despesa manual paga.

## D7. Veículo, hodômetro e manutenção

- Vários veículos por usuário. Um dono por veículo.
- Placa e apelido opcionais. Placa, quando existe, é única para aquele usuário.
- A quilometragem atual é a última leitura válida. O cadastro do veículo grava a primeira leitura na mesma transação.
- Leitura inconsistente é rejeitada. Ajuste anula a leitura errada e preserva o histórico.
- Intervalo de manutenção vem do usuário, em km, em meses, ou nos dois. O catálogo do sistema traz nomes, sem intervalo inventado por marca, modelo ou ano.
- A próxima manutenção vence no que ocorrer primeiro: a data ou a quilometragem.
- Manutenção antiga sem km fica com cálculo incompleto ou estimado.
- Consumo médio em km/L usa trechos entre tanques cheios. Sem dois tanques cheios, o consumo não aparece.
- FIPE fica fora do MVP.

Premissa ainda aberta, não é decisão: “próxima do vencimento” usa 30 dias ou 1.000 km. O veículo selecionado na interface fica no cliente, e a API sempre recebe o id do veículo.

## D8. Recorrência sem job em memória

`RecurringExpense` é o molde. A ocorrência é uma despesa com origem `recurring` e chave de período. A geração acontece na leitura autenticada, dentro de transação, com unicidade `(origem recorrente, período)`. Não há cron residente no processo. Isso sobrevive à hibernação do Render e à troca de provedor.

## D9. Persistência

- PostgreSQL comum. Prisma `7.10.1` fixado em `prisma` e `@prisma/client`.
- Comandos e config do Prisma 8 ficam fora. No CI, o binário é o local (`backend/node_modules/.bin/prisma`), nunca `npx prisma` sem versão.
- NestJS `12.7.6`.
- UUID, chaves estrangeiras, índices, centavos inteiros, litros em `Decimal`, km inteiro.
- Migrations versionadas. Seed só no ambiente local.
- Pool pequeno na URL (`connection_limit=5`) por causa do plano gratuito do Aiven: 20 conexões no máximo, sem pooler.
- Usuário de banco com privilégio mínimo. RLS fica como camada futura, não como proteção do MVP.
- Nada de arquivo no disco do Render. O MVP não grava foto nem nota fiscal.

## D10. Hospedagem e migração

Alvo inicial, com o que já existe e é gratuito:

- Frontend estático na Vercel.
- API no Render.
- PostgreSQL no Aiven.
- GitHub e GitHub Actions, com workflows separados.

O que não pode entrar no código: SDK exclusivo da Vercel, disco local do Render, URL de banco escrita no fonte, job que só existe na memória do processo.

A mudança para a VPS é: o mesmo Compose, Nginx no domínio próprio, `NEXT_PUBLIC_API_URL` e `DATABASE_URL` trocados. `GET /health` consulta o banco e responde 503 quando o Postgres não responde.

Limites conhecidos do gratuito, para não tratar o MVP como produção:

- O Render gratuito hiberna após 15 minutos sem tráfego e perde o disco a cada suspensão.
- O Aiven gratuito tem 1 GB, no máximo 20 conexões, e pode desligar serviço ocioso.

## D11. Produto

- Licença MIT.
- Gratuito para o usuário. Sem assinatura, sem Play Billing, sem Stripe, sem Mercado Pago, sem plano premium.
- Interface em português brasileiro, valores em reais, datas no padrão brasileiro.
- Código e nomes técnicos em inglês.
- Tema claro e escuro quando a interface existir.
- Sem funcionalidade só visual.

## D12. Observabilidade

Logger único no frontend e no backend. Cada chamada gera um correlation id novo, propagado até o banco. A sessão viaja no cabeçalho `X-Session-Id`. A regra completa está em [logging.md](logging.md).

## O que esta revisão não trava

- Texto exato dos endpoints. As tarefas trazem um contrato proposto, ainda inexistente no código.
- Limiar numérico de “próxima do vencimento”.
- Provedor de armazenamento de objetos, quando anexo existir.
- Nome do pacote Android.
