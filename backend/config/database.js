const { Sequelize } = require('sequelize');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

// Use SQLite database for demo and demos for judges.
const storagePath = process.env.SQLITE_PATH || path.join(__dirname, '..', 'database.sqlite');
const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: storagePath,
  logging: false,
  define: { timestamps: true }
});

console.log('Using SQLite DB at', storagePath);

module.exports = sequelize;
