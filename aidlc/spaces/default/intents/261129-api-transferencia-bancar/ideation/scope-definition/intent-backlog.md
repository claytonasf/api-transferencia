# Intent Backlog — API de Transferência Bancária

> Upstream inputs:
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/ideation/intent-capture/intent-statement.md`
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/ideation/feasibility/feasibility-assessment.md`

## Delivery Sequence

Ordem de entrega: infraestrutura primeiro → valor de negócio → consultas → qualidade [Q1: A]

---

## Unit 1 — Infraestrutura Base e Autenticação

**Prioridade**: Must Have
**Valor**: Habilita todas as outras capacidades — sem autenticação nenhuma rota funciona

### Capacidades incluídas

| ID | Capacidade | Source |
|----|-----------|--------|
| U1-01 | Estrutura de pastas: controllers/, services/, repositories/, middlewares/ | [TC-06] constraint-register |
| U1-02 | Configuração do banco SQLite + script de migration | [TC-02, TC-07] constraint-register |
| U1-03 | Seed do administrador (credenciais fixas) | [Q9: B] intent-statement |
| U1-04 | Rota de login do administrador (POST /admin/login) → JWT | [Q10: B] intent-statement |
| U1-05 | Rota de login do usuário comum (POST /auth/login) → JWT | [Q10: B] intent-statement |
| U1-06 | Middleware de autenticação JWT (valida token em todas as rotas) | [Q6: X] intent-statement |

### Definition of Done
- Estrutura de pastas criada
- Migration executa sem erros (`npm run migrate`)
- Admin e usuário conseguem fazer login e receber token JWT válido
- Requisição sem token recebe 401 Unauthorized

---

## Unit 2 — Gestão de Contas Bancárias

**Prioridade**: Must Have
**Valor**: Permite ao admin criar as contas que serão usadas nas transferências
**Depende de**: Unit 1 (autenticação JWT)

### Capacidades incluídas

| ID | Capacidade | Source |
|----|-----------|--------|
| U2-01 | Rota de criação de conta bancária (POST /accounts) — somente admin | [Q3: A] intent-statement |
| U2-02 | Validação de permissão: apenas token de admin pode criar conta | [Q6: X] intent-statement |
| U2-03 | Tabela `accounts` no SQLite (número da conta, titular, saldo inicial) | [TC-02] constraint-register |

### Definition of Done
- Admin autenticado cria conta bancária com sucesso
- Usuário comum recebe 403 Forbidden ao tentar criar conta
- Conta persiste no SQLite após criação

---

## Unit 3 — Transferências entre Contas

**Prioridade**: Must Have
**Valor**: Funcionalidade central da API — transferência bancária com regras de negócio
**Depende de**: Unit 1 (autenticação), Unit 2 (contas existentes)

### Capacidades incluídas

| ID | Capacidade | Source |
|----|-----------|--------|
| U3-01 | Rota de transferência (POST /transfers) — usuário autenticado | [Q3: C] intent-statement |
| U3-02 | Regra: verificar saldo suficiente na conta de origem | [Q8: A] intent-statement |
| U3-03 | Regra: bloquear transferência quando origem = destino | [Q8: B] intent-statement |
| U3-04 | Regra: registrar data e hora da transferência | [Q8: C] intent-statement |
| U3-05 | Transação SQLite atômica (BEGIN/COMMIT) para débito + crédito | [R2] feasibility raid-log |
| U3-06 | Tabela `transfers` no SQLite (origem, destino, valor, timestamp) | [TC-02] constraint-register |

### Definition of Done
- Transferência válida debita conta origem e credita conta destino atomicamente
- Transferência com saldo insuficiente retorna 422 com mensagem de erro
- Transferência para mesma conta retorna 400 com mensagem de erro
- Transferência sem token retorna 401

---

## Unit 4 — Consultas de Saldo e Histórico

**Prioridade**: Should Have
**Valor**: Permite verificar o resultado das operações — necessário para fluxo ponta a ponta
**Depende de**: Unit 1 (autenticação), Unit 2 (contas), Unit 3 (transferências)

### Capacidades incluídas

| ID | Capacidade | Source |
|----|-----------|--------|
| U4-01 | Rota de consulta de saldo (GET /accounts/:id/balance) — usuário autenticado | [A3] feasibility raid-log |
| U4-02 | Rota de histórico de transferências (GET /accounts/:id/transfers) | [A3] feasibility raid-log |

### Definition of Done
- Usuário autenticado consulta saldo de uma conta com sucesso
- Usuário autenticado lista histórico de transferências de uma conta
- Requisição sem token retorna 401

---

## Unit 5 — Testes e Documentação Swagger

**Prioridade**: Should Have
**Valor**: Completa os critérios de sucesso acadêmicos — código testado e API documentada
**Depende de**: Units 1–4 (todas as features implementadas)

### Capacidades incluídas

| ID | Capacidade | Source |
|----|-----------|--------|
| U5-01 | Testes unitários com Jest para services (regras de negócio) | [Q5: A] feasibility |
| U5-02 | Testes de integração para rotas principais (autenticação, transferência) | [Q5: A] feasibility |
| U5-03 | Banco SQLite em memória (`:memory:`) nos testes | [R4] feasibility raid-log |
| U5-04 | Documentação Swagger de todas as rotas via swagger-jsdoc | [TC-05] constraint-register |
| U5-05 | Swagger UI acessível em /api-docs | [desc] intent-statement |

### Definition of Done
- Suite de testes executa sem falhas (`npm test`)
- Swagger UI acessível em http://localhost:3000/api-docs
- Todas as rotas documentadas com request/response e autenticação JWT

---

## Backlog Summary

| Unit | Capacidade | Prioridade | Depende de |
|------|-----------|------------|------------|
| Unit 1 | Infraestrutura Base e Autenticação | Must Have | — |
| Unit 2 | Gestão de Contas Bancárias | Must Have | Unit 1 |
| Unit 3 | Transferências entre Contas | Must Have | Units 1, 2 |
| Unit 4 | Consultas de Saldo e Histórico | Should Have | Units 1, 2, 3 |
| Unit 5 | Testes e Documentação Swagger | Should Have | Units 1–4 |

## Assumptions & Open Questions

None.
