# Constraint Register — API de Transferência Bancária

## Technical Constraints

| ID | Constraint | Type | Source | Impact |
|----|-----------|------|--------|--------|
| TC-01 | Node.js versão 26 obrigatório | Versão de runtime | [Q3: B] | Todos os pacotes devem ser compatíveis com Node 26 |
| TC-02 | SQLite como banco de dados | Tecnologia | [desc] | Sem suporte a múltiplos processos simultâneos; adequado para uso local |
| TC-03 | Express como framework web | Tecnologia | [Q6: X] | Arquitetura de middleware e roteamento seguem padrão Express |
| TC-04 | JWT para autenticação | Padrão de segurança | [Q6: X] | Todas as rotas protegidas requerem Bearer token no header Authorization |
| TC-05 | Swagger/OpenAPI para documentação | Padrão de documentação | [desc] | Todas as rotas devem ter anotações JSDoc compatíveis com swagger-jsdoc |
| TC-06 | Arquitetura em camadas: controllers/, services/, repositories/, middlewares/ | Estrutura de código | [Q6: X] | Regras de negócio não podem residir em controllers; acesso ao banco apenas em repositories |
| TC-07 | Migration manual (`npm run migrate`) para criação de tabelas e seed | Inicialização | [Q6: A] | O banco deve ser inicializado antes da primeira execução da API |
| TC-08 | Jest como framework de testes | Ferramenta de teste | [Q5: A] | Configuração de testes via `jest.config.js`; scripts em `package.json` |

## Organizational Constraints

| ID | Constraint | Type | Source | Impact |
|----|-----------|------|--------|--------|
| OC-01 | Projeto acadêmico — uso local apenas | Escopo | [Q2: A] | Sem necessidade de deploy, CI/CD, ou configuração de produção |
| OC-02 | Sem prazo definido | Tempo | [Q4: A] | Flexibilidade total no cronograma de desenvolvimento |

## Regulatory Constraints

Nenhum requisito regulatório aplicável (projeto acadêmico, dados fictícios, sem dados reais de usuários). [Q1: A]

## Out-of-Scope (confirmed)

Os itens abaixo foram explicitamente declarados fora do escopo desta versão:

- Integração com bancos reais ou sistemas externos
- Interface gráfica (front-end)
- Envio de notificações (e-mail, SMS)
- Relatórios avançados ou dashboards
- Suporte a múltiplas moedas
- Deploy em ambiente de nuvem
