# Evidence — Practices Discovery

> Upstream inputs:
> - `aidlc/spaces/default/codekb/api-transferencia/code-structure.md`
> - `aidlc/spaces/default/codekb/api-transferencia/technology-stack.md`
> - `aidlc/spaces/default/codekb/api-transferencia/dependencies.md`
> - `aidlc/spaces/default/codekb/api-transferencia/code-quality-assessment.md`
> - `aidlc/spaces/default/codekb/api-transferencia/architecture.md`
> - `aidlc/spaces/default/codekb/api-transferencia/business-overview.md`

## Arquivos inspecionados

| Arquivo | Tamanho | O que revela |
|---------|---------|-------------|
| `server.js` | ~36 linhas | Framework Express, Swagger configurado, uma rota GET /, CommonJS |
| `package.json` | ~15 linhas | 4 dependências de produção, script `start` apenas |
| `node_modules/` | — | Dependências instaladas: express, better-sqlite3, swagger-jsdoc, swagger-ui-express |
| `.gitignore` | — | Padrão Node.js |

## O que está presente

- Express 5.x configurado e funcional
- swagger-jsdoc + swagger-ui-express configurados com rota `/api-docs`
- better-sqlite3 instalado (mas sem uso)
- Padrão CommonJS (`require`)

## O que está ausente e sua implicação

| Ausência | Implicação |
|---------|------------|
| Sem git history / commits | Não há evidência de branching strategy — definida por entrevista [Q1] |
| Sem CI configuration | Não há pipeline automatizado — fora do escopo MVP |
| Sem arquivos de teste | Sem evidência de postura de testes — definida por entrevista [Q3] |
| Sem `.eslintrc` / `.prettierrc` | Sem config de estilo — definida por entrevista [Q5] |
| Sem `.env` / `.env.example` | Sem gestão de segredos — mandatado como prática |
| Sem pastas `controllers/`, `services/`, `repositories/`, `middlewares/` | Arquitetura em camadas a ser construída |
| Sem JWT (`jsonwebtoken`) | Dependência de autenticação a ser adicionada |
| Sem `dotenv` | Gestão de `.env` a ser adicionada |
| Sem `nodemon` / `ts-node` | Dev experience básica; `npm start` suficiente para MVP |
| Sem script `test` em `package.json` | Jest e supertest a serem adicionados como devDependencies |

## Decisões tomadas por entrevista (sem evidência em código)

| Área | Decisão | Fonte |
|------|---------|-------|
| Branching | Feature branches de vida curta → `main` | [Q1: B] |
| Walking skeleton | Sem preferência | [Q2: C] |
| Testing | Test-after, Jest + supertest, 80% cobertura | [Q3: A] |
| Deployment | npm start, porta 3000, .env | [Q4: A] |
| Code style | Apenas Prettier, sem ESLint | [Q5: B] |
