const { getDb } = require('../database/database');

function generateAccountNumber() {
  const db = getDb();
  let accountNumber;
  do {
    accountNumber = String(Math.floor(100000 + Math.random() * 900000));
  } while (db.prepare('SELECT id FROM accounts WHERE account_number = ?').get(accountNumber));
  return accountNumber;
}

function create(owner, passwordHash, initialBalance) {
  const db = getDb();
  const accountNumber = generateAccountNumber();
  const result = db
    .prepare(
      'INSERT INTO accounts (account_number, owner, password_hash, balance) VALUES (?, ?, ?, ?)'
    )
    .run(accountNumber, owner, passwordHash, initialBalance);
  return findById(result.lastInsertRowid);
}

function findById(id) {
  const db = getDb();
  return db.prepare('SELECT * FROM accounts WHERE id = ?').get(id) || null;
}

function findByNumber(accountNumber) {
  const db = getDb();
  return db.prepare('SELECT * FROM accounts WHERE account_number = ?').get(accountNumber) || null;
}

function updateBalance(id, newBalance) {
  const db = getDb();
  db.prepare('UPDATE accounts SET balance = ? WHERE id = ?').run(newBalance, id);
}

function findAll() {
  const db = getDb();
  return db.prepare('SELECT id, account_number, owner, balance FROM accounts ORDER BY id ASC').all();
}

module.exports = { create, findById, findByNumber, updateBalance, findAll };
