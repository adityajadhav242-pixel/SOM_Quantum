const express = require('express');
const router = express.Router();
const { addMedicine, updateStage, trackMedicine } = require('../controllers/medicineController');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

// Manufacturer: Add Medicine
router.post('/add', protect, authorizeRoles('Manufacturer'), addMedicine);

// Distributor/Pharmacy: Update Stage
router.post('/update-stage', protect, authorizeRoles('Distributor', 'Pharmacy'), updateStage);

// Public: Track Medicine
router.get('/track/:batchId', trackMedicine);

module.exports = router;
