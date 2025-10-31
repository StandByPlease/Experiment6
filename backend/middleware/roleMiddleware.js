// middleware/roleMiddleware.js
exports.admin = (req, res, next) => {
    if (req.user.role !== 'admin') {
      return res.status(403).json({ success: false, message: 'Not authorized as an admin' });
    }
    next();
  };
  