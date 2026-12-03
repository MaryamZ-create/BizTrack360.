
const errorMiddleware = (err, req, res, next) => {

    // Determine status code
    const statusCode = err.statusCode || err.status || 500;

    // Handle invalid JSON
    const message = err.type === 'entity.parse.failed'
        ? 'Invalid JSON format.'
        : err.message || 'Internal Server Error';

    res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = errorMiddleware;
