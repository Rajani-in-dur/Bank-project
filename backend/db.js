const mysql = require('mysql2/promise');
require('dotenv').config();

const pool = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT || 3306,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
  enableKeepAlive: true
});

async function createTables() {
  try {
    // Create KodUser table
    await pool.execute(`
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

    // Create UserToken table
    await pool.execute(`
      CREATE TABLE IF NOT EXISTS UserToken (
        tid INT PRIMARY KEY AUTO_INCREMENT,
        token TEXT NOT NULL,
        uid INT NOT NULL,
        expiry DATETIME NOT NULL,
        FOREIGN KEY (uid) REFERENCES KodUser(uid) ON DELETE CASCADE
      )
    `);

    console.log('Tables created successfully');
  } catch (error) {
    console.error('Error creating tables:', error);
  }
}

module.exports = { 
  pool, 
  query: (sql, values) => pool.query(sql, values),
  getConnection: () => pool.getConnection(),
  createTables 
};