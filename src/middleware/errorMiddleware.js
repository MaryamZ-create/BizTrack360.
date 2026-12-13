
const errorMiddleware = (err, req, res, next) => {

    // Determine and validate HTTP status code
    const requestedStatus = Number(err.statusCode || err.status);

    const statusCode =
        Number.isInteger(requestedStatus) &&
        requestedStatus >= 400 &&
        requestedStatus <= 599
            ? requestedStatus
            : 500;

    // Log detailed errors on the server only
    if (statusCode >= 500) {
        console.error('Internal Server Error:', err);
    }

    // Handle invalid JSON
    let message;

    if (err.type === 'entity.parse.failed') {
        message = 'Invalid JSON format.';
    } else if (statusCode >= 500) {
        message = 'Internal Server Error.';
    } else {
        message = err.message || 'Request failed.';
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = errorMiddleware;
