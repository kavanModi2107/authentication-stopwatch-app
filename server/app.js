const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const cookieParser = require('cookie-parser');
const rateLimit = require('express-rate-limit');

const errorHandler = require('./middleware/errorHandler');

// Route imports
const authRoutes = require('./routes/authRoutes');

const app = express();

// ============================
// SECURITY & CORE MIDDLEWARE
// ============================

// Set secure HTTP headers
app.use(helmet());

// Enable CORS — only allow requests from our client, and allow cookies
app.use(
  cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true,
  })
);

// Parse incoming JSON request bodies
app.use(express.json());

// Parse cookies (used for storing JWT in an httpOnly cookie)
app.use(cookieParser());

// Rate limiter — protects auth routes from brute-force attacks
// Limits each IP to 100 requests per 15 minutes across the API
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  message: {
    success: false,
    message: 'Too many requests from this IP, please try again after 15 minutes',
  },
  standardHeaders: true,
  legacyHeaders: false,
});
app.use('/api', apiLimiter);

// A stricter limiter specifically for login/register to prevent credential stuffing
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  message: {
    success: false,
    message: 'Too many authentication attempts, please try again later',
  },
  standardHeaders: true,
  legacyHeaders: false,
});

// ============================
// ROUTES
// ============================

app.get('/api/health', (req, res) => {
  res.status(200).json({ success: true, message: 'Server is healthy 🚀' });
});

// Apply the stricter limiter only to auth routes, then mount them
app.use('/api/auth', authLimiter, authRoutes);

// ============================
// 404 HANDLER (for unmatched routes)
// ============================
app.use((req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// ============================
// GLOBAL ERROR HANDLER (must be last)
// ============================
app.use(errorHandler);

module.exports = app;
