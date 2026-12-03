## Review

**Reviewer:** aidlc-architecture-reviewer-agent
**Iteration:** 2
**Date:** 2026-12-01T23:20:50Z
**Verdict:** NOT-READY
**Verdict Dictated:** no

### Findings

| ID | Severity | Location | Finding | Required action | Status |
|---|---|---|---|---|---|
| R-01 | Critical | Plan Step 8.2 | `swaggerOptions.apis` em `server.js` aponta apenas para `'./server.js'`. O Step 8.2 adiciona anotações `@openapi` em `src/controllers/`, mas nenhum passo atualiza o array `apis:` para incluir esses arquivos. swagger-jsdoc não escaneia o que não está listado — Swagger UI renderizará sem nenhuma rota documentada. FR8.1 e US8 ficam inatingíveis. | Adicionar ao Step 8.1 a atualização de `swaggerOptions.apis` para incluir `src/controllers/*.js`. | Resolved (reviewer) |
| R-02 | Major | Plan Step 5.2 | `account.service.js` define apenas `createAccount`. Os endpoints GET /accounts/:id/balance e GET /accounts/:id/transfers precisam de métodos de serviço (`getBalance`, `getTransferHistory`) com lógica de autorização (403) e not-found (404). Sem eles o controller violaria NFR1.2 (acesso direto ao repositório) ou ficaria sem a lógica de negócio. | Adicionar `getBalance(accountId, requestingUserId)` e `getTransferHistory(accountId, requestingUserId)` ao Step 5.2 (ou novo Step 5.2b). | Resolved (reviewer) |
| R-03 | Major | Plan Step 5.3 | `transfer()` lista quatro validações mas não inclui verificação de existência de `toAccountId`. US4 exige 404 quando `toAccountId` não existe. SQLite não aplica FK constraints por padrão — sem `findById(toAccountId)` explícito no serviço, o caso falha silenciosamente ou corrompe dados. | Adicionar verificação explícita de existência de `toAccountId` via `accountRepository.findById(toAccountId)` antes da transação. | Resolved (reviewer) |
| R-04 | Minor | Plan Step 6.4 + file table | O Step 6.4 e a tabela de arquivos listam apenas `auth.middleware.test.js`. `role.middleware.test.js` e `error.middleware.test.js` estão ausentes, colocando o piso de 80% de cobertura (NFR3.2) em risco. | Adicionar `__tests__/middlewares/role.middleware.test.js` e `__tests__/middlewares/error.middleware.test.js` ao plano e à tabela de arquivos. | Resolved (reviewer) |
| R-05 | Minor | Plan Step 1.2 (database.js) | O singleton de banco (`database.js`) lê o path do env mas não tem mecanismo de injeção documentado para testes de integração. Testes de rota podem abrir o `database.sqlite` real em vez de `:memory:`. | Documentar no plano como os testes de rota injetam `:memory:` (ex.: `process.env.DB_PATH = ':memory:'` no `beforeAll` de cada suite de rotas). | Resolved (reviewer) |
| R-06 | Major | Plan Step 5.3 + Step 4.2/4.3 | O serviço de transferência precisa de débito + crédito + insert atomicamente via `db.transaction(fn)()`. Os repositórios expõem apenas chamadas isoladas (`updateBalance`, `transfer.create`). Para o serviço orquestrar as 3 operações atomicamente sem chamar `getDb()` diretamente (o que violaria NFR1.2), o repositório precisa de um método atômico como `executeTransfer(fromId, toId, amount, timestamp)`. O plano não define esse método. | Adicionar `executeTransfer(fromId, toId, amount, timestamp)` a `account.repository.js` ou `transfer.repository.js` usando `db.transaction(fn)()` internamente. Step 5.3 passa a chamar esse método. | New |
| R-07 | Minor | unit-test-instructions.md | A árvore de testes de middlewares ainda lista apenas `auth.middleware.test.js` — não foi atualizada para refletir a correção de R-04. | Atualizar `unit-test-instructions.md` para listar os 3 arquivos de teste de middlewares. | New |

> R-01 Reviewer note: Step 8.1 now updates apis to `['./server.js', './src/controllers/*.js']`

> R-02 Reviewer note: Step 5.2 now includes getBalance and getTransferHistory with ownership and 404 checks

> R-03 Reviewer note: Step 5.3 now includes explicit findById(toAccountId) check

> R-04 Reviewer note: Step 6.4 now lists all 3 middleware test files

> R-05 Reviewer note: Step 1.2 now documents DB_PATH=:memory: injection pattern
