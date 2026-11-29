const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {

    // Get token from request header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        const error = new Error('Authentication required. Please login.');
        error.statusCode = 401;
        return next(error);
    }

    const token = authHeader.split(' ')[1];

    try {
        // Verify JWT token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Store user information in request
        req.user = decoded;

        next();

    } catch (err) {
        const error = new Error('Invalid or expired token.');
        error.statusCode = 401;
        next(error);
    }
};

module.exports = authMiddleware;