const Tesseract = require('tesseract.js');
const Medicine = require('../models/Medicine');
const SupplyChain = require('../models/SupplyChain');
const path = require('path');

exports.scanMedicine = async (req, res) => {
    try {
        const { batchId: inputBatchId } = req.body;
        let ocrData = null;
        let aiMatch = Math.floor(Math.random() * (98 - 75 + 1)) + 75; // Simulate AI match 75-98%
        let trustScore = 0;
        let status = "Fake";

        // 1. OCR Extraction (if image is uploaded)
        if (req.file) {
            const imagePath = req.file.path;
            const { data: { text } } = await Tesseract.recognize(imagePath, 'eng');
            ocrData = text;
            console.log("OCR Extracted Text:", ocrData);
        }

        // 2. Fetch Medicine from Database
        const batchId = inputBatchId || (ocrData && ocrData.match(/BTH-\d+/)?.[0]);
        if (!batchId) {
            return res.status(400).json({ message: "Could not identify Batch ID from scan" });
        }

        const medicine = await Medicine.findOne({ batchId: batchId.toUpperCase() });
        if (!medicine) {
            return res.status(404).json({ message: "Medicine not found in verified database" });
        }

        // 3. Trust Score Logic
        // QR/BatchId Valid?
        trustScore += 30;

        // OCR Match? (Check if medicine name exists in OCR text)
        if (ocrData && ocrData.toLowerCase().includes(medicine.name.toLowerCase())) {
            trustScore += 20;
        }

        // AI Match > 70?
        if (aiMatch > 70) {
            trustScore += 30;
        }

        // Supply Chain Exists?
        const history = await SupplyChain.find({ batchId: medicine.batchId });
        if (history && history.length > 0) {
            trustScore += 20;
        }

        // 4. Final Status Determination
        if (trustScore >= 80) status = "Genuine";
        else if (trustScore >= 50) status = "Suspicious";
        else status = "Fake";

        res.json({
            status: status,
            trustScore: trustScore,
            aiMatch: aiMatch,
            medicine: medicine,
            ocrExtracted: ocrData ? "Extracted successfully" : "No image provided",
            history: history
        });

    } catch (error) {
        console.error("Scan error:", error);
        res.status(500).json({ message: "Error processing scan", error: error.message });
    }
};
