/**
 * @typedef {import('express').Request} Request
 * @typedef {import('express').Response} Response
 * @typedef {import('express').NextFunction} NextFunction
 * @typedef {import('jsonwebtoken').VerifyOptions} VerifyOptions
 */

/**
 * Rate limit middleware for Express applications.
 * @param {object} options - Options for the rate limiter.
 * @param {number} options.windowMs - Time window in milliseconds.
 * @param {number} options.max - Maximum number of requests allowed in the window.
 * @param {boolean} [options.jwt] - Whether to verify JWT for rate limiting.
 * @param {string} [options.secret] - Secret for JWT verification.
 * @param {VerifyOptions} [options.jwtOptions] - Options for JWT verification.
 * @returns {(req: Request, res: Response, next: NextFunction) => void}
 */
function rateLimit(options) {
  const { windowMs, max, jwt, secret, jwtOptions } = options;
  const rateLimitMap = new Map();

  return function (req, res, next) {
    const key = jwt ? (req.user ? req.user.id : null) : req.ip;

    if (!key) {
      return res.status(401).json({ error: 'Unauthorized' });
    }

    const windowStart = Date.now() - windowMs;
    let requestCount = rateLimitMap.get(key) || [];

    requestCount = requestCount.filter((time) => time > windowStart);

    if (requestCount.length >= max) {
      return res.status(429).json({ error: 'Too many requests, please try again later.' });
    }

    requestCount.push(Date.now());
    rateLimitMap.set(key, requestCount);

    next();
  };
}

module.exports = rateLimit;