const request = require('supertest');
const bcrypt = require('bcryptjs');

let app;
let db;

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
  db.prepare('INSERT INTO admins (username, password_hash) VALUES (?, ?)').run('admin', adminHash);

  const userHash = bcrypt.hashSync('user123', 10);
  db.prepare('INSERT INTO accounts (owner, password_hash, balance) VALUES (?, ?, ?)').run('João', userHash, 500);

  app = require('../../src/app');
});

afterAll(() => {
  const { closeDb } = require('../../src/database/database');
  closeDb();
});

describe('POST /admin/login', () => {
  test('deve retornar token para credenciais válidas', async () => {
    const res = await request(app).post('/admin/login').send({ username: 'admin', password: 'admin123' });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  test('deve retornar 401 para senha errada', async () => {
    const res = await request(app).post('/admin/login').send({ username: 'admin', password: 'errada' });
    expect(res.status).toBe(401);
  });

  test('deve retornar 401 para usuário inexistente', async () => {
    const res = await request(app).post('/admin/login').send({ username: 'naoexiste', password: 'qualquer' });
    expect(res.status).toBe(401);
  });
});

describe('POST /auth/login', () => {
  test('deve retornar token para credenciais válidas', async () => {
    const res = await request(app).post('/auth/login').send({ accountId: 1, password: 'user123' });
    expect(res.status).toBe(200);
    expect(res.body.token).toBeDefined();
  });

  test('deve retornar 401 para senha errada', async () => {
    const res = await request(app).post('/auth/login').send({ accountId: 1, password: 'errada' });
    expect(res.status).toBe(401);
  });

  test('deve retornar 401 para conta inexistente', async () => {
    const res = await request(app).post('/auth/login').send({ accountId: 9999, password: 'qualquer' });
    expect(res.status).toBe(401);
  });
});
