const mysql = require('mysql2/promise');
require('dotenv').config();

async function createDb() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASS || '',
    });

    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'cafe_admin_db'}\`;`);
    console.log(`Database ${process.env.DB_NAME || 'cafe_admin_db'} created or already exists.`);
    await connection.end();
}

createDb().catch(console.error);
