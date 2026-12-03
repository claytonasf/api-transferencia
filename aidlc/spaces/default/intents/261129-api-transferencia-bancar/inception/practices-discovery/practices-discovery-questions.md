## Sources

- [desc] Initial description: "Preciso criar uma api de transferencia bancaria é um projeto academico preciso que use o swagger para documentar a api e usar o sqlite para banco de dados"
- [scope] Workflow-selected scope: `mvp`.

## Q1. [Developer] Como você quer trabalhar com branches e commits?

A. Trunk-based direto em main (simples, solo)
B. Feature branches mesmo sendo solo (mais organizado)
C. Sem preferência — pode definir
X. Other (please specify)

[Answer]: B — feature branches mesmo sendo solo

## Q2. [Developer] Quer construir uma fatia fina funcional primeiro antes de continuar?

A. Sim — validar a arquitetura primeiro com uma fatia funcional ponta a ponta
B. Não — construir por tema (todas as rotas de auth, depois contas, etc.)
C. Sem preferência — pode definir
X. Other (please specify)

[Answer]: C — sem preferência

## Q3. [Developer] Como você quer escrever os testes?

A. Test-after — implemento o código, depois escrevo os testes
B. TDD — escrevo o teste antes do código
C. Sem preferência — pode definir
X. Other (please specify)

[Answer]: A — test-after com Jest e supertest, piso 80% cobertura

## Q4. [Developer] Como o projeto será executado localmente?

A. npm start local, porta 3000, .env para segredos
B. Porta diferente
C. Scripts adicionais (ex.: npm run dev com nodemon)
X. Other (please specify)

[Answer]: A — npm start local porta 3000, .env para segredos

## Q5. [Developer] Estilo de código — formatter e linter?

A. Prettier + ESLint airbnb-base
B. Apenas Prettier, sem ESLint
C. Sem formatter/linter
D. ESLint com outro config
X. Other (please specify)

[Answer]: B — apenas Prettier, sem ESLint

## Consolidated Summary Confirmation

- **Way of Working**: Feature branches de vida curta, merge para `main` [Q1: B]
- **Walking Skeleton**: Sem preferência — sem fatia fina obrigatória [Q2: C]
- **Testing Posture**: Test-after, Jest + supertest, piso 80% cobertura de linhas [Q3: A]
- **Deployment**: `npm start` local, porta 3000, segredos em `.env` [Q4: A]
- **Code Style**: Apenas Prettier (sem ESLint), `camelCase` variáveis, `kebab-case` arquivos, CommonJS [Q5: B]

- Looks correct
- Request changes

[Answer]: Looks correct
