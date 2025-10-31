const User = require('../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// @desc    Register user
// @route   POST /api/auth/register
// @access  Public
exports.register = async (req, res, next) => {
  // accept either `email` or `username` from frontend
  const raw = (req.body.email || req.body.username || '').toString();
  const password = req.body.password;
  const role = req.body.role || 'user';

  const identifier = raw.trim().toLowerCase();

  try {
    console.log('Registration attempt:', { identifier, role });

    if (!identifier || !password) {
      return res.status(400).json({ success: false, message: 'Username/email and password are required' });
    }

    // Check if user already exists
    const existingUser = await User.findOne({ username: identifier });
    if (existingUser) {
      console.log('User already exists:', identifier);
      return res.status(409).json({ success: false, message: 'User already exists' });
    }

    // Create user (pre-save will hash password)
    const user = await User.create({
      username: identifier,
      password,
      role,
    });

    console.log('User created successfully:', identifier);
    sendTokenResponse(user, 201, res);
  } catch (err) {
    console.error('Registration error:', err);
    if (err.code === 11000) {
      return res.status(409).json({ success: false, message: 'User already exists (duplicate key)' });
    }
    res.status(500).json({ success: false, message: 'Server error' });
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
exports.login = async (req, res, next) => {
  const raw = (req.body.email || req.body.username || '').toString();
  const password = req.body.password;
  const identifier = raw.trim().toLowerCase();

  console.log('Login attempt:', { identifier });

  if (!identifier || !password) {
    return res.status(400).json({ success: false, message: 'Username/email and password are required' });
  }

  // Check for user
  const user = await User.findOne({ username: identifier }).select('+password');

  if (!user) {
    console.log('User not found:', identifier);
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  // Check if password matches
  const isMatch = await user.matchPassword(password);

  if (!isMatch) {
    console.log('Password mismatch for user:', identifier);
    return res.status(401).json({ success: false, message: 'Invalid credentials' });
  }

  console.log('Login successful:', identifier);
  sendTokenResponse(user, 200, res);
};

// @desc    Forgot password
// @route   POST /api/auth/forgot-password
// @access  Public
exports.forgotPassword = async (req, res) => {
  const raw = (req.body.email || req.body.username || '').toString();
  const newPassword = req.body.newPassword;
  const identifier = raw.trim().toLowerCase();

  console.log('Password reset attempt:', { identifier });

  try {
    const user = await User.findOne({ username: identifier });

    if (!user) {
      console.log('User not found for password reset:', identifier);
      return res.status(404).json({ message: 'User not found' });
    }

    // Update password directly (pre-save hook will hash it)
    user.password = newPassword;
    await user.save();

    console.log('Password reset successful:', identifier);
    res.status(200).json({ message: 'Password updated successfully' });
  } catch (err) {
    console.error('Password reset error:', err.message);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get token from model, create cookie and send response
const sendTokenResponse = (user, statusCode, res) => {
  // Create token (include username so frontend can decode payload)
  const token = jwt.sign({ id: user._id, username: user.username, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE,
  });

  res.status(statusCode).json({
    success: true,
    token,
    user: {
        username: user.username,
        role: user.role
    }
  });
};
