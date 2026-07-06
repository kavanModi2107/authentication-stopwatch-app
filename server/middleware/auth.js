const jwt = require('jsonwebtoken');
const User = require('../models/User');
const ErrorResponse = require('../utils/errorResponse');

/**
 * protect
 * -------
 * Middleware that verifies a JWT before allowing access to a route.
 * The token is read from an httpOnly cookie (preferred) or, as a fallback,
 * from the Authorization header ("Bearer <token>") for API clients that
 * cannot use cookies.
 *
 * If the token is missing or invalid, a 401 is thrown — the frontend's
 * ProtectedRoute component listens for this and redirects to /login.
 */
const protect = async (req, res, next) => {
  try {
    let token;

    // 1. Try to read token from httpOnly cookie
    if (req.cookies && req.cookies.token) {
      token = req.cookies.token;
    }
    // 2. Fallback: Authorization header
    else if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      throw new ErrorResponse('Not authorized, no token provided', 401);
    }

    // Verify token signature and expiry
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the user (minus password) to the request for downstream handlers
    const user = await User.findById(decoded.id);
    if (!user) {
      throw new ErrorResponse('Not authorized, user no longer exists', 401);
    }

    req.user = user;
    next();
  } catch (error) {
    next(error); // Forwarded to the global error handler
  }
};

module.exports = protect;
