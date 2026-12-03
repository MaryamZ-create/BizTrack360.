
const roleMiddleware = (...allowedRoles) => {
    return (req, res, next) => {

        // Check if user is authenticated
        if (!req.user) {
            const error = new Error('Authentication required.');
            error.statusCode = 401;
            return next(error);
        }

        // Check user's role
        if (!allowedRoles.includes(req.user.role)) {
            const error = new Error(
                'You are not authorized to access this resource.'
            );
            error.statusCode = 403;
            return next(error);
        }

        next();
    };
};

module.exports = roleMiddleware;
