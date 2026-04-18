const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const SupplyChain = sequelize.define('SupplyChain', {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    batchId: { type: DataTypes.STRING, allowNull: false },
    stage: { type: DataTypes.ENUM('manufacturer','distributor','pharmacy'), allowNull: false },
    updatedBy: { type: DataTypes.STRING, allowNull: false },
    timestamp: { type: DataTypes.DATE, allowNull: false, defaultValue: DataTypes.NOW }
}, {
    tableName: 'supply_chain',
    timestamps: false
});

module.exports = SupplyChain;
