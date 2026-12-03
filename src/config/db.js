
const mysql = require('mysql2/promise');

const db = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3306,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

const testConnection = async () => {
    // Check whether database credentials are configured
    if (
        !process.env.DB_HOST ||
        !process.env.DB_USER ||
        !process.env.DB_NAME
    ) {
        console.log('Database connection is not configured yet.');
        return;
    }

    try {
        const connection = await db.getConnection();

        console.log('MySQL Database Connected Successfully');

        connection.release();
    } catch (error) {
        console.error('Database connection failed:', error.message);
    }
};

module.exports = { db, testConnection };
