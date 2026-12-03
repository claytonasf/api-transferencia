# RAID Log — API de Transferência Bancária

## Risks

| ID | Risk | Probability | Impact | Owner | Mitigation |
|----|------|------------|--------|-------|------------|
| R1 | Pacote `better-sqlite3` pode exigir compilação nativa no Node 26 | Baixa | Médio | Desenvolvedor | Verificar compatibilidade em `npm install`; alternativa: `sql.js` (pure JS) |
| R2 | Condição de corrida na transferência (débito + crédito não atômicos) | Baixa | Alto | Desenvolvedor | Envolver toda a operação de transferência em uma transação SQLite (`BEGIN`/`COMMIT`) |
| R3 | Token JWT sem expiração pode criar risco de segurança | Baixa | Médio | Desenvolvedor | Configurar `expiresIn: '1h'` ao assinar tokens; implementar tratamento de token expirado no middleware |
| R4 | Testes que dependem do banco real tornam o suite lento e frágil | Média | Médio | Desenvolvedor | Usar banco SQLite em memória (`:memory:`) nos testes unitários de repository |

## Assumptions

| ID | Assumption | Owner | Validation method | Status |
|----|-----------|-------|-------------------|--------|
| A1 | Node.js 26 compatível com todos os pacotes npm (Express, better-sqlite3, jsonwebtoken, jest) | Desenvolvedor | `npm install` sem erros | Não validado |
| A2 | Ambiente Windows local — SQLite e Node.js funcionam sem configuração especial | Desenvolvedor | Execução local do projeto | Não validado |
| A3 | Consulta de saldo e histórico de transferências serão implementadas como endpoints de apoio ao fluxo ponta a ponta | Desenvolvedor | Requisitos funcionais (inception) | Não validado — a definir em inception |
| A4 | Sem requisito de concorrência — apenas um usuário por vez usa a API localmente | Desenvolvedor | Uso local confirmado [Q2: A] | Aceito |

## Issues

Nenhum problema bloqueante identificado no momento.

## Dependencies

| ID | Dependency | Type | Required by | Notes |
|----|-----------|------|-------------|-------|
| D1 | Node.js 26 instalado na máquina | Runtime | Todo o projeto | Verificar com `node --version` |
| D2 | Pacotes npm instalados (`npm install`) | Biblioteca | Todo o projeto | Requer conexão com internet para download inicial |
| D3 | Migration executada (`npm run migrate`) | Dados | Primeira execução da API | Cria tabelas e seed do administrador no SQLite |
| D4 | Variáveis de ambiente configuradas (ex.: `JWT_SECRET`) | Configuração | Autenticação JWT | Usar `.env` com `dotenv` |
