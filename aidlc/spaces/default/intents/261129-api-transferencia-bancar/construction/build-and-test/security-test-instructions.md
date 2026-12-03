# Security Test Instructions

Testes de segurança cobertos nas suites existentes:
- JWT inválido/expirado → 401 (auth.middleware.test.js)
- Acesso sem permissão → 403 (role.middleware.test.js)
- Senhas com bcrypt — nunca em texto plano (migrations.test.js)
- JWT_SECRET em variável de ambiente — nunca hardcoded
