const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const validator = require('validator');

/**
 * User Schema
 * -----------
 * Stores user account details. Passwords are NEVER stored in plain text —
 * they are hashed via bcrypt in a pre-save hook before persisting.
 */
const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      minlength: [2, 'Full name must be at least 2 characters'],
      maxlength: [50, 'Full name cannot exceed 50 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      unique: true, // Enforces uniqueness at the DB level
      lowercase: true,
      trim: true,
      validate: [validator.isEmail, 'Please provide a valid email address'],
    },
    password: {
      type: String,
      required: [true, 'Password is required'],
      minlength: [8, 'Password must be at least 8 characters'],
      select: false, // Never return password field by default in queries
    },
    lastLogin: {
      type: Date,
      default: null,
    },
    // Bonus feature: track cumulative stopwatch usage time (in milliseconds)
    totalStopwatchTime: {
      type: Number,
      default: 0,
    },
    createdAt: {
      type: Date,
      default: Date.now,
    },
  },
  { versionKey: false }
);

/**
 * Pre-save hook: hash the password before saving to the database.
 * Only runs if the password field was actually modified (avoids re-hashing
 * an already-hashed password on unrelated updates, e.g. updating lastLogin).
 */
userSchema.pre('save', async function (next) {
  if (!this.isModified('password')) return next();

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  next();
});

/**
 * Instance method: compare a plain-text candidate password against the
 * hashed password stored in the database. Used during login.
 */
userSchema.methods.comparePassword = async function (candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
