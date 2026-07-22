const jwt = require('jsonwebtoken');
const SECRET_KEY = 'ROLLERCOASTER_SECRET_KEY';
const authenticated = (req, res, next) => {
    const header = req.headers['authorization'];
    if (!header) return res.status(404).json({ 'message': 'Authorization missing' });
    const token = header.split(' ')[1];
    if (!token) return res.status(404).json({ 'message': 'Token required' });
    jwt.verify(token, SECRET_KEY, (err, decoded) => {
        if (err) return res.status(401).json(err);
        req.user = decoded;
        next();
    });
}

module.exports = authenticated;