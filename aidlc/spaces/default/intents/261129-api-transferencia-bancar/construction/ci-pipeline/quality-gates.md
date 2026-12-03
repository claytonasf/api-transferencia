# Quality Gates — API de Transferência Bancária

> Upstream inputs:
> - `aidlc/spaces/default/intents/261129-api-transferencia-bancar/construction/build-and-test/test-results.md`

## Gates Definidos

| Gate | Critério | Status atual |
|------|----------|-------------|
| Testes passando | `npm test` — 0 falhas | ✅ 81/81 |
| Cobertura de linhas | ≥ 80% | ✅ 97.93% |
| Cobertura de branches | — (informativo) | ✅ 90.32% |
| Servidor inicia | `npm start` sem erros após `npm run migrate` | ✅ verificado |
| Swagger acessível | GET /api-docs retorna 200 | ✅ configurado |

## Como verificar antes do merge

```bash
npm test                 # deve mostrar: Tests: 81 passed
npm run test:coverage    # deve mostrar: Lines: > 80%
```

## Resultado: PASSOU ✅

Todos os quality gates foram atendidos.
