# Feasibility Assessment — API de Transferência Bancária

> Upstream input: `aidlc/spaces/default/intents/261129-api-transferencia-bancar/ideation/intent-capture/intent-statement.md`

## Overall Verdict

**VIÁVEL** — O projeto é tecnicamente simples, bem delimitado e com stack tecnológica madura. Não há riscos bloqueantes. Os riscos identificados são baixos e gerenciáveis.

## Technical Feasibility

### Stack Analysis

| Componente | Tecnologia | Maturidade | Risco |
|------------|-----------|------------|-------|
| Runtime | Node.js 26 | Alta — LTS ativo | Baixo |
| Framework web | Express | Alta — padrão do mercado | Baixo |
| Banco de dados | SQLite (via `better-sqlite3` ou `sqlite3`) | Alta — adequado para uso local | Baixo |
| Autenticação | JWT (`jsonwebtoken`) | Alta — biblioteca amplamente usada | Baixo |
| Documentação API | Swagger (`swagger-ui-express` + `swagger-jsdoc`) | Alta | Baixo |
| Testes | Jest | Alta — padrão no ecossistema Node.js | Baixo |

**Avaliação**: Todas as tecnologias são bem estabelecidas, amplamente documentadas e compatíveis entre si. Node.js 26 é a versão atual — pacotes npm relevantes (`express`, `better-sqlite3`, `jsonwebtoken`, `swagger-ui-express`, `jest`) têm suporte completo nessa versão.

### Architecture Feasibility

A arquitetura em camadas definida (`controllers/`, `services/`, `repositories/`, `middlewares/`) é o padrão natural para APIs Express. Esta separação é:

- **Testável**: `services/` pode ser testado sem iniciar o servidor HTTP; `repositories/` pode usar banco em memória
- **Manutenível**: regras de negócio isoladas em `services/` não vazam para rotas
- **Implementável**: padrão bem documentado, sem dependências circulares

### Integration Feasibility

**Sem integrações externas** — a API é completamente autônoma. [Q1: A] Isso elimina qualquer risco de integração.

### Data Feasibility

SQLite é adequado para o caso de uso: dados locais, volume pequeno (projeto acadêmico), sem necessidade de concorrência multi-processo. Migration manual via `npm run migrate` é a abordagem mais simples e explícita. [Q6: A]

## Risk Summary

| ID | Risco | Probabilidade | Impacto | Mitigação |
|----|-------|--------------|---------|-----------|
| R1 | Compatibilidade de pacotes com Node.js 26 | Baixa | Médio | Verificar versões no `npm install`; usar `better-sqlite3` que tem suporte nativo ao Node 26 |
| R2 | Lógica de transferência com condição de corrida (race condition) | Baixa | Alto | Usar transação SQLite atômica na operação de transferência |
| R3 | Tokens JWT sem expiração adequada | Baixa | Médio | Definir `expiresIn` ao assinar o token (padrão: 1h) |
| R4 | Testes dependentes de banco real em vez de mock | Média | Médio | Usar banco SQLite em memória (`:memory:`) nos testes de repository |

## Assumptions

- [assumption] Node.js 26 é compatível com todos os pacotes npm do projeto (Express, better-sqlite3, jsonwebtoken, jest). Esta é a versão mais recente e ainda pode não ter suporte LTS — verificar durante setup.
- [assumption] O ambiente de execução é Windows local (inferido do ambiente de desenvolvimento). SQLite e Node.js funcionam em Windows sem configuração especial.
- [assumption] Não há requisito de persistência entre reinicializações além do banco SQLite — sem cache externo, sessões em memória etc.

## Conclusion

O projeto é viável sem ressalvas. A stack é simples, o domínio é bem compreendido, e os únicos riscos técnicos (transação atômica para transferências, expiração de token) são tratamentos pontuais e bem conhecidos na comunidade Node.js.
