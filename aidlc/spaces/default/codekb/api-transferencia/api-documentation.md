# Documentação de API

## Estado da Documentação

O projeto inclui Swagger (OpenAPI 3.0) configurado via `swagger-jsdoc` e `swagger-ui-express`. A UI do Swagger está acessível em `http://localhost:3000/api-docs` quando o servidor está rodando.

**Problema crítico:** há uma divergência entre o endpoint documentado e o endpoint real implementado.

---

## Endpoints Implementados

### `GET /`

| Campo | Valor |
|---|---|
| **Método** | GET |
| **Caminho** | `/` |
| **Autenticação** | Nenhuma |
| **Descrição** | Retorna lista hardcoded de usuários |
| **Resposta 200** | `[{ "id": 1, "nome": "Clayton" }, { "id": 2, "nome": "João" }]` |

**Contrato de resposta (inferido do código):**
```json
[
  { "id": 1, "nome": "string" },
  { "id": 2, "nome": "string" }
]
```

---

## Endpoints Documentados no Swagger (mas NÃO implementados)

### `GET /usuarios`

O comentário JSDoc em `server.js` documenta este endpoint:

```yaml
/usuarios:
  get:
    summary: Lista os usuários
    responses:
      200:
        description: Lista retornada com sucesso
```

Este endpoint **não existe** no código. A anotação `@openapi` está associada ao handler de `GET /`, mas o caminho documentado é `/usuarios` — a documentação e a implementação estão desconectadas.

---

## Endpoints Pretendidos (não implementados)

Com base na intenção do projeto, os seguintes endpoints precisam ser criados do zero:

| Método | Caminho | Descrição |
|---|---|---|
| POST | `/auth/login` | Autenticação de usuário, retorna JWT |
| POST | `/usuarios` | Criação de conta de usuário |
| GET | `/usuarios/:id` | Consulta de conta |
| POST | `/transferencias` | Realiza uma transferência entre contas |
| GET | `/transferencias` | Lista transferências (admin) |
| GET | `/transferencias/:id` | Detalhe de uma transferência |

---

## Diagnóstico de Documentação

| Item | Estado |
|---|---|
| Swagger UI configurado | ✅ Sim |
| OpenAPI spec gerada | ✅ Sim (via swagger-jsdoc) |
| Endpoints documentados batem com implementação | ❌ Não — `/usuarios` documentado, `/` implementado |
| Schemas de request/response definidos | ❌ Não |
| Autenticação documentada | ❌ Não |
| Exemplos de payload | ❌ Não |

A infraestrutura de documentação está presente, mas o conteúdo documentado é incorreto e incompleto.
