const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const os = require('os');
const fs = require('fs');
const { analyzePill } = require('../controllers/pillController');

const uploadDir = path.join(os.tmpdir(), 'som-uploads');
fs.mkdirSync(uploadDir, { recursive: true });

// Multer Config
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        cb(null, `pill-${Date.now()}-${file.originalname}`);
    }
});

const upload = multer({ storage });

// POST /api/pill-analysis
router.post('/', upload.single('image'), analyzePill);

module.exports = router;
