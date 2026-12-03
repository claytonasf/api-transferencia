# Visão Geral de Negócio

## Propósito do Projeto

O projeto `api-transferencia` é uma API REST acadêmica voltada para operações bancárias de transferência entre contas. O objetivo final é prover um backend que permita cadastro de usuários, autenticação e transferências financeiras com regras de negócio bancárias básicas.

## Estado Atual (o que existe)

O código presente é um **scaffold mínimo** (esqueleto inicial) — não implementa nenhuma funcionalidade bancária real. O que existe é:

- Um servidor Express rodando na porta 3000.
- Um endpoint `GET /` que retorna uma lista hardcoded de dois usuários com `id` e `nome`.
- Configuração do Swagger/OpenAPI apontando para uma rota `/usuarios` que **não existe** no código — o endpoint real é `/`.
- Nenhuma lógica de domínio bancário implementada.

## Domínio Pretendido (o que o projeto deve se tornar)

| Área | Descrição |
|---|---|
| **Domínio** | Banco digital simplificado — transferências entre contas |
| **Atores** | Administradores e usuários comuns (perfis distintos) |
| **Operações principais** | Criar contas, autenticar usuários, realizar transferências |
| **Regras de negócio** | Verificação de saldo, proibição de transferência para a mesma conta, registro de timestamp |
| **Segurança** | Autenticação via JWT com perfis (admin / usuário) |
| **Persistência** | SQLite com migrações gerenciadas via script (`npm run migrate`) |

## Lacuna Atual

O projeto está, na prática, em estado greenfield com um scaffold de servidor. A distância entre o estado atual e o estado pretendido é **muito grande**: nenhuma entidade de domínio, nenhuma autenticação, nenhum banco de dados conectado, nenhuma regra de negócio e nenhuma camada arquitetural está implementada.
