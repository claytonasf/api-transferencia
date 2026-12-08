const { getDb } = require('../database/database');
const accountRepository = require('./account.repository');

function create(fromId, toId, amount, timestamp) {
  const db = getDb();
  const result = db
    .prepare(
      'INSERT INTO transfers (from_account_id, to_account_id, amount, created_at) VALUES (?, ?, ?, ?)'
    )
    .run(fromId, toId, amount, timestamp);
  return findById(result.lastInsertRowid);
}

function findById(id) {
  const db = getDb();
  return db.prepare('SELECT * FROM transfers WHERE id = ?').get(id) || null;
}

function findByAccountId(accountId) {
  const db = getDb();
  return db
    .prepare(
      'SELECT * FROM transfers WHERE from_account_id = ? OR to_account_id = ? ORDER BY created_at DESC'
    )
    .all(accountId, accountId);
}

function findSentByAccountId(accountId) {
  const db = getDb();
  return db
    .prepare('SELECT * FROM transfers WHERE from_account_id = ? ORDER BY created_at DESC')
    .all(accountId);
}

function findReceivedByAccountId(accountId) {
  const db = getDb();
  return db
    .prepare('SELECT * FROM transfers WHERE to_account_id = ? ORDER BY created_at DESC')
    .all(accountId);
}

function executeTransfer(fromId, toId, amount, timestamp) {
  const db = getDb();

  const transferFn = db.transaction(() => {
    const fromAccount = accountRepository.findById(fromId);
    const newFromBalance = fromAccount.balance - amount;
    accountRepository.updateBalance(fromId, newFromBalance);

    const toAccount = accountRepository.findById(toId);
    const newToBalance = toAccount.balance + amount;
    accountRepository.updateBalance(toId, newToBalance);

    return create(fromId, toId, amount, timestamp);
  });

  return transferFn();
}

module.exports = { create, findById, findByAccountId, findSentByAccountId, findReceivedByAccountId, executeTransfer };
