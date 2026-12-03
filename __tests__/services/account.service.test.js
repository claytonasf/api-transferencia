const bcrypt = require('bcryptjs');

let accountService;
let db;

beforeAll(() => {
  process.env.DB_PATH = ':memory:';
  process.env.JWT_SECRET = 'test-secret';
  jest.resetModules();

  const { getDb } = require('../../src/database/database');
  db = getDb();
  db.exec(`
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

  accountService = require('../../src/services/account.service');
});

afterAll(() => {
  const { closeDb } = require('../../src/database/database');
  closeDb();
});

describe('AccountService', () => {
  test('createAccount deve criar conta com saldo e retornar dados sem hash', () => {
    const account = accountService.createAccount('Maria', 'senha123', 500);
    expect(account.id).toBeGreaterThan(0);
    expect(account.owner).toBe('Maria');
    expect(account.balance).toBe(500);
    expect(account.password_hash).toBeUndefined();
  });

  test('createAccount deve rejeitar saldo negativo com 400', () => {
    expect(() => accountService.createAccount('Pedro', 'senha', -100)).toThrow(
      expect.objectContaining({ status: 400 })
    );
  });

  test('createAccount deve aceitar saldo zero', () => {
    const account = accountService.createAccount('Ana', 'senha', 0);
    expect(account.balance).toBe(0);
  });

  test('getBalance deve retornar saldo para o próprio usuário', () => {
    const account = accountService.createAccount('Carlos', 'senha', 300);
    const result = accountService.getBalance(account.id, account.id);
    expect(result.accountId).toBe(account.id);
    expect(result.balance).toBe(300);
  });

  test('getBalance deve lançar 403 para conta de outro usuário', () => {
    const account = accountService.createAccount('Diego', 'senha', 100);
    expect(() => accountService.getBalance(account.id, 9999)).toThrow(
      expect.objectContaining({ status: 403 })
    );
  });

  test('getBalance deve lançar 404 para conta inexistente', () => {
    expect(() => accountService.getBalance(9999, 9999)).toThrow(
      expect.objectContaining({ status: 404 })
    );
  });

  test('getTransferHistory deve retornar array para conta sem transferências', () => {
    const account = accountService.createAccount('Eva', 'senha', 50);
    const history = accountService.getTransferHistory(account.id, account.id);
    expect(Array.isArray(history)).toBe(true);
  });
});
