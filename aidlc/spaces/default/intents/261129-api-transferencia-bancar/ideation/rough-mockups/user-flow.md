# User Flow — API de Transferência Bancária

> Upstream inputs:
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/ideation/intent-capture/intent-statement.md`
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/ideation/scope-definition/scope-document.md`
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/ideation/scope-definition/intent-backlog.md`

## Fluxo Principal — Demonstração Ponta a Ponta

Este fluxo cobre o caminho completo que um avaliador percorreria para verificar todas as funcionalidades da API. [Q1: A intent-statement]

```
+---------------------+
| SETUP (Admin)       |
+---------------------+
         |
         v
  POST /admin/login
  Credenciais do seed
         |
         v
  Recebe JWT_ADMIN
         |
         v
  POST /accounts (x2)
  Cria conta A e conta B
  com saldos iniciais
         |
         v
+---------------------+
| OPERAÇÕES (Usuário) |
+---------------------+
         |
         v
  POST /auth/login
  Credenciais da conta A
         |
         v
  Recebe JWT_USER
         |
         v
  POST /transfers
  Conta A -> Conta B
  Valor: X
         |
    +----+----+
    |         |
  Sucesso   Erro
    |         |
    v         v
 201 Created  400/422
    |         |
    v         +-> Mensagem de erro
  GET /accounts/A/balance  clara ao cliente
  Confirma débito
    |
    v
  GET /accounts/B/balance
  Confirma crédito
    |
    v
  GET /accounts/A/transfers
  Verifica histórico
    |
    v
+---------------------+
| FIM DO FLUXO        |
+---------------------+
```

<!-- Text fallback: Admin faz login, cria duas contas. Usuário faz login na conta A, transfere para conta B. Em caso de sucesso (201), consulta saldos de ambas as contas e verifica histórico. Em caso de erro (400 ou 422), recebe mensagem de erro. -->

## Fluxo de Erro — Tentativas Inválidas

```
+---------------------------+
| Sem autenticação          |
+---------------------------+
Qualquer rota sem token JWT
         |
         v
      401 Unauthorized
      "Token JWT ausente ou inválido"

+---------------------------+
| Permissão insuficiente    |
+---------------------------+
Usuário tenta POST /accounts
         |
         v
      403 Forbidden
      "Apenas administradores podem criar contas"

+---------------------------+
| Saldo insuficiente        |
+---------------------------+
Transferência com valor > saldo
         |
         v
      422 Unprocessable Entity
      "Saldo insuficiente na conta de origem"

+---------------------------+
| Mesma conta               |
+---------------------------+
fromAccountId == toAccountId
         |
         v
      400 Bad Request
      "Conta de origem e destino nao podem ser a mesma"
```

<!-- Text fallback: Quatro fluxos de erro: sem token (401), sem permissão (403), saldo insuficiente (422), mesma conta (400). -->

## Perfis e Permissões

| Perfil | Como é criado | O que pode fazer |
|--------|--------------|-----------------|
| Administrador | Seed no banco (credenciais fixas) | Login, criar contas bancárias |
| Usuário comum | Criado pelo admin via POST /accounts | Login, realizar transferências, consultar saldo e histórico |

## Assumptions & Open Questions

None.
