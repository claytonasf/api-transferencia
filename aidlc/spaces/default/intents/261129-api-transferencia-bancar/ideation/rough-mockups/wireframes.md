# Wireframes — API de Transferência Bancária

> Upstream inputs:
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/ideation/intent-capture/intent-statement.md`
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/ideation/scope-definition/scope-document.md`
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/ideation/scope-definition/intent-backlog.md`

> **Nota**: Esta é uma API REST sem interface gráfica. Os wireframes representam os fluxos de chamadas HTTP — qual rota chamar, em que ordem, com que payload, e quais respostas esperar. [Q1: A]

---

## Endpoint Map

| Método | Rota | Autenticação | Perfil | Descrição |
|--------|------|-------------|--------|-----------|
| POST | /admin/login | Nenhuma | — | Login do administrador |
| POST | /auth/login | Nenhuma | — | Login do usuário comum |
| POST | /accounts | Bearer JWT (admin) | Admin | Criar conta bancária |
| POST | /transfers | Bearer JWT (user) | Usuário | Realizar transferência |
| GET | /accounts/:id/balance | Bearer JWT | Qualquer | Consultar saldo |
| GET | /accounts/:id/transfers | Bearer JWT | Qualquer | Histórico de transferências |

---

## Flow 1 — Setup inicial (admin)

```
Cliente
  |
  +-- POST /admin/login
  |   Body: { "username": "admin", "password": "senha123" }
  |
  +<- 200 OK
  |   Body: { "token": "<JWT_ADMIN>" }
  |
  +-- POST /accounts
  |   Header: Authorization: Bearer <JWT_ADMIN>
  |   Body: { "owner": "João Silva", "initialBalance": 1000.00 }
  |
  +<- 201 Created
  |   Body: { "id": 1, "owner": "João Silva", "balance": 1000.00 }
  |
  +-- POST /accounts
  |   Header: Authorization: Bearer <JWT_ADMIN>
  |   Body: { "owner": "Maria Costa", "initialBalance": 500.00 }
  |
  +<- 201 Created
      Body: { "id": 2, "owner": "Maria Costa", "balance": 500.00 }
```

<!-- Text fallback: Admin faz login, recebe token JWT, cria conta para João (saldo R$1000) e conta para Maria (saldo R$500). -->

---

## Flow 2 — Transferência entre contas (usuário)

```
Cliente
  |
  +-- POST /auth/login
  |   Body: { "accountId": 1, "password": "senha_joao" }
  |
  +<- 200 OK
  |   Body: { "token": "<JWT_USER>" }
  |
  +-- POST /transfers
  |   Header: Authorization: Bearer <JWT_USER>
  |   Body: { "fromAccountId": 1, "toAccountId": 2, "amount": 200.00 }
  |
  +<- 201 Created
  |   Body: {
  |     "id": 1,
  |     "fromAccountId": 1,
  |     "toAccountId": 2,
  |     "amount": 200.00,
  |     "timestamp": "2026-11-29T20:00:00Z"
  |   }
  |
  +-- GET /accounts/1/balance
  |   Header: Authorization: Bearer <JWT_USER>
  |
  +<- 200 OK
  |   Body: { "accountId": 1, "balance": 800.00 }
  |
  +-- GET /accounts/2/balance
  |   Header: Authorization: Bearer <JWT_USER>
  |
  +<- 200 OK
      Body: { "accountId": 2, "balance": 700.00 }
```

<!-- Text fallback: Usuário João faz login, transfere R$200 para Maria, consulta saldo de João (R$800) e saldo de Maria (R$700). -->

---

## Flow 3 — Erros de transferência

```
Cliente
  |
  +-- POST /transfers (saldo insuficiente)
  |   Header: Authorization: Bearer <JWT_USER>
  |   Body: { "fromAccountId": 1, "toAccountId": 2, "amount": 9999.00 }
  |
  +<- 422 Unprocessable Entity
  |   Body: { "error": "Saldo insuficiente na conta de origem" }
  |
  +-- POST /transfers (mesma conta)
  |   Header: Authorization: Bearer <JWT_USER>
  |   Body: { "fromAccountId": 1, "toAccountId": 1, "amount": 100.00 }
  |
  +<- 400 Bad Request
  |   Body: { "error": "Conta de origem e destino não podem ser a mesma" }
  |
  +-- POST /transfers (sem token)
      Body: { "fromAccountId": 1, "toAccountId": 2, "amount": 100.00 }
  
  +<- 401 Unauthorized
      Body: { "error": "Token JWT ausente ou inválido" }
```

<!-- Text fallback: Três cenários de erro: saldo insuficiente retorna 422, mesma conta retorna 400, sem token retorna 401. -->

---

## Flow 4 — Histórico de transferências

```
Cliente
  |
  +-- GET /accounts/1/transfers
  |   Header: Authorization: Bearer <JWT_USER>
  |
  +<- 200 OK
      Body: [
        {
          "id": 1,
          "fromAccountId": 1,
          "toAccountId": 2,
          "amount": 200.00,
          "timestamp": "2026-11-29T20:00:00Z"
        }
      ]
```

<!-- Text fallback: Usuário autenticado consulta histórico da conta 1 e recebe lista de transferências realizadas. -->

---

## HTTP Status Codes

| Código | Situação |
|--------|----------|
| 200 OK | Consulta bem-sucedida |
| 201 Created | Recurso criado (conta, transferência) |
| 400 Bad Request | Dados inválidos (ex.: mesma conta origem/destino) |
| 401 Unauthorized | Token ausente ou inválido |
| 403 Forbidden | Usuário sem permissão (ex.: usuário tentando criar conta) |
| 404 Not Found | Conta não encontrada |
| 422 Unprocessable Entity | Regra de negócio violada (ex.: saldo insuficiente) |
| 500 Internal Server Error | Erro inesperado do servidor |

## Assumptions & Open Questions

- [assumption] O campo `password` nas rotas de login será armazenado como hash (bcrypt) no banco — definir na fase de inception.
- [assumption] O token JWT carrega o `accountId` e o `role` (admin/user) no payload — confirmar no design de domínio.
