const jwt = require('jsonwebtoken');

const authenticateToken = (req, res, next) => {
    const token = req.header('Authorization').replace('Bearer', ''). trim();
    console.log("Token being verified:", token); // Log the token being verified

    if (!token) {
        return res.status(401).json({ message: 'No token. Authorization denied.'});

    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;

        const routeUsername = req.params.username;
        if (routeUsername && routeUsername !== decoded.username) {
            return res.status(403).json({ message: 'Forbidden: You can only access your own account.' });
        }

        next();
    } catch (error) {
        console.error("Token verification failed:", error.message);

        return res.status(401).json({ message: 'Token is not valid.'});

    }
};

module.exports = authenticateToken;