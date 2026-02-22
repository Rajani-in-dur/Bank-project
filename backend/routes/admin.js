const express = require('express');
const db = require('../db');
const verifyToken = require('../middleware/verifyToken');

const router = express.Router();

const verifyAdmin = (req, res, next) => {
    if (req.user.role !== 'Admin') {
        return res.status(403).json({ error: 'Admin access required' });
    }
    next();
};

router.get('/users', verifyToken, verifyAdmin, async (req, res) => {
    try {
        const [users] = await db.query('SELECT uid, username, email, phone, balance, role FROM KodUser');
        res.json({ users });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.put('/update-balance', verifyToken, verifyAdmin, async (req, res) => {
    const { uid, balance } = req.body;

    try {
        await db.query('UPDATE KodUser SET balance = ? WHERE uid = ?', [balance, uid]);
        res.json({ success: true, message: 'Balance updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

router.delete('/delete-user/:uid', verifyToken, verifyAdmin, async (req, res) => {
    const { uid } = req.params;

    try {
        await db.query('DELETE FROM UserToken WHERE uid = ?', [uid]);
        await db.query('DELETE FROM Transaction WHERE sender_uid = ? OR receiver_uid = ?', [uid, uid]);
        await db.query('DELETE FROM KodUser WHERE uid = ?', [uid]);
        res.json({ success: true, message: 'User deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;
