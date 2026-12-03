let accountRepository;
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
  `);

  accountRepository = require('../../src/repositories/account.repository');
});

afterAll(() => {
  const { closeDb } = require('../../src/database/database');
  closeDb();
});

describe('AccountRepository', () => {
  test('create deve inserir uma conta e retorná-la', () => {
    const account = accountRepository.create('João Silva', 'hash123', 500);
    expect(account).not.toBeNull();
    expect(account.owner).toBe('João Silva');
    expect(account.balance).toBe(500);
    expect(account.id).toBeGreaterThan(0);
  });

  test('findById deve retornar a conta pelo id', () => {
    const created = accountRepository.create('Maria Costa', 'hash456', 1000);
    const found = accountRepository.findById(created.id);
    expect(found).not.toBeNull();
    expect(found.owner).toBe('Maria Costa');
    expect(found.balance).toBe(1000);
  });

  test('findById deve retornar null para id inexistente', () => {
    const account = accountRepository.findById(9999);
    expect(account).toBeNull();
  });

  test('updateBalance deve atualizar o saldo', () => {
    const account = accountRepository.create('Pedro Alves', 'hash789', 200);
    accountRepository.updateBalance(account.id, 150);
    const updated = accountRepository.findById(account.id);
    expect(updated.balance).toBe(150);
  });

  test('create deve persistir o password_hash', () => {
    const account = accountRepository.create('Ana Lima', 'myhash', 0);
    const found = accountRepository.findById(account.id);
    expect(found.password_hash).toBe('myhash');
  });

  test('create com saldo zero deve funcionar', () => {
    const account = accountRepository.create('Carlos Santos', 'hash000', 0);
    expect(account.balance).toBe(0);
  });
});
