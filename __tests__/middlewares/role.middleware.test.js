const { requireRole } = require('../../src/middlewares/role.middleware');

function mockRes() {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
}

describe('RoleMiddleware', () => {
  test('deve chamar next() quando role bate', () => {
    const req = { user: { id: 1, role: 'admin' } };
    const res = mockRes();
    const next = jest.fn();

    requireRole('admin')(req, res, next);
    expect(next).toHaveBeenCalled();
  });

  test('deve retornar 403 quando role não bate', () => {
    const req = { user: { id: 1, role: 'user' } };
    const res = mockRes();

    requireRole('admin')(req, res, jest.fn());
    expect(res.status).toHaveBeenCalledWith(403);
  });

  test('deve retornar 403 quando req.user não existe', () => {
    const req = {};
    const res = mockRes();

    requireRole('user')(req, res, jest.fn());
    expect(res.status).toHaveBeenCalledWith(403);
  });

  test('deve funcionar com role user', () => {
    const req = { user: { id: 2, role: 'user' } };
    const res = mockRes();
    const next = jest.fn();

    requireRole('user')(req, res, next);
    expect(next).toHaveBeenCalled();
  });

  test('deve retornar erro JSON com campo error', () => {
    const req = { user: { id: 1, role: 'user' } };
    const res = mockRes();

    requireRole('admin')(req, res, jest.fn());
    expect(res.json).toHaveBeenCalledWith(expect.objectContaining({ error: expect.any(String) }));
  });
});
