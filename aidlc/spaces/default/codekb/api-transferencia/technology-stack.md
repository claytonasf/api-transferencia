# Stack Tecnológica

## Runtime e Plataforma

| Tecnologia | Versão Mínima Requerida | Estado |
|---|---|---|
| **Node.js** | Não especificado no `package.json` (campo `engines` ausente) | ✅ Em uso |
| **npm** | Detectado via `package-lock.json` | ✅ Em uso |

> **Nota:** O projeto pretende usar Node.js 26. A versão mínima não está declarada no `package.json` (`"engines"` ausente). Isso deve ser corrigido.

---

## Frameworks e Bibliotecas

| Tecnologia | Papel | Versão Declarada | Estado |
|---|---|---|---|
| **Express** | Framework HTTP / roteamento | `^5.3.0` | ✅ Em uso (versão 5 — release candidate estável) |
| **swagger-jsdoc** | Geração de spec OpenAPI a partir de comentários JSDoc | `^6.3.0` | ✅ Em uso |
| **swagger-ui-express** | Servir a UI do Swagger em `/api-docs` | `^5.0.1` | ✅ Em uso |
| **better-sqlite3** | Driver SQLite síncrono para Node.js | `^13.2.0` | ⚠️ Instalado, não utilizado |

---

## Tecnologias Pretendidas (não instaladas / não configuradas)

| Tecnologia | Papel | Estado |
|---|---|---|
| **jsonwebtoken** | Geração e verificação de tokens JWT | ❌ Não instalado |
| **bcrypt** / **bcryptjs** | Hash de senhas | ❌ Não instalado |
| **Jest** | Framework de testes | ❌ Não instalado |
| **dotenv** | Gestão de variáveis de ambiente | ❌ Não instalado |
| **Node.js 26** | Runtime pretendido | ❌ Versão não fixada |

---

## Formato de Dados

| Item | Valor |
|---|---|
| **Formato de requisição/resposta** | JSON (via `express.json()`) |
| **Esquema de banco de dados** | SQLite (intencionado, não implementado) |

---

## Observações de Versão

- **Express 5** está em uso. É uma versão mais recente que o Express 4 (ainda amplamente usado em produção). O Express 5 tem mudanças de comportamento em tratamento de erros assíncronos — middlewares de erro assíncronos funcionam nativamente. A equipe deve estar ciente disso ao implementar handlers de erro.
- **better-sqlite3 `^13.x`** é uma versão moderna e compatível com Node.js 22+. Adequado para o Node.js 26 pretendido.
