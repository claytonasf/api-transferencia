let transferService;
let accountRepository;
let db;
let acc1, acc2;

beforeAll(() => {
  process.env.DB_PATH = ':memory:';
  process.env.JWT_SECRET = 'test-secret';
  jest.resetModules();

  const { getDb } = require('../../src/database/database');
  db = getDb();
  db.exec(`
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

  accountRepository = require('../../src/repositories/account.repository');
  transferService = require('../../src/services/transfer.service');

  acc1 = accountRepository.create('Alice', 'h1', 1000);
  acc2 = accountRepository.create('Bob', 'h2', 500);
});

afterAll(() => {
  const { closeDb } = require('../../src/database/database');
  closeDb();
});

describe('TransferService', () => {
  test('deve realizar transferência válida usando accountNumbers', () => {
    const result = transferService.transfer(acc1.account_number, acc2.account_number, 100, acc1.id);
    expect(result.amount).toBe(100);
    expect(result.timestamp).toBeDefined();
    expect(result.from).toMatchObject({ id: acc1.id, accountNumber: acc1.account_number, owner: 'Alice' });
    expect(result.to).toMatchObject({ id: acc2.id, accountNumber: acc2.account_number, owner: 'Bob' });
    expect(result.fromAccountId).toBeUndefined();
    expect(result.toAccountId).toBeUndefined();
  });

  test('deve lançar 403 quando usuário transfere de conta alheia', () => {
    expect(() => transferService.transfer(acc1.account_number, acc2.account_number, 50, acc2.id)).toThrow(
      expect.objectContaining({ status: 403 })
    );
  });

  test('deve lançar 400 quando origem === destino', () => {
    expect(() => transferService.transfer(acc1.account_number, acc1.account_number, 50, acc1.id)).toThrow(
      expect.objectContaining({ status: 400 })
    );
  });

  test('deve lançar 400 quando amount <= 0', () => {
    expect(() => transferService.transfer(acc1.account_number, acc2.account_number, 0, acc1.id)).toThrow(
      expect.objectContaining({ status: 400 })
    );
  });

  test('deve lançar 404 quando conta destino não existe', () => {
    expect(() => transferService.transfer(acc1.account_number, '999999', 50, acc1.id)).toThrow(
      expect.objectContaining({ status: 404 })
    );
  });

  test('deve lançar 422 quando saldo insuficiente', () => {
    expect(() => transferService.transfer(acc2.account_number, acc1.account_number, 99999, acc2.id)).toThrow(
      expect.objectContaining({ status: 422 })
    );
  });

  test('o timestamp deve ser ISO 8601 UTC', () => {
    const result = transferService.transfer(acc1.account_number, acc2.account_number, 10, acc1.id);
    expect(result.timestamp).toMatch(/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}/);
  });
});
