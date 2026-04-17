const mongoose = require('mongoose');

const medicineSchema = new mongoose.Schema({
    name: { type: String, required: true },
    batchId: { type: String, required: true, unique: true },
    manufacturer: { type: String, required: true },
    expiry: { type: Date, required: true },
    qrCode: { type: String, required: true }
}, { timestamps: true });

module.exports = mongoose.model('Medicine', medicineSchema);
