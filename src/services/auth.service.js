const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const adminRepository = require('../repositories/admin.repository');
const accountRepository = require('../repositories/account.repository');

function loginAdmin(username, password) {
  const admin = adminRepository.findByUsername(username);
  if (!admin) {
    throw { status: 401, message: 'Credenciais inválidas' };
  }

  const valid = bcrypt.compareSync(password, admin.password_hash);
  if (!valid) {
    throw { status: 401, message: 'Credenciais inválidas' };
  }

  const token = jwt.sign(
    { id: admin.id, role: 'admin' },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
  );

  return { token };
}

function loginUser(accountNumber, password) {
  const account = accountRepository.findByNumber(accountNumber);
  if (!account) {
    throw { status: 401, message: 'Credenciais inválidas' };
  }

  const valid = bcrypt.compareSync(password, account.password_hash);
  if (!valid) {
    throw { status: 401, message: 'Credenciais inválidas' };
  }

  const token = jwt.sign(
    { id: account.id, role: 'user' },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || '1h' }
  );

  return { token };
}

module.exports = { loginAdmin, loginUser };
