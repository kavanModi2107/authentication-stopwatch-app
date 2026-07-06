const express = require('express');
const router = express.Router();

const {
  register,
  login,
  getProfile,
  logout,
  saveStopwatchTime,
} = require('../controllers/authController');
const protect = require('../middleware/auth');

// Public routes
router.post('/register', register);
router.post('/login', login);

// Private routes — `protect` runs first and attaches req.user
router.get('/profile', protect, getProfile);
router.post('/logout', protect, logout);
router.post('/stopwatch-time', protect, saveStopwatchTime);

module.exports = router;
