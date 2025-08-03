const { Sinup, Login } = require('../controllers/user.controller');

const userRouter = require('express').Router();

userRouter.post('/sinup',Sinup);
userRouter.post('/login', Login);

module.exports = userRouter;