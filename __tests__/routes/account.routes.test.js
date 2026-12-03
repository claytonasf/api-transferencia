const request = require('supertest');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

let app;
let db;
let adminToken, userToken, accountId;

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

  const adminHash = bcrypt.hashSync('admin123', 10);
  const adminRow = db.prepare('INSERT INTO admins (username, password_hash) VALUES (?, ?)').run('admin', adminHash);

  adminToken = jwt.sign({ id: adminRow.lastInsertRowid, role: 'admin' }, 'test-secret', { expiresIn: '1h' });

  app = require('../../src/app');
});

afterAll(() => {
  const { closeDb } = require('../../src/database/database');
  closeDb();
});

describe('POST /accounts', () => {
  test('admin deve criar conta com sucesso', async () => {
    const res = await request(app)
      .post('/accounts')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ owner: 'Maria', password: 'senha123', initialBalance: 1000 });
    expect(res.status).toBe(201);
    expect(res.body.owner).toBe('Maria');
    accountId = res.body.id;
    userToken = jwt.sign({ id: accountId, role: 'user' }, 'test-secret', { expiresIn: '1h' });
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

describe('GET /accounts/:id/balance', () => {
  test('deve retornar saldo da própria conta', async () => {
    const res = await request(app)
      .get(`/accounts/${accountId}/balance`)
      .set('Authorization', `Bearer ${userToken}`);
    expect(res.status).toBe(200);
    expect(res.body.balance).toBeDefined();
  });

  test('deve retornar 403 para conta alheia', async () => {
    const otherToken = jwt.sign({ id: 9999, role: 'user' }, 'test-secret', { expiresIn: '1h' });
    const res = await request(app)
      .get(`/accounts/${accountId}/balance`)
      .set('Authorization', `Bearer ${otherToken}`);
    expect(res.status).toBe(403);
  });

  test('deve retornar 404 para conta inexistente', async () => {
    const token = jwt.sign({ id: 9999, role: 'user' }, 'test-secret', { expiresIn: '1h' });
    const res = await request(app).get('/accounts/9999/balance').set('Authorization', `Bearer ${token}`);
    expect(res.status).toBe(404);
  });
});

describe('GET /accounts/:id/transfers', () => {
  test('deve retornar histórico da própria conta', async () => {
    const res = await request(app)
      .get(`/accounts/${accountId}/transfers`)
      .set('Authorization', `Bearer ${userToken}`);
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('deve retornar 401 sem token', async () => {
    const res = await request(app).get(`/accounts/${accountId}/transfers`);
    expect(res.status).toBe(401);
  });
});
