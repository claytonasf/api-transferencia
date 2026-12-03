# Team-Level Rules

> This team's affirmed practices and corrections. Loaded after `org.md` as
> strict-additive guidance.
> Populated by the practices-discovery affirmation gate. Edit at the gate,
> not directly.

## Way of Working

Feature branches de vida curta para cada unidade de trabalho, com merge para `main` via squash. [Q1: B]

- Cada feature branch cobre uma unidade (ex.: `feature/auth`, `feature/accounts`, `feature/transfers`)
- Branches resolvem em 1–3 dias
- Branch base e destino do merge: `main`
- **Integration branch**: main

## Walking Skeleton

Sem preferência definida — a construção seguirá a ordem das unidades planejadas sem exigir uma fatia de integração prévia obrigatória. [Q2: C]

## Testing Posture

Methodology: test-after
Ordering: implementar cada camada aplicável, depois escrever e executar os testes dessa camada.

- **Framework**: Jest + supertest (testes de integração de rotas HTTP)
- **Piso de cobertura**: 80% de linhas (piso de escopo `mvp`)
- **Banco nos testes**: SQLite em memória (`:memory:`) para isolamento
- **Scripts**: `npm test` e `npm run test:coverage` em `package.json`

## Guard Policy

<!-- Affirmed by the team. Mode: strict, relaxed, or off. Strict here holds for every intent, whatever one person asks in chat; relaxed or off here applies to every intent whose policy came from its scope, unless project.md or the person sets another; changing this line changes it. A section under the retired Change Control heading, written by an earlier release, is still read. -->

## Deployment

Execução local apenas. [Q4: A]

- Comando: `npm start` (Node.js direto)
- Porta: 3000
- Segredos: variáveis de ambiente via `.env` (usando `dotenv`)
- `.env` listado no `.gitignore`
- Rollback: substituir commit e reiniciar

## Code Style

Prettier para formatação automática; sem ESLint. [Q5: B]

- **Formatter**: Prettier (`.prettierrc` na raiz)
- **Linter**: nenhum
- **Nomenclatura**: `camelCase` para variáveis e funções, `PascalCase` para classes, `kebab-case` para nomes de arquivos
- **Módulos**: CommonJS (`require`/`module.exports`)
- **Aspas**: simples (Prettier config)
- **Ponto e vírgula**: obrigatório (Prettier config)
## Forbidden

<!-- Team-specific forbidden patterns -->

## Mandated

<!-- Team-specific mandates -->

## Corrections

<!-- Self-learning loop appends here. -->
