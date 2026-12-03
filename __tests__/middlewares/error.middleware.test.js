const { errorMiddleware } = require('../../src/middlewares/error.middleware');

function mockRes() {
  const res = {};
  res.status = jest.fn().mockReturnValue(res);
  res.json = jest.fn().mockReturnValue(res);
  return res;
}

describe('ErrorMiddleware', () => {
  test('deve retornar status e mensagem do erro', () => {
    const err = { status: 404, message: 'Não encontrado' };
    const res = mockRes();
    errorMiddleware(err, {}, res, jest.fn());
    expect(res.status).toHaveBeenCalledWith(404);
    expect(res.json).toHaveBeenCalledWith({ error: 'Não encontrado' });
  });

  test('deve retornar 500 para erro sem status', () => {
    const err = { message: 'Erro desconhecido' };
    const res = mockRes();
    errorMiddleware(err, {}, res, jest.fn());
    expect(res.status).toHaveBeenCalledWith(500);
  });

  test('deve retornar mensagem padrão para erro sem mensagem', () => {
    const err = {};
    const res = mockRes();
    errorMiddleware(err, {}, res, jest.fn());
    expect(res.json).toHaveBeenCalledWith({ error: 'Erro interno do servidor' });
  });

  test('deve retornar status 422', () => {
    const err = { status: 422, message: 'Saldo insuficiente' };
    const res = mockRes();
    errorMiddleware(err, {}, res, jest.fn());
    expect(res.status).toHaveBeenCalledWith(422);
  });

  test('deve retornar status 400', () => {
    const err = { status: 400, message: 'Dados inválidos' };
    const res = mockRes();
    errorMiddleware(err, {}, res, jest.fn());
    expect(res.status).toHaveBeenCalledWith(400);
  });
});
