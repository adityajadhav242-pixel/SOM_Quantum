const dotenv = require('dotenv');

dotenv.config();

const sequelize = require('./config/database');

const User = require('./models/User');
const Medicine = require('./models/Medicine');
const SupplyChain = require('./models/SupplyChain');

async function seed() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ force: true });
    console.log('Connected to MySQL and synced for seeding');

    // Create users
    const users = await Promise.all([
      User.create({ name: 'Acme Pharmaceuticals', email: 'manufacturer@acme.com', password: 'password123', role: 'Manufacturer', status: 'Approved' }),
      User.create({ name: 'FastDistribute', email: 'distributor@fast.com', password: 'password123', role: 'Distributor', status: 'Approved' }),
      User.create({ name: 'HealthPharma', email: 'pharmacy@health.com', password: 'password123', role: 'Pharmacy', status: 'Approved' }),
      User.create({ name: 'Alice Customer', email: 'alice@customer.com', password: 'password123', role: 'Customer', status: 'Approved' })
    ]);

    console.log('Created users:', users.map(u => ({ email: u.email, role: u.role })));

    // Create medicines
    const meds = await Promise.all([
      Medicine.create({ name: 'Paracetamol 500mg', batchId: 'BTH-1001', manufacturer: 'Acme Pharmaceuticals', expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 2)), qrCode: 'SOM-QR-BTH-1001' }),
      Medicine.create({ name: 'Amoxicillin 250mg', batchId: 'BTH-2002', manufacturer: 'Acme Pharmaceuticals', expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 1)), qrCode: 'SOM-QR-BTH-2002' }),
      Medicine.create({ name: 'Ibuprofen 200mg', batchId: 'BTH-3003', manufacturer: 'Acme Pharmaceuticals', expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 3)), qrCode: 'SOM-QR-BTH-3003' })
    ]);

    console.log('Created medicines:', meds.map(m => ({ name: m.name, batchId: m.batchId })));

    // Supply chain history
    const history = [];
    history.push({ batchId: 'BTH-1001', stage: 'manufacturer', updatedBy: 'Acme Pharmaceuticals' });
    history.push({ batchId: 'BTH-1001', stage: 'distributor', updatedBy: 'FastDistribute' });
    history.push({ batchId: 'BTH-1001', stage: 'pharmacy', updatedBy: 'HealthPharma' });

    history.push({ batchId: 'BTH-2002', stage: 'manufacturer', updatedBy: 'Acme Pharmaceuticals' });
    history.push({ batchId: 'BTH-2002', stage: 'distributor', updatedBy: 'FastDistribute' });

    history.push({ batchId: 'BTH-3003', stage: 'manufacturer', updatedBy: 'Acme Pharmaceuticals' });

    await Promise.all(history.map(h => SupplyChain.create(h)));

    console.log('Inserted supply chain history entries:', history.length);

    console.log('Seeding completed successfully');
  } catch (err) {
    console.error('Seeding error:', err);
    if (err.original && err.original.code === 'ER_ACCESS_DENIED_ERROR') {
      console.error('MySQL access denied. Check MYSQL_USER/MYSQL_PASSWORD in your .env');
    }
  } finally {
    await sequelize.close();
    process.exit(0);
  }
}

seed();

