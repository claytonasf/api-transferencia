# Scope Document — API de Transferência Bancária

> Upstream inputs:
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/ideation/intent-capture/intent-statement.md`
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/ideation/feasibility/feasibility-assessment.md`
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/ideation/feasibility/constraint-register.md`

## Scope Summary

**Projeto**: API de Transferência Bancária (Acadêmico)
**Escopo selecionado**: `mvp` (workflow-selected) [scope]
**Objetivo**: Demonstrar conhecimento de desenvolvimento de APIs REST em contexto bancário

## In Scope (Must Have)

| Capacidade | Descrição | Prioridade | Source |
|-----------|-----------|------------|--------|
| Autenticação JWT — Admin | Login separado para administrador via seed; retorna token JWT | Must Have | [Q3: A, E] intent-statement |
| Autenticação JWT — Usuário | Login separado para usuário comum; retorna token JWT | Must Have | [Q3: E] intent-statement |
| Gestão de contas | Criação de contas bancárias — exclusivo do administrador autenticado | Must Have | [Q3: A] intent-statement |
| Transferência entre contas | Débito na conta origem, crédito na conta destino, em transação atômica | Must Have | [Q3: C] intent-statement |
| Regra: saldo suficiente | Verificar saldo antes de executar a transferência | Must Have | [Q8: A] intent-statement |
| Regra: conta distinta | Bloquear transferência quando origem = destino | Must Have | [Q8: B] intent-statement |
| Regra: timestamp | Registrar data e hora de cada transferência | Must Have | [Q8: C] intent-statement |
| Proteção JWT em todas as rotas | Middleware JWT valida token em todas as rotas da API | Must Have | [Q6: X] intent-statement |

## In Scope (Should Have)

| Capacidade | Descrição | Prioridade | Source |
|-----------|-----------|------------|--------|
| Consulta de saldo | Retornar saldo atual de uma conta | Should Have | [A3] feasibility raid-log |
| Histórico de transferências | Listar transferências realizadas por uma conta | Should Have | [A3] feasibility raid-log |
| Testes automatizados (Jest) | Cobertura das regras de negócio e rotas principais | Should Have | [Q5: A] feasibility |
| Documentação Swagger | Todas as rotas documentadas via swagger-jsdoc + swagger-ui-express | Should Have | [desc] intent-statement |

## Out of Scope

| Capacidade | Motivo | Source |
|-----------|--------|--------|
| Integração com bancos reais | Fora do escopo acadêmico | [Q4: A] intent-statement |
| Interface gráfica (front-end) | Apenas API | [Q4: B] intent-statement |
| Notificações (e-mail, SMS) | Fora do MVP | [Q4: C] intent-statement |
| Relatórios avançados / dashboards | Fora do MVP | [Q4: D] intent-statement |
| Múltiplas moedas / câmbio | Fora do MVP | [Q4: E] intent-statement |
| Deploy em nuvem | Uso local apenas | [Q2: A] feasibility |

## Technical Boundaries

| Restrição | Valor | Source |
|-----------|-------|--------|
| Runtime | Node.js 26 | [Q3: B] feasibility |
| Framework | Express | [TC-03] constraint-register |
| Banco de dados | SQLite (migration manual via `npm run migrate`) | [TC-02, TC-07] constraint-register |
| Autenticação | JWT (`jsonwebtoken`) | [TC-04] constraint-register |
| Documentação | Swagger (OpenAPI) | [TC-05] constraint-register |
| Arquitetura | controllers/ services/ repositories/ middlewares/ | [TC-06] constraint-register |
| Testes | Jest | [TC-08] constraint-register |
| Ambiente | Local apenas, porta 3000 | [OC-01] constraint-register |

## Delivery Order

Ordem de desenvolvimento definida pelo desenvolvedor: [Q1: A]

```
1. Infraestrutura base + Autenticação JWT (admin e usuário)
2. Gestão de contas (criação pelo admin)
3. Transferências (com regras de negócio e transação atômica)
4. Consultas de saldo e histórico
5. Testes (Jest) + Documentação Swagger completa
```

## Assumptions & Open Questions

- [assumption] Consulta de saldo e histórico classificadas como "Should Have" — devem ser implementadas nesta versão pois são necessárias para demonstrar o fluxo completo ponta a ponta.
- [assumption] A versão MVP inclui testes e documentação Swagger como entregáveis, não como opcionais.
