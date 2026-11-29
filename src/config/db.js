const mysql = require('mysql2/promise');

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const testConnection = async () => {
    try {
        const connection = await db.getConnection();
        console.log('MySQL Database Connected Successfully');
        connection.release();
    } catch (error) {
        console.log('Database connection is not configured yet.');
    }
};

module.exports = { db, testConnection };