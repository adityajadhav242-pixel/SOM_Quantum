const path = require('path');

exports.analyzePill = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ message: "No pill image uploaded" });
        }

        const imagePath = `/uploads/${req.file.filename}`;
        
        // Simulate AI Logic
        const matchPercentage = Math.floor(Math.random() * (95 - 65 + 1)) + 65;
        let risk = "Low";
        let recommendation = "Safe to use (Verify Batch ID for 100% certainty)";
        let color = "White";
        let shape = "Oval";

        if (matchPercentage < 75) {
            risk = "Medium";
            recommendation = "Verify with a pharmacist before consumption.";
        } else if (matchPercentage < 60) {
            risk = "High";
            recommendation = "AVOID CONSUMPTION. Packaging mismatch detected.";
        }

        // Mock feature extraction
        const features = ["Smooth Texture", "Engraved markings detected", "Standard dimensions"];

        res.json({
            image: imagePath,
            matchPercentage,
            risk,
            recommendation,
            possibleMedicine: "Paracetamol 500mg",
            detectedFeatures: features,
            properties: { color, shape }
        });

    } catch (error) {
        console.error("Pill Analysis Error:", error);
        res.status(500).json({ message: "Error during pill analysis", error: error.message });
    }
};
