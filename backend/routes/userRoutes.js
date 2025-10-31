const express = require('express');
const { getUser, getAdmin } = require('../controllers/userController');
const { protect } = require('../middleware/authMiddleware');
const { admin } = require('../middleware/roleMiddleware');
const router = express.Router();

router.get('/user', protect, getUser);
router.get('/admin', protect, admin, getAdmin);

// Dev-only route to list users (username + role). Enabled only when NODE_ENV !== 'production'.
if (process.env.NODE_ENV !== 'production') {
	const { getAllUsers } = require('../controllers/userController');
	router.get('/debug/users', protect, getAllUsers);
}

module.exports = router;
