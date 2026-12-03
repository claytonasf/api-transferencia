# CI Configuration — API de Transferência Bancária

> Upstream inputs:
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/construction/code-generation/code-summary.md`
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/construction/build-and-test/build-and-test-summary.md`
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/construction/build-and-test/test-results.md`

## Estratégia de CI

Projeto acadêmico de execução local — sem pipeline CI/CD externo. Os scripts npm funcionam como o pipeline local.

## Pipeline Local (npm scripts)

```bash
# Verificar qualidade antes de qualquer commit
npm test                # 81 testes, todos devem passar
npm run test:coverage   # Cobertura deve ser >= 80%

# Executar o projeto
npm run migrate         # Inicializar banco (apenas 1x)
npm start               # Servidor em http://localhost:3000
```

## Branch Strategy

Feature branches → `main` (squash merge), conforme `team.md`:

```
feature/<nome-da-feature>
       ↓ (npm test passa)
     main
```

## Quality Gate Local

Antes de fazer commit/merge para `main`:

1. `npm test` deve passar sem falhas
2. Cobertura de linhas deve ser ≥ 80% (`npm run test:coverage`)

## Scripts em package.json

```json
{
  "scripts": {
    "start": "node server.js",
    "migrate": "node src/database/migrations.js",
    "test": "jest",
    "test:coverage": "jest --coverage"
  }
}
```

## Resultado atual

- **81 testes passando** / 0 falhas
- **97.93% cobertura de linhas** (piso: 80%) ✅
