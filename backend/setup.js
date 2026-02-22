const mysql = require('mysql2/promise');
require('dotenv').config();

async function setupDatabase() {
    try {
        const connection = await mysql.createConnection({
            host: process.env.DB_HOST,
            port: process.env.DB_PORT || 3306,
            user: process.env.DB_USER,
            password: process.env.DB_PASSWORD
        });

        console.log('Connected to MySQL server');

        await connection.query(`CREATE DATABASE IF NOT EXISTS ${process.env.DB_NAME}`);
        console.log(`Database '${process.env.DB_NAME}' created or already exists`);

        await connection.query(`USE ${process.env.DB_NAME}`);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS KodUser (
                uid INT PRIMARY KEY,
                username VARCHAR(255) NOT NULL UNIQUE,
                email VARCHAR(255) NOT NULL UNIQUE,
                password VARCHAR(255) NOT NULL,
                balance DOUBLE DEFAULT 100000,
                phone VARCHAR(20),
                role VARCHAR(50) DEFAULT 'Customer'
            )
        `);
        console.log('Table KodUser created');

        await connection.query(`
            CREATE TABLE IF NOT EXISTS UserToken (
                tid INT PRIMARY KEY AUTO_INCREMENT,
                token TEXT NOT NULL,
                uid INT NOT NULL,
                expiry DATETIME NOT NULL,
                FOREIGN KEY (uid) REFERENCES KodUser(uid)
            )
        `);
        console.log('Table UserToken created');

        await connection.query(`
            CREATE TABLE IF NOT EXISTS Transaction (
                transaction_id INT PRIMARY KEY AUTO_INCREMENT,
                sender_uid INT NOT NULL,
                receiver_uid INT NOT NULL,
                amount DOUBLE NOT NULL,
                transaction_date DATETIME DEFAULT CURRENT_TIMESTAMP,
                status VARCHAR(20) DEFAULT 'SUCCESS',
                FOREIGN KEY (sender_uid) REFERENCES KodUser(uid),
                FOREIGN KEY (receiver_uid) REFERENCES KodUser(uid)
            )
        `);
        console.log('Table Transaction created');

        await connection.end();
        console.log('Database setup completed successfully!\n');
    } catch (err) {
        console.error('Database setup error:', err.message);
        process.exit(1);
    }
}

module.exports = setupDatabase;
