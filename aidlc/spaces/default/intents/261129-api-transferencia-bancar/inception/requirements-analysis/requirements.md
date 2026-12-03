# Requirements — API de Transferência Bancária

> Upstream inputs:
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/ideation/intent-capture/intent-statement.md`
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/ideation/scope-definition/scope-document.md`
> - `aidlc/spaces/default/codekb/api-transferencia/business-overview.md`
> - `aidlc/spaces/default/codekb/api-transferencia/architecture.md`
> - `aidlc/spaces/default/codekb/api-transferencia/code-structure.md`
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/inception/practices-discovery/team-practices.md`

**Project depth**: Standard: how much detail I write into each document.
**Test strategy**: Standard: how many tests I write.
Ask me to change either one at any approval gate.

---

## Functional Requirements

### FR1 — Autenticação do Administrador

**FR1.1** O sistema deve fornecer uma rota de login exclusiva para o administrador (`POST /admin/login`) que recebe `username` e `password` e retorna um token JWT quando as credenciais correspondem ao registro de seed do banco.

*Critério de aceitação*:
- Given o administrador envia credenciais válidas, When POST /admin/login, Then retorna 200 com `{ token: "<JWT>" }`
- Given credenciais inválidas, When POST /admin/login, Then retorna 401

**FR1.2** O administrador deve ser criado via script de migration com credenciais fixas antes da primeira execução da API.

*Critério de aceitação*:
- Given `npm run migrate` foi executado, Then existe um registro de administrador no banco com senha armazenada como hash bcrypt

### FR2 — Autenticação de Usuários Comuns

**FR2.1** O sistema deve fornecer uma rota de login para usuários comuns (`POST /auth/login`) que recebe `accountId` e `password` e retorna um token JWT quando as credenciais são válidas.

*Critério de aceitação*:
- Given usuário envia accountId e password válidos, When POST /auth/login, Then retorna 200 com `{ token: "<JWT>" }`
- Given credenciais inválidas, When POST /auth/login, Then retorna 401

**FR2.2** O token JWT deve carregar no payload o `accountId` e o `role` (`admin` ou `user`).

### FR3 — Proteção de Rotas

**FR3.1** Todas as rotas da API (exceto as rotas de login) devem exigir um token JWT válido no header `Authorization: Bearer <token>`.

*Critério de aceitação*:
- Given requisição sem token, When qualquer rota protegida, Then retorna 401
- Given token inválido ou expirado, When qualquer rota protegida, Then retorna 401

**FR3.2** O token JWT deve ter expiração de 1 hora (`expiresIn: '1h'`).

### FR4 — Gestão de Contas Bancárias

**FR4.1** O sistema deve permitir que o administrador autenticado crie contas bancárias via `POST /accounts` informando `owner` (nome do titular), `password` (senha do usuário) e `initialBalance` (saldo inicial).

*Critério de aceitação*:
- Given admin autenticado envia dados válidos, When POST /accounts, Then retorna 201 com `{ id, owner, balance }`
- Given usuário comum tenta criar conta, When POST /accounts, Then retorna 403

**FR4.2** Apenas o administrador (role `admin`) pode criar contas bancárias. Qualquer outro perfil recebe 403.

### FR5 — Transferências entre Contas

**FR5.1** O sistema deve permitir que um usuário comum autenticado realize transferências entre contas via `POST /transfers` informando `fromAccountId`, `toAccountId` e `amount`.

*Critério de aceitação*:
- Given usuário autenticado, fromAccountId é a conta do token, saldo suficiente, contas distintas, When POST /transfers, Then retorna 201 com os dados da transferência e timestamp
- Given admin tenta transferir, When POST /transfers, Then retorna 403

**FR5.2** O sistema deve verificar se a conta de origem pertence ao usuário autenticado (token `accountId` = `fromAccountId`).

*Critério de aceitação*:
- Given token de conta A tenta transferir da conta B, Then retorna 403

**FR5.3** O sistema deve verificar se o saldo da conta de origem é suficiente para a transferência.

*Critério de aceitação*:
- Given amount > saldo da conta origem, Then retorna 422 com mensagem "Saldo insuficiente na conta de origem"

**FR5.4** O sistema deve bloquear transferências onde a conta de origem e destino são a mesma.

*Critério de aceitação*:
- Given fromAccountId === toAccountId, Then retorna 400 com mensagem "Conta de origem e destino não podem ser a mesma"

**FR5.5** O sistema deve registrar a data e hora (UTC) de cada transferência realizada.

**FR5.6** A operação de débito (origem) e crédito (destino) deve ser executada em transação SQLite atômica (BEGIN/COMMIT). Em caso de falha, a transação deve ser revertida (ROLLBACK).

*Critério de aceitação*:
- Given falha durante a transação, Then ambos os saldos permanecem inalterados e retorna 500

### FR6 — Consulta de Saldo

**FR6.1** O sistema deve permitir que o usuário autenticado consulte o saldo da sua própria conta via `GET /accounts/:id/balance`.

*Critério de aceitação*:
- Given token de conta A, When GET /accounts/A/balance, Then retorna 200 com `{ accountId, balance }`
- Given token de conta A, When GET /accounts/B/balance (B ≠ A), Then retorna 403

### FR7 — Histórico de Transferências

**FR7.1** O sistema deve permitir que o usuário autenticado consulte o histórico de transferências da sua própria conta via `GET /accounts/:id/transfers`.

*Critério de aceitação*:
- Given token de conta A, When GET /accounts/A/transfers, Then retorna 200 com lista de transferências (id, fromAccountId, toAccountId, amount, timestamp)
- Given token de conta A, When GET /accounts/B/transfers (B ≠ A), Then retorna 403

### FR8 — Documentação Swagger

**FR8.1** Todas as rotas da API devem estar documentadas via swagger-jsdoc com anotações `@openapi`.

**FR8.2** A documentação Swagger deve estar acessível em `GET /api-docs`.

**FR8.3** A documentação deve incluir esquemas de request/response e o esquema de autenticação JWT (Bearer token).

---

## Non-Functional Requirements

### NFR1 — Arquitetura em Camadas

**NFR1.1** O código deve ser organizado em quatro camadas: `controllers/` (roteamento), `services/` (regras de negócio), `repositories/` (acesso ao banco), `middlewares/` (JWT, validação, erros).

**NFR1.2** Controllers não devem conter regras de negócio. Services não devem acessar o banco diretamente.

### NFR2 — Segurança

**NFR2.1** Senhas devem ser armazenadas como hash bcrypt (nunca em texto plano).

**NFR2.2** O segredo JWT (`JWT_SECRET`) deve ser lido de variável de ambiente (`.env`), nunca hardcoded.

**NFR2.3** O arquivo `.env` deve constar no `.gitignore`.

### NFR3 — Testes

**NFR3.1** A suite de testes deve usar Jest + supertest.

**NFR3.2** A cobertura de linhas deve atingir no mínimo 80%.

**NFR3.3** Testes de repository devem usar SQLite em memória (`:memory:`).

**NFR3.4** Os scripts `npm test` e `npm run test:coverage` devem estar definidos em `package.json`.

### NFR4 — Banco de Dados

**NFR4.1** O banco de dados deve ser SQLite, acessado via `better-sqlite3`.

**NFR4.2** O banco deve ser inicializado via script de migration (`npm run migrate`) antes da primeira execução.

### NFR5 — Estilo de Código

**NFR5.1** O código deve ser formatado com Prettier (`.prettierrc` na raiz).

**NFR5.2** Nomenclatura: `camelCase` para variáveis e funções, `PascalCase` para classes, `kebab-case` para nomes de arquivos.

**NFR5.3** Módulos: CommonJS (`require`/`module.exports`).

---

## Constraints

| ID | Restrição | Fonte |
|----|-----------|-------|
| C1 | Node.js versão 26 | feasibility Q3 |
| C2 | Express ^5 como framework web | package.json existente |
| C3 | SQLite como banco de dados | intent-statement desc |
| C4 | Swagger (OpenAPI 3.0) para documentação | intent-statement desc |
| C5 | JWT para autenticação | intent-statement Q6 |
| C6 | Jest para testes | feasibility Q5 |
| C7 | Prettier para formatação | practices-discovery Q5 |
| C8 | Apenas execução local (porta 3000) | feasibility Q2 |

---

## Assumptions & Open Questions

None.
