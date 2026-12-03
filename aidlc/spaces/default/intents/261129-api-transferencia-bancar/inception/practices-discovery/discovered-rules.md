# Discovered Rules — API de Transferência Bancária

> Upstream inputs:
> - `aidlc/spaces/default/codekb/api-transferencia/code-structure.md`
> - `aidlc/spaces/default/codekb/api-transferencia/technology-stack.md`
> - `aidlc/spaces/default/codekb/api-transferencia/dependencies.md`
> - `aidlc/spaces/default/codekb/api-transferencia/code-quality-assessment.md`
> - `aidlc/spaces/default/codekb/api-transferencia/architecture.md`

## Regras inferidas das evidências

- ALWAYS usar Express como framework HTTP (evidência: `package.json` express ^5.3.0)
- ALWAYS usar `express.json()` como middleware de parse do body (evidência: `server.js` linha 8)
- ALWAYS documentar todas as rotas com anotações swagger-jsdoc (evidência: `server.js` anotação `@openapi`)
- ALWAYS usar `better-sqlite3` para acesso ao SQLite (evidência: `package.json` better-sqlite3 ^13.2.0)
- NEVER retornar dados hardcoded em rotas de produção (evidência: `server.js` retorna array fixo sem banco)

## Regras mandatadas pela arquitetura

- ALWAYS separar controllers, services, repositories e middlewares em diretórios próprios (decisão arquitetural confirmada)
- ALWAYS validar token JWT em todas as rotas protegidas via middleware centralizado em `middlewares/`
- ALWAYS implementar middleware global de tratamento de erros em Express
- ALWAYS inicializar o banco via script de migration (`npm run migrate`) antes da primeira execução
- ALWAYS armazenar `JWT_SECRET` e demais segredos em variável de ambiente (`.env`), nunca em código
- NEVER colocar regras de negócio em controllers (apenas roteamento)
- NEVER acessar o banco de dados diretamente nos services (apenas via repositories)

## Regras de qualidade e estilo

- ALWAYS usar Prettier para formatação automática; configurar `.prettierrc` na raiz
- ALWAYS usar Jest e supertest como ferramentas de teste; adicionar como devDependencies
- ALWAYS incluir scripts `test` e `test:coverage` em `package.json`
- ALWAYS listar `.env` no `.gitignore`
- ALWAYS usar banco SQLite em memória (`:memory:`) nos testes para isolamento
