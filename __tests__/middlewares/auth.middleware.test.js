const jwt = require('jsonwebtoken');

beforeAll(() => {
  process.env.JWT_SECRET = 'test-secret';
  jest.resetModules();
});

const { authMiddleware } = require('../../src/middlewares/auth.middleware');

function mockRes() {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
}

describe('AuthMiddleware', () => {
  test('deve chamar next() com token válido', () => {
    const token = jwt.sign({ id: 1, role: 'user' }, 'test-secret', { expiresIn: '1h' });
    const req = { headers: { authorization: `Bearer ${token}` } };
    const res = mockRes();
    const next = jest.fn();

    authMiddleware(req, res, next);

    expect(next).toHaveBeenCalled();
    expect(req.user).toEqual(expect.objectContaining({ id: 1, role: 'user' }));
  });

  test('deve retornar 401 sem header Authorization', () => {
    const req = { headers: {} };
    const res = mockRes();
    authMiddleware(req, res, jest.fn());
    expect(res.status).toHaveBeenCalledWith(401);
  });

  test('deve retornar 401 com token inválido', () => {
    const req = { headers: { authorization: 'Bearer tokeninvalido' } };
    const res = mockRes();
    authMiddleware(req, res, jest.fn());
    expect(res.status).toHaveBeenCalledWith(401);
  });

  test('deve retornar 401 sem prefixo Bearer', () => {
    const token = jwt.sign({ id: 1, role: 'user' }, 'test-secret');
    const req = { headers: { authorization: token } };
    const res = mockRes();
    authMiddleware(req, res, jest.fn());
    expect(res.status).toHaveBeenCalledWith(401);
  });

  test('deve retornar 401 com token expirado', () => {
    const token = jwt.sign({ id: 1, role: 'user' }, 'test-secret', { expiresIn: '-1s' });
    const req = { headers: { authorization: `Bearer ${token}` } };
    const res = mockRes();
    authMiddleware(req, res, jest.fn());
    expect(res.status).toHaveBeenCalledWith(401);
  });
});
