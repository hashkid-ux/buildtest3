/**
 * @typedef {import('express').Request} Request
 * @typedef {import('express').Response} Response
 * @typedef {import('express').NextFunction} NextFunction
 * @typedef {import('jsonwebtoken').JsonWebTokenError} JsonWebTokenError
 * @typedef {import('jsonwebtoken').TokenExpiredError} TokenExpiredError
 */

/**
 * Error handler middleware for Express applications.
 * Catches all errors and sends appropriate response based on error type.
 * Handles JWT verification errors specifically.
 *
 * @param {Error} err - The error object
 * @param {Request} req - The Express request object
 * @param {Response} res - The Express response object
 * @param {NextFunction} next - The next middleware function
 */
function errorHandler(err, req, res, next) {
    if (err instanceof JsonWebTokenError) {
        return res.status(401).json({ message: 'Invalid token' });
    }
    if (err instanceof TokenExpiredError) {
        return res.status(401).json({ message: 'Token expired' });
    }
    if (res.headersSent) {
        return next(err);
    }
    res.status(err.status || 500).json({ message: err.message || 'Internal server error' });
}

module.exports = errorHandler;