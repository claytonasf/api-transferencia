const request = require('supertest');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

let app;
let db;
let adminToken, userToken, accountNumber;

beforeAll(() => {
  process.env.DB_PATH = ':memory:';
  process.env.JWT_SECRET = 'test-secret';
  jest.resetModules();

  const { getDb } = require('../../src/database/database');
  db = getDb();
  db.exec(`
    CREATE TABLE admins (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL
    );
    CREATE TABLE accounts (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      account_number TEXT NOT NULL UNIQUE,
      owner TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      balance REAL NOT NULL DEFAULT 0
    );
    CREATE TABLE transfers (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      from_account_id INTEGER NOT NULL,
      to_account_id INTEGER NOT NULL,
      amount REAL NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  adminToken = jwt.sign({ id: 1, role: 'admin' }, 'test-secret', { expiresIn: '1h' });
  app = require('../../src/app');
});

afterAll(() => {
  const { closeDb } = require('../../src/database/database');
  closeDb();
});

describe('POST /accounts', () => {
  test('admin deve criar conta e receber accountNumber gerado', async () => {
    const res = await request(app)
      .post('/accounts')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ owner: 'Maria', password: 'senha123', initialBalance: 1000 });
    expect(res.status).toBe(201);
    expect(res.body.owner).toBe('Maria');
    expect(res.body.accountNumber).toBeDefined();
    expect(res.body.accountNumber).toMatch(/^\d{6}$/);
    accountNumber = res.body.accountNumber;
    const { getDb } = require('../../src/database/database');
    const acc = getDb().prepare('SELECT * FROM accounts WHERE account_number = ?').get(accountNumber);
    userToken = jwt.sign({ id: acc.id, role: 'user' }, 'test-secret', { expiresIn: '1h' });
  });

  test('números de conta gerados devem ser únicos', async () => {
    const res1 = await request(app)
      .post('/accounts')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ owner: 'A', password: 's1', initialBalance: 100 });
    const res2 = await request(app)
      .post('/accounts')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ owner: 'B', password: 's2', initialBalance: 100 });
    expect(res1.body.accountNumber).not.toBe(res2.body.accountNumber);
  });

  test('deve retornar 401 sem token', async () => {
    const res = await request(app).post('/accounts').send({ owner: 'X', password: 'y', initialBalance: 0 });
    expect(res.status).toBe(401);
  });

  test('deve retornar 403 para usuário comum', async () => {
    const res = await request(app)
      .post('/accounts')
      .set('Authorization', `Bearer ${userToken}`)
      .send({ owner: 'Y', password: 'z', initialBalance: 100 });
    expect(res.status).toBe(403);
  });

  test('deve retornar 400 para saldo negativo', async () => {
    const res = await request(app)
      .post('/accounts')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ owner: 'Z', password: 'w', initialBalance: -10 });
    expect(res.status).toBe(400);
  });
});

describe('GET /accounts/:accountNumber/balance', () => {
  test('usuário deve consultar saldo da própria conta', async () => {
    const res = await request(app)
      .get(`/accounts/${accountNumber}/balance`)
      .set('Authorization', `Bearer ${userToken}`);
    expect(res.status).toBe(200);
    expect(res.body.balance).toBeDefined();
    expect(res.body.accountNumber).toBe(accountNumber);
  });

  test('admin deve consultar saldo de qualquer conta', async () => {
    const res = await request(app)
      .get(`/accounts/${accountNumber}/balance`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
  });

  test('deve retornar 403 para conta alheia (usuário)', async () => {
    const otherToken = jwt.sign({ id: 9999, role: 'user' }, 'test-secret', { expiresIn: '1h' });
    const res = await request(app)
      .get(`/accounts/${accountNumber}/balance`)
      .set('Authorization', `Bearer ${otherToken}`);
    expect(res.status).toBe(403);
  });

  test('deve retornar 404 para conta inexistente', async () => {
    const res = await request(app).get('/accounts/999999/balance').set('Authorization', `Bearer ${adminToken}`);
    expect(res.status).toBe(404);
  });
});

describe('GET /accounts/:accountNumber/transfers', () => {
  test('deve retornar histórico da própria conta', async () => {
    const res = await request(app)
      .get(`/accounts/${accountNumber}/transfers`)
      .set('Authorization', `Bearer ${userToken}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('admin deve ver histórico de qualquer conta', async () => {
    const res = await request(app)
      .get(`/accounts/${accountNumber}/transfers`)
      .set('Authorization', `Bearer ${adminToken}`);
    expect(res.status).toBe(200);
  });

  test('deve retornar 401 sem token', async () => {
    const res = await request(app).get(`/accounts/${accountNumber}/transfers`);
    expect(res.status).toBe(401);
  });
});
