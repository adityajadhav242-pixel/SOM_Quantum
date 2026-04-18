const express = require('express');
const router = express.Router();
const { createReport, listReports } = require('../controllers/reportController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

// POST /api/reports - save a report (optional auth)
router.post('/', protect, createReport);

// GET /api/reports - list saved reports (admin optional)
router.get('/', /*protect, authorizeRoles('admin')*/ listReports);

module.exports = router;
