const bcrypt = require('bcryptjs');
const accountRepository = require('../repositories/account.repository');
const transferRepository = require('../repositories/transfer.repository');

function listAccounts() {
  const accounts = accountRepository.findAll();
  return accounts.map((a) => ({
    id: a.id,
    accountNumber: a.account_number,
    owner: a.owner,
    balance: a.balance,
  }));
}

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

  const mapTransfer = (t) => {
    const fromAccount = accountRepository.findById(t.from_account_id);
    const toAccount = accountRepository.findById(t.to_account_id);
    return {
      id: t.id,
      from: {
        id: fromAccount.id,
        accountNumber: fromAccount.account_number,
        owner: fromAccount.owner,
      },
      to: {
        id: toAccount.id,
        accountNumber: toAccount.account_number,
        owner: toAccount.owner,
      },
      amount: t.amount,
      timestamp: t.created_at,
    };
  };

  const sent = transferRepository.findSentByAccountId(account.id).map(mapTransfer);
  const received = transferRepository.findReceivedByAccountId(account.id).map(mapTransfer);

  return { sent, received };
}

module.exports = { listAccounts, createAccount, getBalance, getTransferHistory };
