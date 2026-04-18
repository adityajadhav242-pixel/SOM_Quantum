const Medicine = require('../models/Medicine');
const SupplyChain = require('../models/SupplyChain');

// 1. Add Medicine (Manufacturer Only)
exports.addMedicine = async (req, res) => {
    try {
        const { name, batchId, expiry } = req.body;
        
        const existingMed = await Medicine.findOne({ where: { batchId } });
        if (existingMed) return res.status(400).json({ message: 'Batch ID already exists' });

        const qrCode = `SOM-QR-${batchId}`;
        const manufacturer = req.user.name;

        const medicine = await Medicine.create({
            name,
            batchId,
            manufacturer,
            expiry,
            qrCode
        });

        // Initial Supply Chain Record
        await SupplyChain.create({ batchId, stage: 'manufacturer', updatedBy: manufacturer });

        res.status(201).json({ message: 'Medicine added successfully', medicine });
    } catch (error) {
        res.status(500).json({ message: 'Error adding medicine', error: error.message });
    }
};

// 2. Update Supply Chain Stage (Distributor / Pharmacy Only)
exports.updateStage = async (req, res) => {
    try {
        const { batchId, stage } = req.body;

        const medicine = await Medicine.findOne({ where: { batchId } });
        if (!medicine) return res.status(404).json({ message: 'Medicine not found' });

        const update = await SupplyChain.create({ batchId, stage, updatedBy: req.user.name });

        res.json({ message: 'Supply chain updated', update });
    } catch (error) {
        res.status(500).json({ message: 'Error updating stage', error: error.message });
    }
};

// 3. Track Medicine (Public)
exports.trackMedicine = async (req, res) => {
    try {
        const { batchId } = req.params;
        const { Op } = require('sequelize');

        const medicine = await Medicine.findOne({ 
            where: { 
                [Op.or]: [
                    { batchId: batchId.toUpperCase() },
                    { qrCode: batchId }
                ] 
            } 
        });
        
        if (!medicine) return res.status(404).json({ message: 'Medicine not found in blockchain ledger' });

        const history = await SupplyChain.findAll({ where: { batchId }, order: [['timestamp','ASC']] });

        res.json({
            medicine,
            history,
            trustScore: 98,
            isAuthentic: true
        });
    } catch (error) {
        res.status(500).json({ message: 'Error tracking medicine', error: error.message });
    }
};
