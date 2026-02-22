const express = require('express');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../db');
const verifyToken = require('../middleware/verifyToken');

const router = express.Router();

router.post('/register', async (req, res) => {
    const { uid, username, password, email, phone } = req.body;

    try {
        // Validate input
        if (!uid || !username || !password || !email || !phone) {
            return res.status(400).json({ error: 'All fields are required' });
        }

        const hashedPassword = await bcrypt.hash(password, 10);
        
        console.log('Attempting to register user:', username);
        await db.query(
            'INSERT INTO KodUser (uid, username, email, password, balance, phone, role) VALUES (?, ?, ?, ?, 100000, ?, ?)',
            [uid, username, email, hashedPassword, phone, 'Customer']
        );

        console.log('User registered successfully:', username);
        res.status(201).json({ success: true, message: 'Registration successful' });
    } catch (err) {
        console.error('Registration error:', err);
        if (err.code === 'ER_DUP_ENTRY') {
            res.status(409).json({ error: 'Username or email already exists' });
        } else {
            res.status(500).json({ error: 'Database error: ' + err.message });
        }
    }
});

router.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {
        if (!username || !password) {
            return res.status(400).json({ error: 'Username and password are required' });
        }

        console.log('Login attempt for user:', username);
        const [users] = await db.query('SELECT * FROM KodUser WHERE username = ?', [username]);

        if (users.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const user = users[0];
        const validPassword = await bcrypt.compare(password, user.password);

        if (!validPassword) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const token = jwt.sign(
            { username: user.username, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1h', subject: user.username }
        );

        const expiry = new Date(Date.now() + 3600000);
        console.log('Storing token for user:', username);
        await db.query(
            'INSERT INTO UserToken (token, uid, expiry) VALUES (?, ?, ?)',
            [token, user.uid, expiry]
        );

        res.cookie('token', token, { httpOnly: true, maxAge: 3600000, path: '/' });
        console.log('Login successful for user:', username);
        res.status(200).json({ success: true, message: 'Login successful', token: token });
    } catch (err) {
        console.error('Login error:', err);
        res.status(500).json({ error: 'Database error: ' + err.message });
    }
});

router.get('/balance', verifyToken, async (req, res) => {
    try {
        const [users] = await db.query('SELECT balance FROM KodUser WHERE username = ?', [req.user.username]);

        if (users.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json({ balance: users[0].balance });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.post('/transfer', verifyToken, async (req, res) => {
    const { receiverUsername, amount } = req.body;
    const connection = await db.getConnection();

    try {
        await connection.beginTransaction();

        const [sender] = await connection.query('SELECT uid, balance FROM KodUser WHERE username = ?', [req.user.username]);
        const [receiver] = await connection.query('SELECT uid, balance FROM KodUser WHERE username = ?', [receiverUsername]);

        if (receiver.length === 0) {
            await connection.rollback();
            return res.status(404).json({ error: 'Receiver not found' });
        }

        if (sender[0].balance < amount) {
            await connection.rollback();
            return res.status(400).json({ error: 'Insufficient balance' });
        }

        if (amount <= 0) {
            await connection.rollback();
            return res.status(400).json({ error: 'Invalid amount' });
        }

        await connection.query('UPDATE KodUser SET balance = balance - ? WHERE uid = ?', [amount, sender[0].uid]);
        await connection.query('UPDATE KodUser SET balance = balance + ? WHERE uid = ?', [amount, receiver[0].uid]);
        await connection.query('INSERT INTO Transaction (sender_uid, receiver_uid, amount) VALUES (?, ?, ?)', [sender[0].uid, receiver[0].uid, amount]);

        await connection.commit();
        res.json({ success: true, message: 'Transfer successful' });
    } catch (err) {
        await connection.rollback();
        res.status(500).json({ error: err.message });
    } finally {
        connection.release();
    }
});

router.get('/transactions', verifyToken, async (req, res) => {
    try {
        const [user] = await db.query('SELECT uid FROM KodUser WHERE username = ?', [req.user.username]);
        
        const [transactions] = await db.query(
            `SELECT t.transaction_id, t.amount, t.transaction_date, t.status,
                    s.username as sender, r.username as receiver
             FROM Transaction t
             JOIN KodUser s ON t.sender_uid = s.uid
             JOIN KodUser r ON t.receiver_uid = r.uid
             WHERE t.sender_uid = ? OR t.receiver_uid = ?
             ORDER BY t.transaction_date DESC`,
            [user[0].uid, user[0].uid]
        );

        res.json({ transactions });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.get('/profile', verifyToken, async (req, res) => {
    try {
        const [users] = await db.query('SELECT username, email, phone FROM KodUser WHERE username = ?', [req.user.username]);
        
        if (users.length === 0) {
            return res.status(404).json({ error: 'User not found' });
        }

        res.json({ profile: users[0] });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/profile', verifyToken, async (req, res) => {
    const { email, phone, password } = req.body;

    try {
        if (password) {
            const hashedPassword = await bcrypt.hash(password, 10);
            await db.query('UPDATE KodUser SET email = ?, phone = ?, password = ? WHERE username = ?', 
                [email, phone, hashedPassword, req.user.username]);
        } else {
            await db.query('UPDATE KodUser SET email = ?, phone = ? WHERE username = ?', 
                [email, phone, req.user.username]);
        }

        res.json({ success: true, message: 'Profile updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
