const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const { analyzePill } = require('../controllers/pillController');

// Multer Config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        cb(null, `pill-${Date.now()}-${file.originalname}`);
    }
});

const upload = multer({ storage });

// POST /api/pill-analysis
router.post('/', upload.single('image'), analyzePill);

module.exports = router;
