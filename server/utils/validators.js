const validator = require('validator');

/**
 * validateRegisterInput
 * ----------------------
 * Validates the fields required for registration.
 * Returns an array of error strings (empty array = valid).
 */
const validateRegisterInput = ({ fullName, email, password, confirmPassword }) => {
  const errors = [];

  if (!fullName || !fullName.trim()) errors.push('Full name is required');
  if (!email || !email.trim()) errors.push('Email is required');
  else if (!validator.isEmail(email)) errors.push('Please provide a valid email address');

  if (!password) errors.push('Password is required');
  else if (password.length < 8) errors.push('Password must be at least 8 characters');

  if (!confirmPassword) errors.push('Please confirm your password');
  else if (password !== confirmPassword) errors.push('Passwords do not match');

  return errors;
};

/**
 * validateLoginInput
 * ------------------
 * Validates the fields required for login.
 */
const validateLoginInput = ({ email, password }) => {
  const errors = [];

  if (!email || !email.trim()) errors.push('Email is required');
  if (!password) errors.push('Password is required');

  return errors;
};

module.exports = { validateRegisterInput, validateLoginInput };
