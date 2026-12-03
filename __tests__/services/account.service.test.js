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

  accountService = require('../../src/services/account.service');
});

afterAll(() => {
  const { closeDb } = require('../../src/database/database');
  closeDb();
});

describe('AccountService', () => {
  test('createAccount deve gerar accountNumber de 6 dígitos', () => {
    const account = accountService.createAccount('Maria', 'senha123', 500);
    expect(account.accountNumber).toMatch(/^\d{6}$/);
    expect(account.owner).toBe('Maria');
    expect(account.balance).toBe(500);
    expect(account.password_hash).toBeUndefined();
  });

  test('números de conta gerados devem ser únicos', () => {
    const a1 = accountService.createAccount('A', 's', 0);
    const a2 = accountService.createAccount('B', 's', 0);
    expect(a1.accountNumber).not.toBe(a2.accountNumber);
  });

  test('createAccount deve rejeitar saldo negativo com 400', () => {
    expect(() => accountService.createAccount('Pedro', 'senha', -100)).toThrow(
      expect.objectContaining({ status: 400 })
    );
  });

  test('getBalance deve retornar saldo para o dono da conta', () => {
    const account = accountService.createAccount('Carlos', 'senha', 300);
    const result = accountService.getBalance(account.accountNumber, { id: account.id, role: 'user' });
    expect(result.accountNumber).toBe(account.accountNumber);
    expect(result.balance).toBe(300);
  });

  test('getBalance deve permitir admin consultar qualquer conta', () => {
    const account = accountService.createAccount('Diego', 'senha', 100);
    const result = accountService.getBalance(account.accountNumber, { id: 1, role: 'admin' });
    expect(result.balance).toBe(100);
  });

  test('getBalance deve lançar 403 para conta de outro usuário', () => {
    const account = accountService.createAccount('Eva', 'senha', 100);
    expect(() => accountService.getBalance(account.accountNumber, { id: 9999, role: 'user' })).toThrow(
      expect.objectContaining({ status: 403 })
    );
  });

  test('getBalance deve lançar 404 para conta inexistente', () => {
    expect(() => accountService.getBalance('999999', { id: 9999, role: 'user' })).toThrow(
      expect.objectContaining({ status: 404 })
    );
  });

  test('getTransferHistory deve retornar array para conta sem transferências', () => {
    const account = accountService.createAccount('Eva', 'senha', 50);
    const history = accountService.getTransferHistory(account.accountNumber, { id: account.id, role: 'user' });
    expect(Array.isArray(history)).toBe(true);
  });
});
