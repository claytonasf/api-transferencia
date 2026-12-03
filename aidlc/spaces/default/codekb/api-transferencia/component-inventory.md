# Inventário de Componentes

## Componentes Identificados

### 1. Servidor HTTP (`server.js` — bloco de inicialização)

| Atributo | Valor |
|---|---|
| **Responsabilidade** | Inicializa o Express, registra middlewares e sobe o servidor na porta 3000 |
| **Saúde** | ⚠️ Em Risco |
| **Motivo** | Porta hardcoded, sem configuração por ambiente, sem tratamento de erros de inicialização |

---

### 2. Configuração do Swagger (`server.js` — bloco swagger)

| Atributo | Valor |
|---|---|
| **Responsabilidade** | Gera e serve a documentação OpenAPI em `/api-docs` |
| **Saúde** | ⚠️ Em Risco |
| **Motivo** | Infraestrutura presente, mas documentação incorreta — endpoint documentado (`/usuarios`) não corresponde ao implementado (`/`) |

---

### 3. Rota `GET /` (`server.js` — handler inline)

| Atributo | Valor |
|---|---|
| **Responsabilidade** | Responde a requisições GET na raiz com dados hardcoded de usuários |
| **Saúde** | 🔴 Degradado |
| **Motivo** | Dados completamente hardcoded, sem lógica real, sem validação, sem persistência, sem autenticação — não representa nenhuma funcionalidade bancária |

---

### 4. Middleware `express.json()`

| Atributo | Valor |
|---|---|
| **Responsabilidade** | Faz o parse do corpo de requisições com `Content-Type: application/json` |
| **Saúde** | ✅ Saudável |
| **Motivo** | Configuração padrão e correta para uma API REST |

---

## Componentes Pretendidos (ausentes)

| Componente | Tipo | Estado |
|---|---|---|
| `authController` | Controller | ❌ Não existe |
| `userController` | Controller | ❌ Não existe |
| `transferController` | Controller | ❌ Não existe |
| `authService` | Service | ❌ Não existe |
| `userService` | Service | ❌ Não existe |
| `transferService` | Service | ❌ Não existe |
| `userRepository` | Repository | ❌ Não existe |
| `transferRepository` | Repository | ❌ Não existe |
| `authMiddleware` (JWT) | Middleware | ❌ Não existe |
| `errorHandler` | Middleware | ❌ Não existe |
| Conexão SQLite / `db.js` | Infraestrutura | ❌ Não existe |
| Scripts de migração | Infraestrutura | ❌ Não existe |
| Suíte de testes Jest | Testes | ❌ Não existe |

---

## Resumo de Saúde

| Rating | Quantidade |
|---|---|
| ✅ Saudável | 1 |
| ⚠️ Em Risco | 2 |
| 🔴 Degradado | 1 |

O único componente saudável é um middleware de terceiros (Express built-in). Os componentes criados pelo desenvolvedor estão em risco ou degradados, e os 13 componentes pretendidos pela arquitetura simplesmente não existem.
