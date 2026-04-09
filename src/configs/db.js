// require("dotenv").config();
const mysql = require("mysql2/promise");

// Create the connection pool. The pool-specific settings are the defaults
const db = mysql.createPool({
    host: "localhost",
    port: 3306,
    password: "root",
    user: "root",
    database: "expressjs",
    waitForConnections: true,
    connectionLimit: 10,
    maxIdle: 10,
    idleTimeout: 60000,
    queueLimit: 0,
    enableKeepAlive: true,
    keepAliveInitialDelay: 0,
});

module.exports = db;
