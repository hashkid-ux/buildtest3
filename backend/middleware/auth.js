/**
 * @typedef {Object} AuthRequest
 * @property {Object} headers - The request headers
 * @property {string} headers.authorization - The authorization header containing the JWT token
 */

/**
 * @typedef {Object} AuthResponse
 * @property {function} status - Sets the HTTP status code
 * @property {function} json - Sends a JSON response
 */

/**
 * @typedef {function} NextFunction
 * @param {Error} [err] - An optional error to pass to the next middleware
 */

/**
 * Middleware to authenticate requests using JWT tokens
 * @param {AuthRequest} req - The request object
 * @param {AuthResponse} res - The response object
 * @param {NextFunction} next - The next middleware function
 */
const auth = (req, res, next) => {
    const token = req.headers.authorization;

    if (!token) {
        return res.status(401).json({ message: 'Access denied. No token provided.' });
    }

    try {
        const decoded = require('jsonwebtoken').verify(token.split(' ')[1], process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (err) {
        res.status(400).json({ message: 'Invalid token.' });
    }
};

module.exports = auth;