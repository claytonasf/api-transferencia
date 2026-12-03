# Code Summary — API de Transferência Bancária

## O que foi construído

API REST bancária completa em Node.js 26 + Express com autenticação JWT, banco SQLite e documentação Swagger.

## Como executar

```bash
# 1. Instalar dependências
npm install

# 2. Criar .env com suas configurações
cp .env.example .env
# Edite .env e defina JWT_SECRET

# 3. Criar banco e seed do admin
npm run migrate

# 4. Iniciar servidor
npm start
# Servidor: http://localhost:3000
# Swagger: http://localhost:3000/api-docs
```

## Credenciais do admin (seed)

- **username**: admin
- **password**: admin123

## Como testar

```bash
npm test                # Todos os testes
npm run test:coverage   # Com relatório de cobertura
```

**Resultado**: 81 testes passando, 13 suites

## Estrutura criada

```
src/
  app.js                        # Express factory (exporta sem listen)
  database/
    database.js                 # Singleton better-sqlite3
    migrations.js               # Cria tabelas + seed do admin
  repositories/
    admin.repository.js         # findByUsername
    account.repository.js       # create, findById, updateBalance
    transfer.repository.js      # create, findByAccountId, executeTransfer (atômico)
  services/
    auth.service.js             # loginAdmin, loginUser
    account.service.js          # createAccount, getBalance, getTransferHistory
    transfer.service.js         # transfer (todas as regras de negócio)
  middlewares/
    auth.middleware.js          # Validação JWT
    role.middleware.js          # requireRole('admin'|'user')
    error.middleware.js         # Handler global de erros
  controllers/
    auth.controller.js          # POST /admin/login, POST /auth/login
    account.controller.js       # POST /accounts, GET /accounts/:id/balance|transfers
    transfer.controller.js      # POST /transfers
server.js                       # Entry point: dotenv + Swagger + listen
```

## Endpoints

| Método | Rota | Auth | Perfil |
|--------|------|------|--------|
| POST | /admin/login | Nenhuma | — |
| POST | /auth/login | Nenhuma | — |
| POST | /accounts | JWT | Admin |
| POST | /transfers | JWT | User |
| GET | /accounts/:id/balance | JWT | User (própria conta) |
| GET | /accounts/:id/transfers | JWT | User (própria conta) |
| GET | /api-docs | Nenhuma | Swagger UI |
