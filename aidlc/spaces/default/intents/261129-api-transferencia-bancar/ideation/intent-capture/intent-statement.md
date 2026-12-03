# Intent Statement — API de Transferência Bancária

## Problem Statement

Desenvolvedores em formação precisam demonstrar competência no desenvolvimento de APIs REST aplicadas a um domínio real e bem compreendido — o bancário. Este projeto fornece um contexto concreto (transferências entre contas) para exercitar boas práticas de desenvolvimento: arquitetura em camadas, autenticação JWT, documentação com Swagger e persistência com SQLite. [desc]

## Target Customer

| Perfil | Benefício | Source |
|--------|-----------|--------|
| Desenvolvedor (autor do projeto) | Praticar desenvolvimento de APIs REST com arquitetura em camadas, autenticação e documentação | [Q2: A] |
| Professor/avaliador | Verificar a aplicação de conceitos de desenvolvimento de software via API funcional e documentada | [Q7: B] |

A API é de uso local para demonstração — não há usuários finais reais nesta versão. [Q2: A]

## Success Metrics

| Métrica | Critério de verificação | Source |
|---------|------------------------|--------|
| API funcional | Todas as rotas respondem corretamente aos cenários esperados | [Q5: A] |
| Documentação Swagger completa | Todas as rotas documentadas com request/response e autenticação JWT | [Q5: B] |
| Código organizado em camadas | Estrutura `controllers/`, `services/`, `repositories/`, `middlewares/` claramente separadas | [Q5: C] [Q6: X] |
| Cobertura de requisitos | Funcionalidades de criação de contas, autenticação, transferência e testes implementadas | [Q5: D] |
| Testes automatizados | Testes cobrindo as regras de negócio e rotas principais da API | [Q5: C] |
| Fluxo ponta a ponta demonstrável | É possível: fazer login (admin), criar conta, fazer login (usuário), realizar transferência | [Q5: E] |

## Initiative Trigger

Projeto acadêmico com objetivo de demonstrar conhecimento de desenvolvimento de APIs REST em contexto bancário, aplicando tecnologias específicas (Node.js, Express, Swagger, SQLite) e padrões de arquitetura (camadas separadas, JWT). [Q1: A]

## Initial Scope Signal

- **Escopo selecionado pelo workflow** (workflow-selected): `mvp` [scope]
- **Limite confirmado pelo usuário**: Esta primeira versão não inclui integração com bancos reais, interface gráfica, notificações, relatórios avançados nem suporte a múltiplas moedas. [Q4: A, B, C, D, E]

## Core Capabilities (MVP)

As funcionalidades essenciais desta versão são: [Q3: A, C, E]

1. **Autenticação JWT** — rotas de login separadas para administrador e usuário comum; todas as rotas da API são protegidas por token JWT [Q6: X] [Q9: B] [Q10: B]
2. **Gestão de contas** — somente o administrador (criado via seed) pode criar contas bancárias [Q3: A] [Q9: B]
3. **Transferências** — usuários autenticados realizam transferências entre contas distintas, respeitando as regras de negócio [Q3: C]
4. **Testes automatizados** — cobertura das regras de negócio e rotas principais [Q5: C]

## Business Rules

As seguintes regras de negócio se aplicam às transferências: [Q8: A, B, C]

- Verificar se a conta de origem tem saldo suficiente antes de executar a transferência [Q8: A]
- Não permitir transferência quando conta de origem e conta de destino são a mesma [Q8: B]
- Registrar data e hora de cada transferência realizada [Q8: C]

## Technical Constraints

| Tecnologia / Padrão | Decisão | Source |
|---------------------|---------|--------|
| Linguagem | Node.js | [Q6: X] |
| Framework | Express | [Q6: X] |
| Banco de dados | SQLite | [Q6: X] [desc] |
| Documentação de API | Swagger (OpenAPI) | [desc] |
| Autenticação | JWT | [Q6: X] |
| Arquitetura | Camadas: `controllers/` (roteamento), `services/` (regras de negócio), `repositories/` (acesso ao banco), `middlewares/` (JWT, validação, tratamento de erros) | [Q6: X] |
| Testes | Testes automatizados para serviços e rotas (framework a definir na fase de inception, ex.: Jest) | [Q5: C] |

## Authentication Model

| Perfil | Criação | Login | Permissões | Source |
|--------|---------|-------|------------|--------|
| Administrador | Via seed/migration (credenciais fixas no banco) | Rota separada (ex.: `POST /admin/login`) | Criar contas bancárias | [Q9: B] [Q10: B] |
| Usuário comum | Criado pelo administrador via API | Rota separada (ex.: `POST /auth/login`) | Realizar transferências, consultar próprio saldo | [Q10: B] [Q3: C] |

## Assumptions & Open Questions

- [assumption] Consulta de saldo e histórico de transferências não foram explicitamente confirmados como requisitos do MVP, mas são necessários para o fluxo completo; serão incluídos como funcionalidades de apoio.
- [assumption] O token JWT será validado via middleware centralizado em `middlewares/` para todas as rotas protegidas.
- [assumption] Não há requisito de expiração configurável do token JWT nesta versão — um valor padrão razoável (ex.: 1 hora) será adotado.
