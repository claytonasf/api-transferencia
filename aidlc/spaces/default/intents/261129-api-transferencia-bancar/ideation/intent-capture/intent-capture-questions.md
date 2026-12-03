## Sources

- [desc] Initial description: "Preciso criar uma api de transferencia bancaria é um projeto academico preciso que use o swagger para documentar a api e usar o sqlite para banco de dados"
- [scope] Workflow-selected scope: `mvp`.

## Q1. [Product Owner] Qual problema de negócio estamos resolvendo?

Este projeto é acadêmico. Para entender o escopo e objetivos, precisamos saber qual problema ou necessidade motivou a criação desta API de transferência bancária.

A. Demonstrar conhecimento de desenvolvimento de APIs REST em um contexto bancário
B. Simular um sistema real de transferências entre contas (fins didáticos)
C. Explorar integração de tecnologias específicas (Swagger, SQLite, etc.)
D. Atender a um trabalho/projeto de disciplina com requisitos definidos pelo professor
E. Outro objetivo acadêmico específico
X. Other (please specify)

[Answer]: A

## Q2. [Product Owner] Quem são os usuários desta API?

Como é um projeto acadêmico, quem interagirá com a API?

A. Apenas o próprio desenvolvedor (uso local para demonstração)
B. Professor/avaliador que testará a API
C. Colegas de turma (uso compartilhado no ambiente acadêmico)
D. Simulação de clientes bancários (usuários fictícios para fins de teste)
E. Combinação de avaliador e demonstração pública
X. Other (please specify)

[Answer]: A

## Q3. [Product Owner] Quais são as funcionalidades essenciais desta primeira versão?

Considerando que o escopo é `mvp`, o que esta primeira versão da API DEVE fazer? Marque todas que se aplicam (pode selecionar mais de uma).

A. Criar/cadastrar contas bancárias
B. Consultar saldo de uma conta
C. Realizar transferência entre contas (débito em uma, crédito em outra)
D. Consultar histórico/extrato de transferências
E. Autenticação de usuários (login/senha ou token)
X. Other (please specify)

[Answer]: A, C, E — Criar contas bancárias (pelo admin), realizar transferência entre contas, e autenticação JWT (login separado para admin e usuário comum)

## Q4. [Product Owner] O que esta primeira versão NÃO precisa fazer?

O escopo selecionado é `mvp`. O que fica explicitamente fora desta versão?

A. Integração com bancos reais ou sistemas externos
B. Interface gráfica (front-end) — apenas a API
C. Envio de notificações (e-mail, SMS)
D. Relatórios avançados ou dashboards
E. Suporte a múltiplas moedas ou conversão cambial
X. Other (please specify)

[Answer]: A, B, C, D, E

## Q5. [Product Owner] Qual é a métrica de sucesso para este projeto?

Como você saberá que o projeto foi bem-sucedido?

A. A API funciona corretamente e passa nos testes do avaliador
B. A documentação Swagger está completa e clara
C. O código está organizado e segue boas práticas
D. A API cobre todos os requisitos definidos na disciplina
E. Consegue demonstrar o fluxo completo de transferência ponta a ponta
X. Other (please specify)

[Answer]: A, B, C, D, E

## Q6. [Product Owner] Existem requisitos técnicos obrigatórios além de Swagger e SQLite?

Há outras tecnologias, padrões ou restrições que o projeto deve seguir?

A. Linguagem específica (ex.: Node.js, Python, Java — qual?)
B. Framework específico (ex.: Express, FastAPI, Spring Boot)
C. Padrão de autenticação (ex.: JWT, Basic Auth)
D. Nenhum requisito adicional além de Swagger e SQLite
E. Há um documento de requisitos do professor que devo seguir
X. Other (please specify)

[Answer]: X — Node.js com Express, Swagger para documentação, SQLite para banco de dados. Autenticação JWT obrigatória para todas as rotas. Administrador cria contas; demais usuários autenticados realizam transferências e consultas. Estrutura de código organizada em camadas: controllers/ (roteamento apenas), services/ (regras de negócio), repositories/ (acesso ao banco de dados SQLite), middlewares/ (tratativas de requisição: autenticação JWT, validação, tratamento de erros).

## Q7. [Product Owner] Quem são os stakeholders e o que cada um espera?

Para um projeto acadêmico, quem tem interesse no resultado?

A. Apenas o professor avaliador (critérios de aprovação)
B. Professor + próprio desenvolvedor (aprendizado pessoal)
C. Professor + grupo de colegas (trabalho em grupo)
D. Nenhum stakeholder formal além do próprio desenvolvedor
E. Há uma banca ou apresentação pública
X. Other (please specify)

[Answer]: B

## Q8. [Developer] Regras de negócio para transferências

A API de transferência bancária precisa aplicar regras. Quais dessas regras são necessárias?

A. Verificar se a conta de origem tem saldo suficiente antes de transferir
B. Não permitir transferência para a mesma conta (origem = destino)
C. Registrar data e hora de cada transferência
D. Todas as anteriores (A + B + C)
E. Apenas saldo suficiente (A) é obrigatório; as demais são opcionais
X. Other (please specify)

[Answer]: A, B, C

## Q9. [Developer] Como o administrador obtém o token JWT para fazer login?

A. Rota pública de login (POST /auth/login) com credenciais do administrador
B. Administrador criado via seed/migration com credenciais fixas no banco
C. Ambos: seed com credenciais fixas + rota de login para obter o token
D. Não definido ainda
X. Other (please specify)

[Answer]: B

## Q10. [Developer] Usuários comuns também fazem login para obter JWT?

O sistema tem dois perfis: administrador (cria contas) e usuário comum (realiza transferências). Os usuários comuns também precisam de login para obter token?

A. Sim — a mesma rota POST /auth/login serve para admin e usuário comum
B. Sim — rotas de login separadas para admin e usuário comum
C. Não — apenas o admin faz login; usuários são identificados pelo número da conta
D. Não definido ainda
X. Other (please specify)

[Answer]: B

## Assumption Confirmation

Pressupostos a confirmar antes de prosseguir:

1. Consulta de saldo e histórico de transferências não foram explicitamente confirmados como requisitos do MVP, mas são necessários para o fluxo completo; serão incluídos como funcionalidades de apoio.
2. O token JWT será validado via middleware centralizado em `middlewares/` para todas as rotas protegidas.
3. Não há requisito de expiração configurável do token JWT nesta versão — um valor padrão razoável (ex.: 1 hora) será adotado.

- A. Accept assumptions
- B. Convert to follow-up questions

[Answer]: A. Accept assumptions

## Consolidated Summary Confirmation

- **Objetivo**: Demonstrar conhecimento de desenvolvimento de APIs REST em contexto bancário (projeto acadêmico)
- **Usuário principal**: O próprio desenvolvedor (uso local para demonstração)
- **Funcionalidades essenciais**: Criação de contas bancárias (pelo admin), realização de transferências entre contas, autenticação JWT, testes automatizados
- **Fora do escopo**: Integração com bancos reais, front-end, notificações, relatórios avançados, múltiplas moedas
- **Métricas de sucesso**: API funcionando, Swagger completo, código organizado, cobre todos os requisitos, fluxo completo demonstrável, testes
- **Stack e arquitetura**: Node.js + Express, Swagger, SQLite, JWT — `controllers/`, `services/`, `repositories/`, `middlewares/`
- **Perfis**: Admin (seed fixo, login separado, cria contas) e Usuário comum (login separado, realiza transferências)
- **Regras de negócio**: Verificar saldo suficiente, bloquear transferência para a mesma conta, registrar data/hora
- **Stakeholders**: Professor avaliador + desenvolvedor (aprendizado)
- **Pressupostos aceitos**: consulta de saldo/histórico incluídos como apoio; JWT via middleware centralizado; expiração padrão do token (ex.: 1h)

- Looks correct
- Request changes

[Answer]: Looks correct