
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
    const requiredConfig = [
        'DB_HOST',
        'DB_USER',
        'DB_PASSWORD',
        'DB_NAME'
    ];

    const missingConfig = requiredConfig.filter(
        key => !process.env[key]
    );

    if (missingConfig.length > 0) {
        throw new Error(
            `Missing database configuration: ${missingConfig.join(', ')}`
        );
    }

    let connection;

    try {
        connection = await db.getConnection();
        console.log('MySQL Database Connected Successfully');
    } catch (error) {
        throw new Error(`Database connection failed: ${error.message}`);
    } finally {
        if (connection) {
            connection.release();
        }
    }
};

module.exports = { db, testConnection };
