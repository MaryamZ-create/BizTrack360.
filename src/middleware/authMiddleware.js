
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

    // Check JWT secret
    if (!process.env.JWT_SECRET) {
        const error = new Error('JWT_SECRET is not configured.');
        error.statusCode = 500;
        return next(error);
    }

    try {
        // Verify JWT token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // Store authenticated user information
        req.user = {
            userId: decoded.userId,
            businessId: decoded.businessId,
            role: decoded.role
        };

        next();

    } catch (err) {
        const error = new Error('Invalid or expired token.');
        error.statusCode = 401;
        next(error);
    }
};

module.exports = authMiddleware;
