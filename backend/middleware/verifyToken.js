const jwt = require('jsonwebtoken');
const db = require('../db');

async function verifyToken(req, res, next) {
    const token = req.cookies.token;
    
    if (!token) {
        console.log('No token provided in request');
        return res.status(401).json({ error: 'No token provided' });
    }

    try {
        console.log('Verifying token...');
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        
        const [rows] = await db.query(
            'SELECT * FROM UserToken WHERE token = ? AND expiry > NOW()',
            [token]
        );

        if (rows.length === 0) {
            console.log('Token not found or expired in database');
            return res.status(401).json({ error: 'Token expired' });
        }

        console.log('Token verified for user:', decoded.username);
        req.user = decoded;
        next();
    } catch (err) {
        console.error('Token verification error:', err.message);
        if (err.name === 'TokenExpiredError') {
            return res.status(401).json({ error: 'Token has expired' });
        }
        return res.status(403).json({ error: 'Invalid token', details: err.message });
    }
}

module.exports = verifyToken;
