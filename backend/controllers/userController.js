// @desc    Get user data
// @route   GET /api/user
// @access  Private
exports.getUser = (req, res, next) => {
  res.status(200).json({
    success: true,
    data: {
      username: req.user.username,
      role: req.user.role,
    },
  });
};

// @desc    Get admin data
// @route   GET /api/admin
// @access  Private/Admin
exports.getAdmin = (req, res, next) => {
  res.status(200).json({
    success: true,
    message: 'You have access to the admin route',
  });
};

// Dev-only: list all users (username + role)
// @desc    List users
// @route   GET /api/debug/users
// @access  Private (dev only)
exports.getAllUsers = async (req, res, next) => {
  try {
    if (process.env.NODE_ENV === 'production') {
      return res.status(404).json({ success: false, message: 'Not found' });
    }

    const User = require('../models/User');
    const users = await User.find({}, 'username role').lean();

    res.status(200).json({ success: true, count: users.length, data: users });
  } catch (err) {
    console.error('getAllUsers error:', err);
    res.status(500).json({ success: false, message: 'Server error' });
  }
};
  