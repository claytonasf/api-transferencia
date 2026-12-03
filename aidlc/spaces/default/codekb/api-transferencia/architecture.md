# Arquitetura

## Estilo Arquitetural Atual

**Monólito de arquivo único** — toda a aplicação vive em `server.js`. Não há separação de responsabilidades, camadas ou módulos.

```
server.js
  ├── Configuração do Express
  ├── Configuração do Swagger
  ├── Definição de rota inline
  └── Inicialização do servidor (app.listen)
```

Não existe estrutura de diretórios além do que o gerenciador de pacotes criou (`node_modules/`).

## Padrões Identificados

| Padrão | Presente? | Observação |
|---|---|---|
| Separação Controller / Service / Repository | ❌ Não | Tudo inline em `server.js` |
| Injeção de dependência | ❌ Não | — |
| Middleware de autenticação | ❌ Não | Nenhum middleware além do `express.json()` |
| Tratamento centralizado de erros | ❌ Não | Nenhum handler de erro registrado |
| Configuração por ambiente | ❌ Não | Porta hardcoded (3000) |
| ORM ou camada de acesso a dados | ❌ Não | `better-sqlite3` instalado mas não utilizado |

## Arquitetura Pretendida

A intenção documentada é uma arquitetura em camadas:

```
controllers/      ← Recebe requisições HTTP, delega para services
services/         ← Lógica de negócio (transferências, validações)
repositories/     ← Acesso ao banco de dados SQLite
middlewares/      ← JWT auth, validação de entrada, tratamento de erros
```

## Diagnóstico

O projeto não possui arquitetura implementada. A construção da estrutura de camadas é a primeira tarefa de desenvolvimento necessária antes de qualquer lógica de negócio.
