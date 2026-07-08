const mysql = require('mysql2');
const config = require('../../application/config/database');

const pool = mysql.createPool({
    host: config.host,
    user: config.user,
    password: config.password,
    database: config.database,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

// Menggunakan promise agar memudahkan pemanggilan query dengan async/await di Model
const promisePool = pool.promise();

module.exports = promisePool;
