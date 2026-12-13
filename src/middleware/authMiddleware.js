
const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (
        !authHeader ||
        typeof authHeader !== 'string' ||
        !authHeader.startsWith('Bearer ')
    ) {
        const error = new Error('Authentication required. Please login.');
        error.statusCode = 401;
        return next(error);
    }

    const token = authHeader.slice(7).trim();

    if (!token) {
        const error = new Error('Invalid authentication token.');
        error.statusCode = 401;
        return next(error);
    }

    if (!process.env.JWT_SECRET) {
        const error = new Error('JWT_SECRET is not configured.');
        error.statusCode = 500;
        return next(error);
    }

    try {
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET,
            { algorithms: ['HS256'] }
        );

        const validUserId =
            Number.isSafeInteger(decoded.userId) &&
            decoded.userId > 0;

        const validBusinessId =
            Number.isSafeInteger(decoded.businessId) &&
            decoded.businessId > 0;

        const validRole =
            typeof decoded.role === 'string' &&
            decoded.role.trim().length > 0;

        if (!validUserId || !validBusinessId || !validRole) {
            const error = new Error('Invalid authentication token.');
            error.statusCode = 401;
            return next(error);
        }

        req.user = {
            userId: decoded.userId,
            businessId: decoded.businessId,
            role: decoded.role
        };

        return next();

    } catch (err) {
        const error = new Error('Invalid or expired token.');
        error.statusCode = 401;
        return next(error);
    }
};

module.exports = authMiddleware;
