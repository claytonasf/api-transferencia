const { Router } = require('express');
const { authMiddleware } = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');
const transferService = require('../services/transfer.service');

const transferRouter = Router();

/**
 * @openapi
 * /transfers:
 *   post:
 *     summary: Realizar transferência entre contas
 *     tags: [Transfers]
 *     security:
 *       - BearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [fromAccountNumber, toAccountNumber, amount]
 *             properties:
 *               fromAccountNumber:
 *                 type: string
 *                 example: "123456"
 *               toAccountNumber:
 *                 type: string
 *                 example: "654321"
 *               amount:
 *                 type: number
 *                 example: 100.00
 *     responses:
 *       201:
 *         description: Transferência realizada
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 id:
 *                   type: integer
 *                 from:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     accountNumber:
 *                       type: string
 *                     owner:
 *                       type: string
 *                 to:
 *                   type: object
 *                   properties:
 *                     id:
 *                       type: integer
 *                     accountNumber:
 *                       type: string
 *                     owner:
 *                       type: string
 *                 amount:
 *                   type: number
 *                 timestamp:
 *                   type: string
 *                   format: date-time
 *       400:
 *         description: Dados inválidos ou mesma conta
 *       403:
 *         description: Apenas usuários podem transferir
 *       404:
 *         description: Conta não encontrada
 *       422:
 *         description: Saldo insuficiente
 */
transferRouter.post(
  '/',
  authMiddleware,
  requireRole('user'),
  (req, res, next) => {
    try {
      const { fromAccountNumber, toAccountNumber, amount } = req.body;
      const result = transferService.transfer(
        fromAccountNumber,
        toAccountNumber,
        amount,
        req.user.id
      );
      res.status(201).json(result);
    } catch (err) {
      next(err);
    }
  }
);

module.exports = { transferRouter };
