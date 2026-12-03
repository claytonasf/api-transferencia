# Code Generation Plan — API de Transferência Bancária

**Testing Contract**: test-after | Standard strategy | 80% line coverage | Jest + supertest | SQLite `:memory:` nos testes

---

## Summary

Builds a complete Node.js 26 + Express banking transfer REST API from the existing scaffold (`server.js` + `package.json`). The scaffold keeps its Express + Swagger wiring; all new code is added around it in the layered architecture.

**Adds:**
- Tabelas SQLite: `admins` (id, username, password_hash), `accounts` (id, owner, password_hash, balance), `transfers` (id, from_account_id, to_account_id, amount, created_at)
- Dependências de produção: `jsonwebtoken`, `bcryptjs`, `dotenv`
- Dependências de desenvolvimento: `jest`, `supertest`, `@types/jest` (para intellisense)
- Script `npm run migrate` para criar tabelas e seed do admin

---

## Plan Steps

### Phase 1 — Project Structure and Configuration

- [x] **Step 1.1** — Create directory structure: `src/controllers/`, `src/services/`, `src/repositories/`, `src/middlewares/` (US7, NFR1.1)
- [x] **Step 1.2** — Create `src/database/database.js`: connection singleton using `better-sqlite3`, reads `DB_PATH` from env (defaults to `./database.sqlite`), exports `getDb()`. For test isolation, tests set `process.env.DB_PATH = ':memory:'` in `beforeAll` before requiring this module; each test suite creates a fresh connection (NFR4.1, NFR3.3)
- [x] **Step 1.3** — Create `src/database/migrations.js`: creates tables `admins`, `accounts`, `transfers` and seeds admin user with bcrypt hash; run via `npm run migrate` (FR1.2, NFR2.1, NFR4.2)
- [x] **Step 1.4** — Create `.env.example` with `JWT_SECRET`, `JWT_EXPIRES_IN=1h`, `DB_PATH=./database.sqlite`, `PORT=3000` (NFR2.2)
- [x] **Step 1.5** — Create `.prettierrc` with `{ "singleQuote": true, "semi": true }` (NFR5.1)
- [x] **Step 1.6** — Update `package.json`: add `main: "src/app.js"`, scripts `migrate`, `dev` (nodemon optional), `test`, `test:coverage`; add prod deps `jsonwebtoken`, `bcryptjs`, `dotenv`; add dev deps `jest`, `supertest` (NFR3.4, C6)
- [x] **Step 1.7** — Create `src/app.js`: Express app factory (no `app.listen`), registers middlewares and routes, exports `app` for testability (NFR1.1)
- [x] **Step 1.8** — Update `server.js`: require `dotenv/config`, import `app` from `src/app.js`, call `app.listen(process.env.PORT || 3000)` (C8)

### Phase 2 — Test Runner Verification

- [x] **Step 2.1** — Create `jest.config.js` with `testEnvironment: 'node'`, `testMatch: ['**/__tests__/**/*.test.js']`, `collectCoverage: false` (default; coverage via `--coverage` flag) (NFR3.1)
- [x] **Step 2.2** — Verify `npm test` runs without error on empty test suite (C6)
- [x] **Step 2.3** — Record exact test command: `npm test` (unit) and `npm run test:coverage` (with coverage) (NFR3.4)

### Phase 3 — Data Model / Database Layer

- [x] **Step 3.1** — Implement `src/database/migrations.js` fully:
  - Table `admins`: `id INTEGER PRIMARY KEY AUTOINCREMENT`, `username TEXT NOT NULL UNIQUE`, `password_hash TEXT NOT NULL`
  - Table `accounts`: `id INTEGER PRIMARY KEY AUTOINCREMENT`, `owner TEXT NOT NULL`, `password_hash TEXT NOT NULL`, `balance REAL NOT NULL DEFAULT 0`
  - Table `transfers`: `id INTEGER PRIMARY KEY AUTOINCREMENT`, `from_account_id INTEGER NOT NULL REFERENCES accounts(id)`, `to_account_id INTEGER NOT NULL REFERENCES accounts(id)`, `amount REAL NOT NULL`, `created_at TEXT NOT NULL`
  - Seed: insert admin with username `admin` and bcrypt hash of `admin123` (FR1.2, NFR2.1)
- [x] **Step 3.2** — Write tests for database setup: `__tests__/database/migrations.test.js` — verify tables are created, admin seed exists (NFR3.1, 5–8 tests)

### Phase 4 — Repository Layer

- [ ] **Step 4.1** — Create `src/repositories/admin.repository.js`: `findByUsername(username)` → admin row or null (FR1.1)
- [ ] **Step 4.2** — Create `src/repositories/account.repository.js`: `create(owner, passwordHash, initialBalance)`, `findById(id)`, `updateBalance(id, newBalance)` (FR4.1, FR5.3, FR6.1)
- [ ] **Step 4.3** — Create `src/repositories/transfer.repository.js`: `create(fromId, toId, amount, timestamp)`, `findByAccountId(accountId)`; and `executeTransfer(fromId, toId, amount, timestamp)` that wraps debit (`updateBalance` on origin), credit (`updateBalance` on destination) and `create` in a single `db.transaction(fn)()` call for atomicity (FR5.6, NFR1.2)
- [ ] **Step 4.4** — Write tests for repositories: `__tests__/repositories/` — use SQLite `:memory:`, 5–8 tests each covering happy path and edge cases (NFR3.1, NFR3.3)

### Phase 5 — Business Logic Layer (Services)

- [ ] **Step 5.1** — Create `src/services/auth.service.js`:
  - `loginAdmin(username, password)` → JWT token with `{ id, role: 'admin' }` or throws (FR1.1, FR3.2)
  - `loginUser(accountId, password)` → JWT token with `{ id: accountId, role: 'user' }` or throws (FR2.1, FR2.2)
  - Uses `bcryptjs.compare` for password verification (NFR2.1)
  - Uses `jsonwebtoken.sign` with `JWT_SECRET` from env, `expiresIn: '1h'` (FR3.2, NFR2.2)
- [ ] **Step 5.2** — Create `src/services/account.service.js`:
  - `createAccount(owner, password, initialBalance)` — validates `initialBalance >= 0`, hashes password, persists (FR4.1, US2 AC: 400 for negative balance)
  - `getBalance(accountId, requestingUserId)` — verifies ownership (403), verifies account exists (404), returns balance (FR6.1, US5)
  - `getTransferHistory(accountId, requestingUserId)` — verifies ownership (403), verifies account exists (404), returns transfer list with `{ id, fromAccountId, toAccountId, amount, timestamp }` (FR7.1, US6)
- [ ] **Step 5.3** — Create `src/services/transfer.service.js`:
  - `transfer(fromAccountId, toAccountId, amount, requestingUserId)` — validates: ownership (`requestingUserId === fromAccountId`), same-account rule, amount > 0, `toAccountId` exists via `accountRepository.findById(toAccountId)` (404 if not found), sufficient balance; calls `transferRepository.executeTransfer(fromAccountId, toAccountId, amount, timestamp)` for atomic execution (FR5.1–FR5.6, US4, NFR1.2)
  - Returns transfer record with `created_at` in ISO 8601 UTC format (FR5.5, R-04)
- [ ] **Step 5.4** — Write tests for services: `__tests__/services/` — 5–8 tests each per service, all business rules covered (NFR3.1, 80% coverage)

### Phase 6 — Middleware Layer

- [ ] **Step 6.1** — Create `src/middlewares/auth.middleware.js`: verifies JWT from `Authorization: Bearer` header; attaches `req.user = { id, role }` or returns 401 (FR3.1)
- [ ] **Step 6.2** — Create `src/middlewares/role.middleware.js`: `requireRole(role)` factory returning middleware that checks `req.user.role` or returns 403 (FR4.2, FR5.1)
- [ ] **Step 6.3** — Create `src/middlewares/error.middleware.js`: global Express error handler returning `{ error: message }` JSON (NFR1.2)
- [ ] **Step 6.4** — Write tests for middlewares: `__tests__/middlewares/auth.middleware.test.js`, `__tests__/middlewares/role.middleware.test.js`, `__tests__/middlewares/error.middleware.test.js` — 5–8 tests each (NFR3.1, NFR3.2)

### Phase 7 — Controller / Route Layer

- [ ] **Step 7.1** — Create `src/controllers/auth.controller.js`: `POST /admin/login` and `POST /auth/login` routes (US1, US3)
- [ ] **Step 7.2** — Create `src/controllers/account.controller.js`: `POST /accounts` (admin only), `GET /accounts/:id/balance`, `GET /accounts/:id/transfers` (US2, US5, US6)
- [ ] **Step 7.3** — Create `src/controllers/transfer.controller.js`: `POST /transfers` (user only) (US4)
- [ ] **Step 7.4** — Update `src/app.js` to register all routes with correct middleware chain
- [ ] **Step 7.5** — Write integration tests for all routes: `__tests__/routes/` using supertest + `:memory:` DB — covers all acceptance criteria from US1–US8 including error cases (NFR3.1, 5–8 tests per route group)

### Phase 8 — Swagger Documentation

- [ ] **Step 8.1** — Update `server.js` Swagger config: title `API de Transferência Bancária`, description, Bearer security scheme; **update `apis` array to `['./server.js', './src/controllers/*.js']`** so swagger-jsdoc scans all route annotations (FR8.3, R-Critical)
- [ ] **Step 8.2** — Add `@openapi` JSDoc annotations to all 6 routes with request body schemas, response schemas, and security requirements (FR8.1, FR8.2, US8)

### Phase 9 — Source Manifest

- [ ] **Step 9.1** — Write `source-manifest.json` listing all created/modified files

---

## Assumptions

- O admin de seed usa username `admin` e password `admin123` (pode ser alterado no `.env` via seed script)
- O campo `balance` é `REAL` no SQLite (ponto flutuante) — adequado para fins acadêmicos
- `src/app.js` exporta o app sem chamar `listen`, para permitir que `supertest` o importe nos testes
- O Swagger continua em `server.js` para manter a rota `/api-docs` funcional com o servidor já existente

---

## Files to Create / Modify

| Ação | Arquivo | Stories |
|------|---------|---------|
| Criar | `src/database/database.js` | NFR4.1 |
| Criar | `src/database/migrations.js` | FR1.2 |
| Criar | `src/repositories/admin.repository.js` | FR1.1 |
| Criar | `src/repositories/account.repository.js` | FR4.1, FR6.1 |
| Criar | `src/repositories/transfer.repository.js` | FR5.5, FR7.1 |
| Criar | `src/services/auth.service.js` | US1, US3 |
| Criar | `src/services/account.service.js` | US2 |
| Criar | `src/services/transfer.service.js` | US4 |
| Criar | `src/middlewares/auth.middleware.js` | US7 |
| Criar | `src/middlewares/role.middleware.js` | FR4.2 |
| Criar | `src/middlewares/error.middleware.js` | NFR1.2 |
| Criar | `src/controllers/auth.controller.js` | US1, US3 |
| Criar | `src/controllers/account.controller.js` | US2, US5, US6 |
| Criar | `src/controllers/transfer.controller.js` | US4 |
| Criar | `src/app.js` | NFR1.1 |
| Modificar | `server.js` | FR8.1, FR8.2, FR8.3 |
| Criar | `jest.config.js` | NFR3.1 |
| Criar | `.env.example` | NFR2.2 |
| Criar | `.prettierrc` | NFR5.1 |
| Modificar | `package.json` | NFR3.4 |
| Criar | `__tests__/database/migrations.test.js` | NFR3.1 |
| Criar | `__tests__/repositories/admin.repository.test.js` | NFR3.1 |
| Criar | `__tests__/repositories/account.repository.test.js` | NFR3.1 |
| Criar | `__tests__/repositories/transfer.repository.test.js` | NFR3.1 |
| Criar | `__tests__/services/auth.service.test.js` | NFR3.1 |
| Criar | `__tests__/services/account.service.test.js` | NFR3.1 |
| Criar | `__tests__/services/transfer.service.test.js` | NFR3.1 |
| Criar | `__tests__/middlewares/auth.middleware.test.js` | NFR3.1 |
| Criar | `__tests__/middlewares/role.middleware.test.js` | NFR3.1 |
| Criar | `__tests__/middlewares/error.middleware.test.js` | NFR3.1 |
| Criar | `__tests__/routes/auth.routes.test.js` | US1, US3 |
| Criar | `__tests__/routes/account.routes.test.js` | US2, US5, US6 |
| Criar | `__tests__/routes/transfer.routes.test.js` | US4 |

## Review

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "team",
  "ordering": "implementar cada camada aplicável, depois escrever e executar os testes dessa camada.",
  "scope": "mvp",
  "test_strategy": "standard",
  "project_type": "brownfield",
  "applicable_notes": [
    {
      "layer": "org",
      "text": "We treat tests as a first-class deliverable in every Bolt. The specific\nmethodology (TDD, BDD, ATDD, or classic test-after) is affirmed at\npractices-discovery and recorded in `team.md` under this heading with explicit\n`Methodology` and `Ordering` fields; Code Generation resolves those fields\nindependently from coverage, tooling, and scope notes.\n\nWhen no posture has been affirmed, our default per scope is:\n- **Methodology**: test-after\n- **Ordering**: implement each applicable testable layer, then write and run\n  that layer's tests.\n- `mvp`, `enterprise`, `feature`, `infra` add an 80% line-coverage\n  floor and CI execution before merge.\n- `bugfix`, `security-patch` add a targeted regression for the specific\n  bug/vulnerability and require the existing suite to remain green.\n- `express` uses the Minimal strategy: requirement-driven unit tests (one per\n  requirement, with a happy-path floor per component); existing tests remain\n  green.\n- `poc`, `refactor`, `workshop`, `classic` add no extra new-test floor and require the\n  existing suite to remain green.\n\nThe active `Test Strategy` still applies in every scope and determines test\nvolume/types. Scope floors are additive; they never reduce or replace the\nselected strategy.\n\nBuild and Test verifies defined coverage floors and affirmed quality targets;\nthey may not be weakened to make a step pass.\n\nAffirm a stricter posture in `team.md` if the team commits to one."
    },
    {
      "layer": "team",
      "text": "Methodology: test-after\nOrdering: implementar cada camada aplicável, depois escrever e executar os testes dessa camada.\n\n- **Framework**: Jest + supertest (testes de integração de rotas HTTP)\n- **Piso de cobertura**: 80% de linhas (piso de escopo `mvp`)\n- **Banco nos testes**: SQLite em memória (`:memory:`) para isolamento\n- **Scripts**: `npm test` e `npm run test:coverage` em `package.json`"
    }
  ],
  "obligations": {
    "strategy": "standard",
    "strategy_volume": [
      "Five to eight tests per component.",
      "Unit tests plus integration tests for key boundaries.",
      "Add E2E, performance, or security tests when requirements demand them."
    ],
    "scope_floor": [
      "Meet an 80% line-coverage floor.",
      "Run the selected tests in CI before merge."
    ],
    "combination_rule": "Apply every selected-strategy obligation and every scope-floor obligation; neither replaces the other, and a targeted scope regression may add the narrowest necessary test type beyond the strategy default."
  },
  "plan_profile": {
    "methodology": "test-after",
    "runner_step": "Verify the existing test runner/configuration and record the exact unit-scoped command.",
    "runner_ready_before_first_test": true,
    "testable_layers": [
      "Data model / database behavior",
      "Repository / data access",
      "Business logic",
      "API / endpoint",
      "Frontend behavior"
    ],
    "steps": [
      "Project structure and production configuration skeleton.",
      "Verify the existing test runner/configuration and record the exact unit-scoped command.",
      "Data model / database behavior - implement.",
      "Data model / database behavior - write and run its tests after implementation.",
      "Repository / data access - implement.",
      "Repository / data access - write and run its tests after implementation.",
      "Business logic - implement.",
      "Business logic - write and run its tests after implementation.",
      "API / endpoint - implement.",
      "API / endpoint - write and run its tests after implementation.",
      "Frontend behavior - implement.",
      "Frontend behavior - write and run its tests after implementation.",
      "Environment/build configuration.",
      "Documentation and traceability."
    ]
  },
  "input_sha256": "sha256:15d0e35ed435aa4a03923939bed10a58181c5764aa404753ccd513817d3b2121",
  "contract_sha256": "sha256:2b8fdb6fd647b9c14c3586d9f28afe92841e17a0b84e1e30deb76c780db7ac35"
}
```
