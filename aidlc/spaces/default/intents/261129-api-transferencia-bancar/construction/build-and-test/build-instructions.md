# Build Instructions — API de Transferência Bancária

> Upstream inputs:
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/construction/code-generation/code-generation-plan.md`
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/construction/code-generation/unit-test-instructions.md`
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/construction/code-generation/code-summary.md`

## Pré-requisitos

- Node.js versão 26
- npm

## Passos para executar

```bash
# 1. Instalar dependências
npm install

# 2. Configurar variáveis de ambiente
cp .env.example .env
# Edite .env e defina JWT_SECRET (qualquer string secreta)

# 3. Inicializar banco de dados e criar admin
npm run migrate

# 4. Iniciar servidor
npm start
```

## Verificar funcionamento

- API: `http://localhost:3000`
- Swagger: `http://localhost:3000/api-docs`

## Credenciais do admin (seed)

- POST /admin/login: `{ "username": "admin", "password": "admin123" }`

## Executar testes

```bash
npm test                # Executa todos os testes
npm run test:coverage   # Com relatório de cobertura
```

## Resultado esperado

- 81 testes passando
- Cobertura de linhas: ~97.93% (piso: 80%)
