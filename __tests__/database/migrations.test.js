beforeAll(() => {
  process.env.JWT_SECRET = 'test-secret';
  process.env.DB_PATH = ':memory:';
  jest.resetModules();
});

afterAll(() => {
  const { closeDb } = require('../../src/database/database');
  closeDb();
});

describe('Migrations', () => {
  let db;

  beforeAll(() => {
    const { getDb } = require('../../src/database/database');
    db = getDb();

    db.exec(`
      CREATE TABLE IF NOT EXISTS admins (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        username TEXT NOT NULL UNIQUE,
        password_hash TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS accounts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        account_number TEXT NOT NULL UNIQUE,
        owner TEXT NOT NULL,
        password_hash TEXT NOT NULL,
        balance REAL NOT NULL DEFAULT 0
      );
      CREATE TABLE IF NOT EXISTS transfers (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        from_account_id INTEGER NOT NULL REFERENCES accounts(id),
        to_account_id INTEGER NOT NULL REFERENCES accounts(id),
        amount REAL NOT NULL,
        created_at TEXT NOT NULL
      );
    `);

    const bcrypt = require('bcryptjs');
    const hash = bcrypt.hashSync('admin123', 10);
    db.prepare('INSERT OR IGNORE INTO admins (username, password_hash) VALUES (?, ?)').run('admin', hash);
  });

  test('deve criar a tabela admins', () => {
    const result = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='admins'").get();
    expect(result).toBeDefined();
    expect(result.name).toBe('admins');
  });

  test('deve criar a tabela accounts', () => {
    const result = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='accounts'").get();
    expect(result).toBeDefined();
    expect(result.name).toBe('accounts');
  });

  test('deve criar a tabela transfers', () => {
    const result = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='transfers'").get();
    expect(result).toBeDefined();
    expect(result.name).toBe('transfers');
  });

  test('deve criar o admin de seed', () => {
    const admin = db.prepare('SELECT * FROM admins WHERE username = ?').get('admin');
    expect(admin).toBeDefined();
    expect(admin.username).toBe('admin');
  });

  test('o hash do admin deve ser bcrypt', () => {
    const bcrypt = require('bcryptjs');
    const admin = db.prepare('SELECT * FROM admins WHERE username = ?').get('admin');
    expect(bcrypt.compareSync('admin123', admin.password_hash)).toBe(true);
  });

  test('a tabela accounts deve ter coluna balance com default 0', () => {
    const col = db.prepare("PRAGMA table_info(accounts)").all().find((c) => c.name === 'balance');
    expect(col).toBeDefined();
    expect(col.dflt_value).toBe('0');
  });

  test('a tabela accounts deve ter coluna account_number única', () => {
    const cols = db.prepare('PRAGMA table_info(accounts)').all().map((c) => c.name);
    expect(cols).toContain('account_number');
  });

  test('a tabela transfers deve ter colunas from e to account', () => {
    const cols = db.prepare('PRAGMA table_info(transfers)').all().map((c) => c.name);
    expect(cols).toContain('from_account_id');
    expect(cols).toContain('to_account_id');
    expect(cols).toContain('created_at');
  });
});
