let transferRepository;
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
      from_account_id INTEGER NOT NULL REFERENCES accounts(id),
      to_account_id INTEGER NOT NULL REFERENCES accounts(id),
      amount REAL NOT NULL,
      created_at TEXT NOT NULL
    );
  `);

  accountRepository = require('../../src/repositories/account.repository');
  transferRepository = require('../../src/repositories/transfer.repository');

  acc1 = accountRepository.create('Alice', 'h1', 1000);
  acc2 = accountRepository.create('Bob', 'h2', 500);
});

afterAll(() => {
  const { closeDb } = require('../../src/database/database');
  closeDb();
});

describe('TransferRepository', () => {
  test('create deve inserir uma transferência', () => {
    const ts = new Date().toISOString();
    const t = transferRepository.create(acc1.id, acc2.id, 100, ts);
    expect(t).not.toBeNull();
    expect(t.from_account_id).toBe(acc1.id);
    expect(t.to_account_id).toBe(acc2.id);
    expect(t.amount).toBe(100);
  });

  test('findByAccountId deve retornar transferências da conta', () => {
    const transfers = transferRepository.findByAccountId(acc1.id);
    expect(transfers.length).toBeGreaterThan(0);
    const found = transfers.some(
      (t) => t.from_account_id === acc1.id || t.to_account_id === acc1.id
    );
    expect(found).toBe(true);
  });

  test('executeTransfer deve debitar origem e creditar destino atomicamente', () => {
    const ts = new Date().toISOString();
    transferRepository.executeTransfer(acc1.id, acc2.id, 200, ts);

    const updatedAcc1 = accountRepository.findById(acc1.id);
    const updatedAcc2 = accountRepository.findById(acc2.id);

    expect(updatedAcc1.balance).toBe(acc1.balance - 200);
    expect(updatedAcc2.balance).toBe(acc2.balance + 200);
  });

  test('executeTransfer deve retornar o registro da transferência', () => {
    const ts = new Date().toISOString();
    const result = transferRepository.executeTransfer(acc1.id, acc2.id, 50, ts);
    expect(result).not.toBeNull();
    expect(result.amount).toBe(50);
    expect(result.created_at).toBe(ts);
  });

  test('findByAccountId deve retornar array vazio para conta sem transferências', () => {
    const acc3 = accountRepository.create('Charlie', 'h3', 100);
    const transfers = transferRepository.findByAccountId(acc3.id);
    expect(transfers).toEqual([]);
  });
});
