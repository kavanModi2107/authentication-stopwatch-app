const User = require('../models/User');
const generateToken = require('../utils/generateToken');
const ErrorResponse = require('../utils/errorResponse');
const { validateRegisterInput, validateLoginInput } = require('../utils/validators');

/**
 * @desc    Register a new user
 * @route   POST /api/auth/register
 * @access  Public
 */
const register = async (req, res, next) => {
  try {
    const { fullName, email, password, confirmPassword } = req.body;

    // Run field validation
    const errors = validateRegisterInput({ fullName, email, password, confirmPassword });
    if (errors.length > 0) {
      throw new ErrorResponse(errors.join(', '), 400);
    }

    // Check for existing user with this email
    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      throw new ErrorResponse('This email is already registered', 400);
    }

    // Create the user — password is hashed automatically via the pre-save hook
    const user = await User.create({ fullName, email, password });

    // Log the user in immediately after registration
    generateToken(res, user._id);

    res.status(201).json({
      success: true,
      message: 'Account created successfully',
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Log in an existing user
 * @route   POST /api/auth/login
 * @access  Public
 */
const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const errors = validateLoginInput({ email, password });
    if (errors.length > 0) {
      throw new ErrorResponse(errors.join(', '), 400);
    }

    // Explicitly select password since schema excludes it by default
    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      throw new ErrorResponse('Invalid email or password', 401);
    }

    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      throw new ErrorResponse('Invalid email or password', 401);
    }

    // Update last login timestamp (bonus feature)
    user.lastLogin = new Date();
    await user.save();

    generateToken(res, user._id);

    res.status(200).json({
      success: true,
      message: 'Logged in successfully',
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        lastLogin: user.lastLogin,
        totalStopwatchTime: user.totalStopwatchTime,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Get the currently authenticated user's profile
 * @route   GET /api/auth/profile
 * @access  Private (requires valid JWT)
 */
const getProfile = async (req, res, next) => {
  try {
    // req.user was attached by the `protect` middleware
    const user = req.user;

    res.status(200).json({
      success: true,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        lastLogin: user.lastLogin,
        totalStopwatchTime: user.totalStopwatchTime,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Log out the current user
 * @route   POST /api/auth/logout
 * @access  Private
 */
const logout = async (req, res, next) => {
  try {
    // Clear the httpOnly cookie by overwriting it with an expired one
    res.cookie('token', '', {
      httpOnly: true,
      expires: new Date(0),
    });

    res.status(200).json({ success: true, message: 'Logged out successfully' });
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Save accumulated stopwatch usage time for the user (bonus feature)
 * @route   POST /api/auth/stopwatch-time
 * @access  Private
 */
const saveStopwatchTime = async (req, res, next) => {
  try {
    const { elapsedMs } = req.body;

    if (typeof elapsedMs !== 'number' || elapsedMs < 0) {
      throw new ErrorResponse('elapsedMs must be a non-negative number', 400);
    }

    const user = req.user;
    user.totalStopwatchTime += elapsedMs;
    await user.save();

    res.status(200).json({
      success: true,
      message: 'Stopwatch time saved',
      totalStopwatchTime: user.totalStopwatchTime,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, getProfile, logout, saveStopwatchTime };
