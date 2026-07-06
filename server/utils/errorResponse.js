/**
 * ErrorResponse
 * -------------
 * Custom Error class that carries an HTTP status code alongside the message.
 * Lets controllers throw meaningful errors that the global error handler
 * can translate directly into proper HTTP responses.
 */
class ErrorResponse extends Error {
  constructor(message, statusCode) {
    super(message);
    this.statusCode = statusCode;
  }
}

module.exports = ErrorResponse;
