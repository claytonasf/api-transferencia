let adminRepository;
let db;
const bcrypt = require('bcryptjs');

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
  `);

  const hash = bcrypt.hashSync('admin123', 10);
  db.prepare('INSERT INTO admins (username, password_hash) VALUES (?, ?)').run('admin', hash);

  adminRepository = require('../../src/repositories/admin.repository');
});

afterAll(() => {
  const { closeDb } = require('../../src/database/database');
  closeDb();
});

describe('AdminRepository', () => {
  test('findByUsername deve retornar admin existente', () => {
    const admin = adminRepository.findByUsername('admin');
    expect(admin).not.toBeNull();
    expect(admin.username).toBe('admin');
  });

  test('findByUsername deve retornar null para usuário inexistente', () => {
    const admin = adminRepository.findByUsername('naoexiste');
    expect(admin).toBeNull();
  });

  test('o registro retornado deve conter password_hash', () => {
    const admin = adminRepository.findByUsername('admin');
    expect(admin.password_hash).toBeDefined();
    expect(bcrypt.compareSync('admin123', admin.password_hash)).toBe(true);
  });

  test('deve retornar null para string vazia', () => {
    const admin = adminRepository.findByUsername('');
    expect(admin).toBeNull();
  });

  test('a busca não deve ser case-sensitive para username diferente', () => {
    const admin = adminRepository.findByUsername('Admin');
    expect(admin).toBeNull();
  });
});
