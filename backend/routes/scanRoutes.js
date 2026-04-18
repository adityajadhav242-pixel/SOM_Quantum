const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { scanMedicine } = require('../controllers/scanController');

// Configure Multer for image uploads
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, `${Date.now()}-${file.originalname}`);
    }
});

const upload = multer({ storage });

// POST /api/scan
router.post('/', upload.single('image'), scanMedicine);

module.exports = router;
