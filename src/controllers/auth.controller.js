const { Router } = require('express');
const authService = require('../services/auth.service');

const adminRouter = Router();
const userRouter = Router();

/**
 * @openapi
 * /admin/login:
 *   post:
 *     summary: Login do administrador
 *     tags: [Admin]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [username, password]
 *             properties:
 *               username:
 *                 type: string
 *                 example: admin
 *               password:
 *                 type: string
 *                 example: admin123
 *     responses:
 *       200:
 *         description: Token JWT retornado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *       401:
 *         description: Credenciais inválidas
 */
adminRouter.post('/login', (req, res, next) => {
  try {
    const { username, password } = req.body;
    const result = authService.loginAdmin(username, password);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
});

/**
 * @openapi
 * /auth/login:
 *   post:
 *     summary: Login do usuário comum
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [accountNumber, password]
 *             properties:
 *               accountNumber:
 *                 type: string
 *                 example: "123456"
 *               password:
 *                 type: string
 *                 example: minhasenha
 *     responses:
 *       200:
 *         description: Token JWT retornado
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 token:
 *                   type: string
 *       401:
 *         description: Credenciais inválidas
 */
userRouter.post('/login', (req, res, next) => {
  try {
    const { accountNumber, password } = req.body;
    const result = authService.loginUser(accountNumber, password);
    res.status(200).json(result);
  } catch (err) {
    next(err);
  }
});

module.exports = { adminRouter, userRouter };
