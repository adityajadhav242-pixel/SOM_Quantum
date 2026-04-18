const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');
const os = require('os');
const fs = require('fs');

dotenv.config();

const authRoutes = require('./routes/authRoutes');
const medicineRoutes = require('./routes/medicineRoutes');
const scanRoutes = require('./routes/scanRoutes');
const pillRoutes = require('./routes/pillRoutes');
const reportRoutes = require('./routes/reportRoutes');

const app = express();

const uploadDir = path.join(os.tmpdir(), 'som-uploads');
fs.mkdirSync(uploadDir, { recursive: true });

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(uploadDir));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/medicine', medicineRoutes);
app.use('/api/scan', scanRoutes);
app.use('/api/pill-analysis', pillRoutes);
app.use('/api/reports', reportRoutes);

const sequelize = require('./config/database');
sequelize.authenticate()
    .then(() => console.log('MySQL (Sequelize) connected'))
    .catch(err => console.log('Sequelize connection error:', err));

sequelize.sync()
    .then(() => console.log('Database synchronized'))
    .catch(err => console.log('Error syncing database:', err));

module.exports = app;
