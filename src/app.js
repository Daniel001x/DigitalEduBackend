const express = require("express");
const app = express();
const cors = require("cors")

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))

//middleware

app.use(express.json());
app.use(express.urlencoded({ extended: true}))

module.exports = app;