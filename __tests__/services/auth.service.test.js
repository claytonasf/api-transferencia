const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

let authService;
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
      account_number TEXT NOT NULL UNIQUE,
      owner TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      balance REAL NOT NULL DEFAULT 0
    );
  `);

  const adminHash = bcrypt.hashSync('admin123', 10);
  db.prepare('INSERT INTO admins (username, password_hash) VALUES (?, ?)').run('admin', adminHash);

  const userHash = bcrypt.hashSync('user123', 10);
  db.prepare('INSERT INTO accounts (account_number, owner, password_hash, balance) VALUES (?, ?, ?, ?)').run('111111', 'João', userHash, 500);

  authService = require('../../src/services/auth.service');
});

afterAll(() => {
  const { closeDb } = require('../../src/database/database');
  closeDb();
});

describe('AuthService', () => {
  test('loginAdmin deve retornar token JWT para credenciais válidas', () => {
    const result = authService.loginAdmin('admin', 'admin123');
    expect(result.token).toBeDefined();
    const decoded = jwt.verify(result.token, 'test-secret');
    expect(decoded.role).toBe('admin');
  });

  test('loginAdmin deve lançar 401 para senha errada', () => {
    expect(() => authService.loginAdmin('admin', 'errada')).toThrow(
      expect.objectContaining({ status: 401 })
    );
  });

  test('loginAdmin deve lançar 401 para usuário inexistente', () => {
    expect(() => authService.loginAdmin('naoexiste', 'qualquer')).toThrow(
      expect.objectContaining({ status: 401 })
    );
  });

  test('loginUser deve retornar token JWT com accountNumber válido', () => {
    const result = authService.loginUser('111111', 'user123');
    expect(result.token).toBeDefined();
    const decoded = jwt.verify(result.token, 'test-secret');
    expect(decoded.role).toBe('user');
    expect(decoded.id).toBe(1);
  });

  test('loginUser deve lançar 401 para senha errada', () => {
    expect(() => authService.loginUser('111111', 'errada')).toThrow(
      expect.objectContaining({ status: 401 })
    );
  });

  test('loginUser deve lançar 401 para accountNumber inexistente', () => {
    expect(() => authService.loginUser('999999', 'qualquer')).toThrow(
      expect.objectContaining({ status: 401 })
    );
  });

  test('o token deve expirar em 1h', () => {
    const result = authService.loginAdmin('admin', 'admin123');
    const decoded = jwt.verify(result.token, 'test-secret');
    expect(decoded.exp - decoded.iat).toBe(3600);
  });
});
