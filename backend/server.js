const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

dotenv.config();

const authRoutes = require('./routes/authRoutes');
const medicineRoutes = require('./routes/medicineRoutes');
const scanRoutes = require('./routes/scanRoutes');
const pillRoutes = require('./routes/pillRoutes');
const reportRoutes = require('./routes/reportRoutes');

const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/medicine', medicineRoutes);
app.use('/api/scan', scanRoutes);
app.use('/api/pill-analysis', pillRoutes);
app.use('/api/reports', reportRoutes);
console.log('✅ Auth routes loaded: /api/auth/signup, /api/auth/login');

// Connect to DB via Sequelize (MySQL preferred)
const sequelize = require('./config/database');
sequelize.authenticate()
    .then(() => console.log('MySQL (Sequelize) connected'))
    .catch(err => console.log('Sequelize connection error:', err));

// Sync models (creates tables if they don't exist)
sequelize.sync()
    .then(() => console.log('Database synchronized'))
    .catch(err => console.log('Error syncing database:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
