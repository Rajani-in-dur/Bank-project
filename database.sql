-- Create Database
CREATE DATABASE IF NOT EXISTS kodbank;
USE kodbank;

-- Create KodUser Table
CREATE TABLE IF NOT EXISTS KodUser (
    uid INT PRIMARY KEY,
    username VARCHAR(255) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    balance DOUBLE DEFAULT 100000,
    phone VARCHAR(20),
    role VARCHAR(50) DEFAULT 'Customer'
);

-- Create UserToken Table
CREATE TABLE IF NOT EXISTS UserToken (
    tid INT PRIMARY KEY AUTO_INCREMENT,
    token TEXT NOT NULL,
    uid INT NOT NULL,
    expiry DATETIME NOT NULL,
    FOREIGN KEY (uid) REFERENCES KodUser(uid)
);


-- Create Transaction Table
CREATE TABLE IF NOT EXISTS Transaction (
    transaction_id INT PRIMARY KEY AUTO_INCREMENT,
    sender_uid INT NOT NULL,
    receiver_uid INT NOT NULL,
    amount DOUBLE NOT NULL,
    transaction_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    status VARCHAR(20) DEFAULT 'SUCCESS',
    FOREIGN KEY (sender_uid) REFERENCES KodUser(uid),
    FOREIGN KEY (receiver_uid) REFERENCES KodUser(uid)
);
