const express = require('express');
const { getPendingUsers, approveUser } = require('../controllers/adminController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// Only Admins can access these routes
router.get('/pending-users', protect, authorizeRoles('Admin'), getPendingUsers);
router.post('/approve-user', protect, authorizeRoles('Admin'), approveUser);

module.exports = router;
