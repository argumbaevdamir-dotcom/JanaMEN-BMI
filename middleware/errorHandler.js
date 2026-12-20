function notFound(req, res, next) {
    const error = new Error(`Route ${req.method} ${req.originalUrl} not found`);
    error.status = 404;
    next(error);
}

function errorHandler(error, req, res, next) {
    const status = error instanceof SyntaxError && error.status === 400
        ? 400
        : (Number.isInteger(error.status) ? error.status : 500);
    res.status(status).json({ error: status === 500 ? 'Internal server error' : error.message, status });
}

module.exports = { notFound, errorHandler };
