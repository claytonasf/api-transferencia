# Dependências

## Dependências de Produção (`dependencies`)

| Pacote | Versão Declarada | Propósito | Estado de Uso |
|---|---|---|---|
| `better-sqlite3` | `^13.2.0` | Driver SQLite síncrono de alto desempenho para Node.js. Permite operações de banco de dados síncronas sem callbacks, adequado para aplicações single-threaded. | ⚠️ **Instalado mas não utilizado** — importado em nenhum arquivo |
| `express` | `^5.3.0` | Framework HTTP minimalista para Node.js. Fornece roteamento, middlewares e abstração sobre o módulo `http` nativo. | ✅ **Em uso** — `require('express')` em `server.js` |
| `swagger-jsdoc` | `^6.3.0` | Gera uma especificação OpenAPI (JSON/YAML) a partir de comentários JSDoc `@openapi` / `@swagger` nos arquivos fonte. | ✅ **Em uso** — `require('swagger-jsdoc')` em `server.js` |
| `swagger-ui-express` | `^5.0.1` | Serve a UI interativa do Swagger (baseada em Swagger UI) como middleware Express, expondo a documentação via browser. | ✅ **Em uso** — `require('swagger-ui-express')` em `server.js` |

---

## Dependências de Desenvolvimento (`devDependencies`)

Nenhuma dependência de desenvolvimento declarada no `package.json`.

| Pacote | Estado |
|---|---|
| `jest` | ❌ Não instalado — necessário para a suíte de testes pretendida |
| `nodemon` | ❌ Não instalado — útil para desenvolvimento com hot-reload |
| `eslint` | ❌ Não instalado — nenhum linter configurado |

---

## Dependências Pretendidas (ainda não adicionadas)

Baseado na intenção do projeto, as seguintes dependências precisarão ser instaladas:

| Pacote | Propósito |
|---|---|
| `jsonwebtoken` | Geração e verificação de tokens JWT para autenticação |
| `bcrypt` ou `bcryptjs` | Hash seguro de senhas de usuários |
| `jest` | Framework de testes unitários e de integração |
| `dotenv` | Carregamento de variáveis de ambiente a partir de `.env` |

---

## Avisos de Dependência

| Aviso | Detalhe |
|---|---|
| **`better-sqlite3` não utilizado** | A dependência está declarada e instalada, mas não há nenhuma linha `require('better-sqlite3')` no código. Será necessária quando a camada de repositório for implementada. |
| **`"engines"` ausente** | O `package.json` não declara a versão do Node.js requerida. Adicionar `"engines": { "node": ">=26.0.0" }` previne execução acidental em versões incompatíveis. |
| **Script `"test"` ausente** | Não há script `"test"` em `package.json`. `npm test` vai falhar. |
| **Script `"dev"` ausente** | Não há script com hot-reload para desenvolvimento. |
