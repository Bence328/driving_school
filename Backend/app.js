const express = require("express");

// const errorHandler = require("./api/middlewares/errorHandler");

const app = express();

const api = express();

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

app.use("/api", api);

// app.use(...errorHandler);

module.exports =
{
    app,
    api,
}