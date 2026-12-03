const express = require('express');
const { adminRouter, userRouter } = require('./controllers/auth.controller');
const { accountRouter } = require('./controllers/account.controller');
const { transferRouter } = require('./controllers/transfer.controller');
const { errorMiddleware } = require('./middlewares/error.middleware');

const app = express();

app.use(express.json());

app.use('/admin', adminRouter);
app.use('/auth', userRouter);
app.use('/accounts', accountRouter);
app.use('/transfers', transferRouter);

app.use(errorMiddleware);

module.exports = app;
