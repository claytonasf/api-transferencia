# API de Transferência Bancária

Uma API REST acadêmica que simula operações bancárias básicas: criação de contas, autenticação com JWT e transferências entre contas. Construída com Node.js, Express, SQLite e documentada com Swagger.

---

## 🎯 Objetivo

Este projeto foi desenvolvido como trabalho acadêmico para demonstrar na prática:

- Arquitetura em camadas (controllers, services, repositories, middlewares)
- Autenticação com JWT para dois perfis de usuário (administrador e cliente)
- Regras de negócio bancárias simples (validação de saldo, transações atômicas)
- Documentação de API com Swagger/OpenAPI
- Testes automatizados com Jest e supertest

### 🤖 Metodologia AI-DLC

O desenvolvimento seguiu o **AI-DLC (AI-Driven Development Life Cycle)**, um ciclo de vida de desenvolvimento assistido por IA que estrutura o trabalho em fases ordenadas com aprovação humana em cada etapa:

| Fase | O que foi feito |
|------|-----------------|
| **Ideação** | Captura de intenção, análise de viabilidade, definição de escopo e fluxos de API |
| **Incepção** | Engenharia reversa do código existente, descoberta de práticas, requisitos formais (FRs e NFRs), user stories |
| **Construção** | Plano de código aprovado, geração do código completo, 81 testes com 97.93% de cobertura, quality gates de CI |

Cada fase passou por revisão independente (product lead, arquiteto) antes da aprovação, garantindo rastreabilidade de cada requisito (`FR1.1` até `NFR5.1`) até o código e os testes que o implementam.

---

## 🛠️ Tecnologias utilizadas

| Tecnologia | Versão | Para que serve |
|-----------|--------|----------------|
| **Node.js** | **26** | Runtime JavaScript |
| **Express** | ^5 | Framework web para criar as rotas da API |
| **SQLite** (via better-sqlite3) | ^13 | Banco de dados local, sem instalação separada |
| **JWT** (via jsonwebtoken) | ^9 | Autenticação por token |
| **bcryptjs** | ^2 | Criptografia de senhas |
| **Swagger** (swagger-jsdoc + swagger-ui-express) | — | Documentação interativa da API |
| **Jest** + supertest | ^29 | Testes automatizados |
| **dotenv** | ^16 | Carrega variáveis de ambiente do arquivo `.env` |
| **Prettier** | — | Formatação automática do código |

---

## ✅ Pré-requisitos

Antes de começar, você precisa ter instalado na sua máquina:

- **Node.js versão 26** — baixe em [nodejs.org](https://nodejs.org)
- **npm** — vem junto com o Node.js

Para verificar se já tem a versão correta instalada:

```bash
node --version   # deve mostrar v26.x.x
npm --version
```

> ⚠️ **Importante:** o projeto foi desenvolvido e testado com Node.js 26. Versões mais antigas podem ter incompatibilidades com o `better-sqlite3`.

---

## 📦 Instalação

### 1. Clone ou baixe o projeto

Se você recebeu o projeto como arquivo `.zip`, extraia ele. Se estiver usando git:

```bash
git clone <url-do-repositório>
cd api-transferencia
```

### 2. Instale as dependências

```bash
npm install
```

Isso vai baixar todas as bibliotecas listadas no `package.json`. Pode demorar alguns segundos na primeira vez.

---

## ⚙️ Configuração do arquivo `.env`

O projeto usa um arquivo `.env` para guardar informações sensíveis (como a chave secreta do JWT) fora do código. Siga os passos:

### Passo 1 — Crie o arquivo `.env`

Copie o arquivo de exemplo:

```bash
# Windows (PowerShell)
copy .env.example .env

# Mac/Linux
cp .env.example .env
```

### Passo 2 — Edite o `.env`

Abra o arquivo `.env` em qualquer editor de texto. Ele vai conter:

```env
JWT_SECRET=your_secret_key_here
JWT_EXPIRES_IN=1h
DB_PATH=./database.sqlite
PORT=3000
```

Configure cada variável:

| Variável | O que é | O que colocar |
|---------|---------|---------------|
| `JWT_SECRET` | Chave secreta usada para assinar os tokens JWT | Qualquer string longa e aleatória, ex: `minha_chave_super_secreta_2024` |
| `JWT_EXPIRES_IN` | Tempo de validade do token | Deixe `1h` (1 hora) ou mude para `24h` se preferir |
| `DB_PATH` | Caminho do arquivo do banco de dados SQLite | Deixe `./database.sqlite` para criar na raiz do projeto |
| `PORT` | Porta em que o servidor vai rodar | Deixe `3000` ou mude se essa porta já estiver em uso |

> 🔒 **Atenção:** o arquivo `.env` está no `.gitignore` e **nunca** deve ser enviado para o GitHub. Ele contém informações sensíveis do seu ambiente.

---

## 🗄️ Inicializando o banco de dados

Antes de rodar o projeto pela primeira vez, você precisa criar as tabelas do banco e o usuário administrador:

```bash
npm run migrate
```

Você verá uma mensagem como:

```
Admin criado: username=admin, password=admin123
Migrations executadas com sucesso.
```

> Esse comando só precisa ser executado **uma vez**. Se você rodar de novo, ele não vai duplicar o admin.

---

## 🚀 Rodando o projeto

```bash
npm start
```

Se tudo estiver certo, você verá:

```
Servidor rodando na porta 3000
Documentação Swagger: http://localhost:3000/api-docs
```

Abra o navegador em **http://localhost:3000/api-docs** para ver e testar todos os endpoints da API de forma interativa.

---

## 🔑 Credenciais do administrador (seed)

O comando `npm run migrate` cria automaticamente um usuário administrador com as seguintes credenciais:

| Campo | Valor |
|-------|-------|
| username | `admin` |
| password | `admin123` |

Use essas credenciais para fazer login como administrador e criar contas de usuários. Ao criar uma conta, a API gera automaticamente um **número de conta de 6 dígitos** (ex.: `123456`) e o retorna na resposta — o usuário usa esse número para fazer login e realizar transferências.

---

## 📡 Endpoints disponíveis

| Método | Rota | Autenticação | Quem pode usar |
|--------|------|-------------|----------------|
| POST | `/admin/login` | Nenhuma | — |
| POST | `/auth/login` (accountNumber + password) | Nenhuma | — |
| POST | `/accounts` | JWT (admin) | Apenas administrador |
| POST | `/transfers` (accountNumber de origem/destino) | JWT (user) | Apenas usuário comum |
| GET | `/accounts/:accountNumber/balance` | JWT | Admin (qualquer conta) ou dono da conta |
| GET | `/accounts/:accountNumber/transfers` | JWT | Admin (qualquer conta) ou dono da conta |
| GET | `/api-docs` | Nenhuma | Swagger UI |

### Perfis e permissões

| Perfil | O que pode fazer |
|--------|-----------------|
| **Administrador** | Criar contas, consultar saldo e histórico de qualquer conta |
| **Usuário comum** | Fazer login com accountNumber, transferir da própria conta, consultar próprio saldo e histórico |

### Fluxo básico de uso

1. **Admin faz login** → `POST /admin/login` com `{ "username": "admin", "password": "admin123" }`
2. **Admin cria uma conta** → `POST /accounts` com o token JWT do admin — a resposta inclui o `accountNumber` gerado (ex.: `"123456"`)
3. **Usuário faz login** → `POST /auth/login` com `{ "accountNumber": "123456", "password": "senha" }`
4. **Usuário realiza transferência** → `POST /transfers` com `{ "fromAccountNumber": "123456", "toAccountNumber": "654321", "amount": 100 }`

---

## 🧪 Testes

Para rodar todos os testes automatizados:

```bash
npm test
```

Para ver o relatório de cobertura de código:

```bash
npm run test:coverage
```

O projeto tem **81 testes** cobrindo todas as camadas (banco, repositórios, serviços, middlewares e rotas), com **97.93% de cobertura de linhas**.

---

## 📁 Estrutura do projeto

```
api-transferencia/
├── src/
│   ├── app.js                    # Configuração do Express (sem o listen)
│   ├── database/
│   │   ├── database.js           # Conexão com o SQLite
│   │   └── migrations.js         # Cria tabelas e o admin de seed
│   ├── repositories/             # Acesso direto ao banco de dados
│   │   ├── admin.repository.js
│   │   ├── account.repository.js
│   │   └── transfer.repository.js
│   ├── services/                 # Regras de negócio
│   │   ├── auth.service.js
│   │   ├── account.service.js
│   │   └── transfer.service.js
│   ├── middlewares/              # Autenticação, permissões, erros
│   │   ├── auth.middleware.js
│   │   ├── role.middleware.js
│   │   └── error.middleware.js
│   └── controllers/              # Rotas HTTP
│       ├── auth.controller.js
│       ├── account.controller.js
│       └── transfer.controller.js
├── __tests__/                    # Testes automatizados
├── server.js                     # Ponto de entrada + Swagger
├── package.json
├── jest.config.js
├── .prettierrc
├── .env.example                  # Modelo do arquivo de configuração
└── .env                          # Suas configurações (não sobe no git)
```

---

## 🐛 Problemas comuns

**Erro: `Cannot find module 'better-sqlite3'`**
→ Rode `npm install` novamente. Se persistir, pode ser incompatibilidade com a versão do Node. Confirme que está usando Node 26 com `node --version`.

**Erro: `JWT_SECRET is not defined`**
→ O arquivo `.env` não foi criado ou está vazio. Siga os passos da seção de configuração.

**Porta 3000 já em uso**
→ Mude o valor de `PORT` no seu `.env` para outra porta, como `3001`.

**Banco de dados não encontrado**
→ Você precisa rodar `npm run migrate` antes de iniciar o servidor pela primeira vez.
