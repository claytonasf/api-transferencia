const bcrypt = require('bcryptjs');
const accountRepository = require('../repositories/account.repository');
const transferRepository = require('../repositories/transfer.repository');

function createAccount(owner, password, initialBalance) {
  if (typeof initialBalance !== 'number' || initialBalance < 0) {
    throw { status: 400, message: 'O saldo inicial deve ser um número maior ou igual a zero' };
  }

  const passwordHash = bcrypt.hashSync(password, 10);
  const account = accountRepository.create(owner, passwordHash, initialBalance);

  return {
    id: account.id,
    accountNumber: account.account_number,
    owner: account.owner,
    balance: account.balance,
  };
}

function getBalance(accountNumber, requestingUser) {
  const account = accountRepository.findByNumber(String(accountNumber));
  if (!account) {
    throw { status: 404, message: 'Conta não encontrada' };
  }

  if (requestingUser.role !== 'admin' && requestingUser.id !== account.id) {
    throw { status: 403, message: 'Acesso negado: você só pode consultar sua própria conta' };
  }

  return { accountId: account.id, accountNumber: account.account_number, balance: account.balance };
}

function getTransferHistory(accountNumber, requestingUser) {
  const account = accountRepository.findByNumber(String(accountNumber));
  if (!account) {
    throw { status: 404, message: 'Conta não encontrada' };
  }

  if (requestingUser.role !== 'admin' && requestingUser.id !== account.id) {
    throw { status: 403, message: 'Acesso negado: você só pode consultar sua própria conta' };
  }

  const transfers = transferRepository.findByAccountId(account.id);
  return transfers.map((t) => ({
    id: t.id,
    fromAccountId: t.from_account_id,
    toAccountId: t.to_account_id,
    amount: t.amount,
    timestamp: t.created_at,
  }));
}

module.exports = { createAccount, getBalance, getTransferHistory };
