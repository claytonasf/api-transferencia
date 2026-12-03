const { getDb } = require('../database/database');

function findByUsername(username) {
  const db = getDb();
  return db.prepare('SELECT * FROM admins WHERE username = ?').get(username) || null;
}

module.exports = { findByUsername };
