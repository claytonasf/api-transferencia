# Test Results — API de Transferência Bancária

## Resultado Geral

| Métrica | Resultado | Piso exigido | Status |
|---------|-----------|-------------|--------|
| Test Suites | 13 passando / 13 total | — | ✅ |
| Tests | 81 passando / 81 total | — | ✅ |
| Cobertura de linhas | **97.93%** | 80% | ✅ |
| Cobertura de statements | 97.43% | — | ✅ |
| Cobertura de branches | 90.32% | — | ✅ |
| Cobertura de funções | 96.42% | — | ✅ |

## Comando executado

```bash
npm run test:coverage
```

## Cobertura por módulo

| Módulo | Statements | Branch | Funcs | Lines |
|--------|-----------|--------|-------|-------|
| src/database/database.js | 100% | 100% | 100% | 100% |
| src/database/migrations.js | 100% | 100% | 100% | 100% |
| src/repositories/admin.repository.js | 95.45% | 100% | 100% | 95.45% |
| src/repositories/account.repository.js | 100% | 100% | 100% | 100% |
| src/repositories/transfer.repository.js | 100% | 100% | 100% | 100% |
| src/services/auth.service.js | 100% | 66.66% | 100% | 100% |
| src/services/account.service.js | 100% | 100% | 100% | 100% |
| src/services/transfer.service.js | 100% | 100% | 100% | 100% |
| src/middlewares/auth.middleware.js | 100% | 100% | 100% | 100% |
| src/middlewares/role.middleware.js | 100% | 100% | 100% | 100% |
| src/middlewares/error.middleware.js | 100% | 50% | 100% | 100% |
| src/controllers/ | 93.93% | 92.1% | 85.71% | 95.38% |
| src/app.js | 95% | 92.85% | 100% | 95% |

## Qualidade dos testes

- **Happy path**: coberto em todos os módulos
- **Casos de erro**: 401, 403, 404, 400, 422 testados
- **Regras de negócio**: saldo insuficiente, mesma conta, ownership, expiração JWT
- **Isolamento**: cada suite usa SQLite `:memory:` independente
- **Tempo de execução**: ~12.8 segundos para 81 testes
