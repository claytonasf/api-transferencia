## Review

**Reviewer:** aidlc-architecture-reviewer-agent
**Iteration:** 1
**Date:** 2026-12-01T22:46:02Z
**Verdict:** NOT-READY
**Verdict Dictated:** no

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | Critical | Plan Step 8.2 | `swaggerOptions.apis` em `server.js` aponta apenas para `'./server.js'`. O Step 8.2 adiciona anotações `@openapi` em `src/controllers/`, mas nenhum passo atualiza o array `apis:` para incluir esses arquivos. swagger-jsdoc não escaneia o que não está listado — Swagger UI renderizará sem nenhuma rota documentada. FR8.1 e US8 ficam inatingíveis. | Adicionar ao Step 8.1 a atualização de `swaggerOptions.apis` para incluir `src/controllers/*.js`. | New |
| R-02 | Major | Plan Step 5.2 | `account.service.js` define apenas `createAccount`. Os endpoints GET /accounts/:id/balance e GET /accounts/:id/transfers precisam de métodos de serviço (`getBalance`, `getTransferHistory`) com lógica de autorização (403) e not-found (404). Sem eles o controller violaria NFR1.2 (acesso direto ao repositório) ou ficaria sem a lógica de negócio. | Adicionar `getBalance(accountId, requestingUserId)` e `getTransferHistory(accountId, requestingUserId)` ao Step 5.2 (ou novo Step 5.2b). | New |
| R-03 | Major | Plan Step 5.3 | `transfer()` lista quatro validações mas não inclui verificação de existência de `toAccountId`. US4 exige 404 quando `toAccountId` não existe. SQLite não aplica FK constraints por padrão — sem `findById(toAccountId)` explícito no serviço, o caso falha silenciosamente ou corrompe dados. | Adicionar verificação explícita de existência de `toAccountId` via `accountRepository.findById(toAccountId)` antes da transação. | New |
| R-04 | Minor | Plan Step 6.4 + file table | O Step 6.4 e a tabela de arquivos listam apenas `auth.middleware.test.js`. `role.middleware.test.js` e `error.middleware.test.js` estão ausentes, colocando o piso de 80% de cobertura (NFR3.2) em risco. | Adicionar `__tests__/middlewares/role.middleware.test.js` e `__tests__/middlewares/error.middleware.test.js` ao plano e à tabela de arquivos. | New |
| R-05 | Minor | Plan Step 1.2 (database.js) | O singleton de banco (`database.js`) lê o path do env mas não tem mecanismo de injeção documentado para testes de integração. Testes de rota podem abrir o `database.sqlite` real em vez de `:memory:`. | Documentar no plano como os testes de rota injetam `:memory:` (ex.: `process.env.DB_PATH = ':memory:'` no `beforeAll` de cada suite de rotas). | New |
