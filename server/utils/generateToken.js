const jwt = require('jsonwebtoken');

/**
 * generateToken
 * -------------
 * Signs a JWT containing the user's ID and sets it as an httpOnly cookie
 * on the response. httpOnly prevents JavaScript (and therefore XSS attacks)
 * from ever reading the token — it can only be sent automatically by the
 * browser with each request.
 *
 * @param {Object} res - Express response object
 * @param {String} userId - MongoDB user _id to embed in the token
 */
const generateToken = (res, userId) => {
  const token = jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || '7d',
  });

  const cookieExpiryDays = Number(process.env.COOKIE_EXPIRES_IN_DAYS) || 7;

  res.cookie('token', token, {
    httpOnly: true, // Not accessible via document.cookie (XSS protection)
    secure: process.env.NODE_ENV === 'production', // HTTPS only in production
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: cookieExpiryDays * 24 * 60 * 60 * 1000,
  });

  return token;
};

module.exports = generateToken;
