const request = require('supertest');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

let app;
let db;
let userToken1, userToken2, adminToken;
let acc1Number, acc2Number, acc1Id, acc2Id;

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

  const hash = bcrypt.hashSync('senha', 10);
  const r1 = db.prepare('INSERT INTO accounts (account_number, owner, password_hash, balance) VALUES (?, ?, ?, ?)').run('111111', 'Alice', hash, 1000);
  const r2 = db.prepare('INSERT INTO accounts (account_number, owner, password_hash, balance) VALUES (?, ?, ?, ?)').run('222222', 'Bob', hash, 500);
  acc1Id = r1.lastInsertRowid;
  acc2Id = r2.lastInsertRowid;
  acc1Number = '111111';
  acc2Number = '222222';

  userToken1 = jwt.sign({ id: acc1Id, role: 'user' }, 'test-secret', { expiresIn: '1h' });
  userToken2 = jwt.sign({ id: acc2Id, role: 'user' }, 'test-secret', { expiresIn: '1h' });
  adminToken = jwt.sign({ id: 1, role: 'admin' }, 'test-secret', { expiresIn: '1h' });

  app = require('../../src/app');
});

afterAll(() => {
  const { closeDb } = require('../../src/database/database');
  closeDb();
});

describe('POST /transfers', () => {
  test('deve realizar transferência válida usando accountNumber', async () => {
    const res = await request(app)
      .post('/transfers')
      .set('Authorization', `Bearer ${userToken1}`)
      .send({ fromAccountNumber: acc1Number, toAccountNumber: acc2Number, amount: 100 });
    expect(res.status).toBe(201);
    expect(res.body.amount).toBe(100);
    expect(res.body.timestamp).toBeDefined();
    expect(res.body.from).toMatchObject({ accountNumber: acc1Number, owner: 'Alice' });
    expect(res.body.to).toMatchObject({ accountNumber: acc2Number, owner: 'Bob' });
    expect(res.body.fromAccountId).toBeUndefined();
    expect(res.body.toAccountId).toBeUndefined();
  });

  test('deve retornar 401 sem token', async () => {
    const res = await request(app)
      .post('/transfers')
      .send({ fromAccountNumber: acc1Number, toAccountNumber: acc2Number, amount: 50 });
    expect(res.status).toBe(401);
  });

  test('deve retornar 403 para admin', async () => {
    const res = await request(app)
      .post('/transfers')
      .set('Authorization', `Bearer ${adminToken}`)
      .send({ fromAccountNumber: acc1Number, toAccountNumber: acc2Number, amount: 50 });
    expect(res.status).toBe(403);
  });

  test('deve retornar 400 para mesma conta', async () => {
    const res = await request(app)
      .post('/transfers')
      .set('Authorization', `Bearer ${userToken1}`)
      .send({ fromAccountNumber: acc1Number, toAccountNumber: acc1Number, amount: 50 });
    expect(res.status).toBe(400);
  });

  test('deve retornar 422 para saldo insuficiente', async () => {
    const res = await request(app)
      .post('/transfers')
      .set('Authorization', `Bearer ${userToken2}`)
      .send({ fromAccountNumber: acc2Number, toAccountNumber: acc1Number, amount: 99999 });
    expect(res.status).toBe(422);
  });

  test('deve retornar 404 para conta destino inexistente', async () => {
    const res = await request(app)
      .post('/transfers')
      .set('Authorization', `Bearer ${userToken1}`)
      .send({ fromAccountNumber: acc1Number, toAccountNumber: '999999', amount: 10 });
    expect(res.status).toBe(404);
  });

  test('deve retornar 403 ao transferir de conta alheia', async () => {
    const res = await request(app)
      .post('/transfers')
      .set('Authorization', `Bearer ${userToken2}`)
      .send({ fromAccountNumber: acc1Number, toAccountNumber: acc2Number, amount: 10 });
    expect(res.status).toBe(403);
  });
});
