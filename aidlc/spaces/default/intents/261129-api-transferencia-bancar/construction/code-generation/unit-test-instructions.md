# Unit Test Instructions — API de Transferência Bancária

## Test Command

```bash
npm test
```

## Coverage Command

```bash
npm run test:coverage
```

## Coverage Floor

**80% de linhas** (piso de escopo `mvp`)

## Test Framework

- **Runner**: Jest
- **HTTP testing**: supertest
- **Database**: SQLite em memória (`:memory:`) — isolamento total entre testes

## Test Structure

```
__tests__/
  database/
    migrations.test.js        # Criação de tabelas e seed do admin
  repositories/
    admin.repository.test.js  # findByUsername
    account.repository.test.js # create, findById, updateBalance
    transfer.repository.test.js # create, findByAccountId, executeTransfer
  services/
    auth.service.test.js      # loginAdmin, loginUser
    account.service.test.js   # createAccount, getBalance, getTransferHistory
    transfer.service.test.js  # transfer (todas as regras de negócio)
  middlewares/
    auth.middleware.test.js   # JWT validation
    role.middleware.test.js   # requireRole factory
    error.middleware.test.js  # global error handler
  routes/
    auth.routes.test.js       # POST /admin/login, POST /auth/login
    account.routes.test.js    # POST /accounts, GET /accounts/:id/balance, GET /accounts/:id/transfers
    transfer.routes.test.js   # POST /transfers
```

## Prerequisites

1. `npm install` executado
2. Dependências de dev instaladas: `jest`, `supertest`
3. Variáveis de ambiente: `JWT_SECRET=test-secret` nos testes (injetado via `process.env` no setup)

## Notes

- Testes de rota usam `supertest(app)` importando `src/app.js` diretamente (sem `listen`)
- Cada arquivo de teste cria seu próprio banco `:memory:` via `beforeEach`/`afterEach`
- Senhas nos testes usam um hash bcrypt pré-gerado fixo para evitar overhead de CPU
