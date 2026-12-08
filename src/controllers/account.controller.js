const { Router } = require('express');
const { authMiddleware } = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');
const accountService = require('../services/account.service');

const accountRouter = Router();

/**
 * @openapi
 * /accounts:
 *   get:
 *     summary: Listar todas as contas (somente admin)
 *     tags: [Accounts]
 *     security:
 *       - BearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de contas retornada
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   id:
 *                     type: integer
 *                   accountNumber:
 *                     type: string
 *                     example: "123456"
 *                   owner:
 *                     type: string
 *                   balance:
 *                     type: number
 *       401:
 *         description: Não autenticado
 *       403:
 *         description: Apenas administradores podem listar contas
 */
accountRouter.get('/', authMiddleware, requireRole('admin'), (req, res, next) => {
  try {
    const accounts = accountService.listAccounts();
    res.status(200).json(accounts);
  } catch (err) {
    next(err);
  }
});

/**
 * @openapi
 * /accounts:
 *   post:
 *     summary: Criar conta bancária (somente admin)
 *     tags: [Accounts]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [owner, password, initialBalance]
 *             properties:
 *               owner:
 *                 type: string
 *                 example: João Silva
 *               password:
 *                 type: string
 *                 example: senha123
 *               initialBalance:
 *                 type: number
 *                 example: 1000.00
 *     responses:
 *       201:
 *         description: Conta criada (com número de conta gerado automaticamente)
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 accountNumber:
 *                   type: string
 *                   example: "123456"
 *                 owner:
 *                   type: string
 *                 balance:
 *                   type: number
 *       400:
 *         description: Dados inválidos
 *       403:
 *         description: Apenas administradores podem criar contas
 */
accountRouter.post('/', authMiddleware, requireRole('admin'), (req, res, next) => {
  try {
    const { owner, password, initialBalance } = req.body;
    const account = accountService.createAccount(owner, password, initialBalance);
    res.status(201).json(account);
  } catch (err) {
    next(err);
  }
});

/**
 * @openapi
 * /accounts/{accountNumber}/balance:
 *   get:
 *     summary: Consultar saldo (admin ou dono da conta)
 *     tags: [Accounts]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: accountNumber
 *         required: true
 *         schema:
 *           type: string
 *         example: "123456"
 *     responses:
 *       200:
 *         description: Saldo retornado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 accountId:
 *                   type: integer
 *                 accountNumber:
 *                   type: string
 *                 balance:
 *                   type: number
 *       403:
 *         description: Acesso negado
 *       404:
 *         description: Conta não encontrada
 */
accountRouter.get('/:accountNumber/balance', authMiddleware, (req, res, next) => {
  try {
    const result = accountService.getBalance(req.params.accountNumber, req.user);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
});

/**
 * @openapi
 * /accounts/{accountNumber}/transfers:
 *   get:
 *     summary: Histórico de transferências separado por envio e recebimento (admin ou dono da conta)
 *     tags: [Accounts]
 *     security:
 *       - BearerAuth: []
 *     parameters:
 *       - in: path
 *         name: accountNumber
 *         required: true
 *         schema:
 *           type: string
 *         example: "123456"
 *     responses:
 *       200:
 *         description: Histórico retornado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 sent:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Transfer'
 *                 received:
 *                   type: array
 *                   items:
 *                     $ref: '#/components/schemas/Transfer'
 *       403:
 *         description: Acesso negado
 *       404:
 *         description: Conta não encontrada
 */
accountRouter.get('/:accountNumber/transfers', authMiddleware, (req, res, next) => {
  try {
    const result = accountService.getTransferHistory(req.params.accountNumber, req.user);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
});

module.exports = { accountRouter };
