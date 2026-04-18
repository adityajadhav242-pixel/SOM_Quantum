const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Medicine = sequelize.define('Medicine', {
    id: { type: DataTypes.INTEGER.UNSIGNED, autoIncrement: true, primaryKey: true },
    name: { type: DataTypes.STRING, allowNull: false },
    batchId: { type: DataTypes.STRING, allowNull: false, unique: true },
    manufacturer: { type: DataTypes.STRING, allowNull: false },
    expiry: { type: DataTypes.DATE, allowNull: false },
    qrCode: { type: DataTypes.STRING, allowNull: false }
}, {
    tableName: 'medicines'
});

module.exports = Medicine;
