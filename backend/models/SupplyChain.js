const mongoose = require('mongoose');

const supplyChainSchema = new mongoose.Schema({
    batchId: { type: String, required: true },
    stage: { 
        type: String, 
        required: true, 
        enum: ['manufacturer', 'distributor', 'pharmacy'] 
    },
    updatedBy: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('SupplyChain', supplyChainSchema);
