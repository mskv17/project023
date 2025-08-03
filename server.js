const express = require('express');
const connectDB = require('./db/conect');
const userRouter = require('./router/userRouter');
const app = express();
const PORT = process.env.PORT || 3000;
require('dotenv').config();

connectDB();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/user',userRouter);

app.listen(PORT, () =>console.log(`Server running on port ${PORT}`));