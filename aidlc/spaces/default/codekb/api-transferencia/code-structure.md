# Estrutura de Código

## Layout de Diretórios (estado atual)

```
api-transferencia/
├── node_modules/          ← Dependências instaladas (gerenciado pelo npm)
├── .gitignore             ← Arquivo de exclusões do Git
├── package.json           ← Manifesto do projeto (dependências e scripts)
├── package-lock.json      ← Lock de versões das dependências
└── server.js              ← Ponto de entrada e único arquivo de código-fonte
```

Não existe nenhum subdiretório de código-fonte criado pelo desenvolvedor.

## Ponto de Entrada

| Arquivo | Função |
|---|---|
| `server.js` | Único ponto de entrada. Inicializa Express, configura Swagger, registra rotas e sobe o servidor. |

## Arquivos Fonte (inventário completo)

| Arquivo | Linhas | Conteúdo |
|---|---|---|
| `server.js` | ~36 | Configuração completa da aplicação |
| `package.json` | ~18 | Manifesto npm |

## Estrutura Pretendida (não existe ainda)

```
api-transferencia/
├── controllers/
│   ├── authController.js
│   ├── userController.js
│   └── transferController.js
├── services/
│   ├── authService.js
│   ├── userService.js
│   └── transferService.js
├── repositories/
│   ├── userRepository.js
│   └── transferRepository.js
├── middlewares/
│   ├── authMiddleware.js
│   └── errorHandler.js
├── migrations/
│   └── 001_initial_schema.js
├── tests/
│   └── *.test.js
├── server.js
└── package.json
```

## Observações

- Nenhum dos diretórios pretendidos (`controllers/`, `services/`, `repositories/`, `middlewares/`) existe.
- Não há arquivo de configuração de banco de dados, script de migração, nem arquivos de teste.
- O projeto é funcionalmente um scaffold de servidor vazio.
