const accountRepository = require('../repositories/account.repository');
const transferRepository = require('../repositories/transfer.repository');

function transfer(fromAccountNumber, toAccountNumber, amount, requestingUserId) {
  if (typeof amount !== 'number' || amount <= 0) {
    throw { status: 400, message: 'O valor da transferência deve ser maior que zero' };
  }

  const fromAccount = accountRepository.findByNumber(String(fromAccountNumber));
  if (!fromAccount) {
    throw { status: 404, message: 'Conta de origem não encontrada' };
  }

  if (requestingUserId !== fromAccount.id) {
    throw { status: 403, message: 'Acesso negado: você só pode transferir da sua própria conta' };
  }

  const toAccount = accountRepository.findByNumber(String(toAccountNumber));
  if (!toAccount) {
    throw { status: 404, message: 'Conta de destino não encontrada' };
  }

  if (fromAccount.id === toAccount.id) {
    throw { status: 400, message: 'Conta de origem e destino não podem ser a mesma' };
  }

  if (fromAccount.balance < amount) {
    throw { status: 422, message: 'Saldo insuficiente na conta de origem' };
  }

  const timestamp = new Date().toISOString();
  const result = transferRepository.executeTransfer(
    fromAccount.id,
    toAccount.id,
    amount,
    timestamp
  );

  return {
    id: result.id,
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
    amount: result.amount,
    timestamp: result.created_at,
  };
}

module.exports = { transfer };
