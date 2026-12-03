# User Stories — API de Transferência Bancária

> Upstream inputs:
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/inception/requirements-analysis/requirements.md`
> - `aidlc/spaces/default/codekb/api-transferencia/business-overview.md`
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/inception/practices-discovery/team-practices.md`

## US1 — Login do Administrador (Must Have)

**Como** administrador do sistema, **quero** fazer login via `POST /admin/login` com minhas credenciais, **para que** eu possa obter um token JWT e gerenciar as contas bancárias.

**Requisitos**: FR1.1, FR1.2

**Critérios de aceitação**:
- Given credenciais válidas do admin, When POST /admin/login, Then 200 com `{ token }` JWT válido com role `admin`
- Given credenciais inválidas, When POST /admin/login, Then 401 Unauthorized

---

## US2 — Criação de Conta Bancária (Must Have)

**Como** administrador autenticado, **quero** criar contas bancárias via `POST /accounts` informando titular, senha e saldo inicial, **para que** os usuários possam usar o sistema.

**Requisitos**: FR4.1, FR4.2

**Critérios de aceitação**:
- Given admin autenticado, payload válido (owner, password, initialBalance >= 0), When POST /accounts, Then 201 com `{ id, owner, balance }`
- Given usuário comum tenta criar conta, When POST /accounts, Then 403 Forbidden
- Given initialBalance negativo, When POST /accounts, Then 400 Bad Request

---

## US3 — Login do Usuário Comum (Must Have)

**Como** usuário comum, **quero** fazer login via `POST /auth/login` com meu accountId e senha, **para que** eu possa obter um token JWT e acessar as funcionalidades da minha conta.

**Requisitos**: FR2.1, FR2.2

**Critérios de aceitação**:
- Given accountId e password válidos, When POST /auth/login, Then 200 com `{ token }` JWT com role `user` e accountId
- Given credenciais inválidas, When POST /auth/login, Then 401 Unauthorized

---

## US4 — Realizar Transferência (Must Have)

**Como** usuário comum autenticado, **quero** realizar transferências via `POST /transfers`, **para que** eu possa enviar dinheiro para outras contas.

**Requisitos**: FR5.1, FR5.2, FR5.3, FR5.4, FR5.5, FR5.6

**Critérios de aceitação**:
- Given usuário autenticado, fromAccountId = conta do token, toAccountId diferente, amount > 0 e <= saldo, When POST /transfers, Then 201 com `{ id, fromAccountId, toAccountId, amount, timestamp ISO 8601 UTC }`
- Given amount > saldo da conta origem, Then 422 "Saldo insuficiente na conta de origem"
- Given fromAccountId === toAccountId, Then 400 "Conta de origem e destino não podem ser a mesma"
- Given fromAccountId != conta do token, Then 403 Forbidden
- Given amount <= 0 ou não numérico, Then 400 Bad Request
- Given toAccountId inexistente, Then 404 Not Found
- Given admin tenta transferir, Then 403 Forbidden
- Given falha na transação SQLite, Then rollback completo e 500

---

## US5 — Consultar Saldo (Should Have)

**Como** usuário comum autenticado, **quero** consultar o saldo da minha conta via `GET /accounts/:id/balance`, **para que** eu possa verificar quanto tenho disponível.

**Requisitos**: FR6.1

**Critérios de aceitação**:
- Given token da conta A, When GET /accounts/A/balance, Then 200 com `{ accountId, balance }`
- Given token da conta A, When GET /accounts/B/balance (B ≠ A), Then 403 Forbidden
- Given accountId inexistente, Then 404 Not Found

---

## US6 — Consultar Histórico de Transferências (Should Have)

**Como** usuário comum autenticado, **quero** consultar o histórico de transferências da minha conta via `GET /accounts/:id/transfers`, **para que** eu possa acompanhar minhas movimentações.

**Requisitos**: FR7.1

**Critérios de aceitação**:
- Given token da conta A, When GET /accounts/A/transfers, Then 200 com lista de transferências
- Given token da conta A, When GET /accounts/B/transfers (B ≠ A), Then 403 Forbidden
- Given accountId inexistente, Then 404 Not Found

---

## US7 — Proteger Rotas com JWT (Must Have)

**Como** sistema, **quero** validar o token JWT em todas as rotas protegidas via middleware, **para que** apenas usuários autenticados acessem a API.

**Requisitos**: FR3.1, FR3.2

**Critérios de aceitação**:
- Given requisição sem token, When qualquer rota protegida, Then 401 Unauthorized
- Given token expirado (> 1h), Then 401 Unauthorized
- Given token inválido/adulterado, Then 401 Unauthorized

---

## US8 — Documentar API com Swagger (Should Have)

**Como** desenvolvedor/avaliador, **quero** acessar a documentação da API em `/api-docs`, **para que** eu possa entender e testar os endpoints disponíveis.

**Requisitos**: FR8.1, FR8.2, FR8.3

**Critérios de aceitação**:
- Given servidor rodando, When GET /api-docs, Then Swagger UI renderiza com todas as rotas documentadas
- Given qualquer rota, Then tem documentação de request/response e Bearer token no Swagger

---

## Assumptions & Open Questions

None.
