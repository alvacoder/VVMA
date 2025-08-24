const jwt = require('jsonwebtoken');

const authMiddleware = async (req, res, next) => {
    try {
        const token = req.headers.authorization.split(' ')[1];

        if (!token) {
            return res.status(401).json({ error: 'Authorization required' });
        }
        
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) { 
        return res.status(401).json({ error: 'Invalid token' });
    }
};

const admin = async (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(' ')[1];

        
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        if (decoded.role !== 'admin') {
            return res.status(401).json({ error: 'Authorization required' });
        }
        req.user = decoded;
        next();
    } catch (err) { 
        return res.status(401).json({ error: 'Invalid token' });
    }
};

module.exports = { authMiddleware, admin };