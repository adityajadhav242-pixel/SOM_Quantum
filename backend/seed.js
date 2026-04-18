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
      User.create({ name: 'Acme Pharmaceuticals', email: 'manufacturer@manufacturer.com', password: 'password123', role: 'Manufacturer', status: 'Approved' }),
      User.create({ name: 'FastDistribute', email: 'distributor@distributor.com', password: 'password123', role: 'Distributor', status: 'Approved' }),
      User.create({ name: 'HealthPharma', email: 'pharmacy@pharmacy.com', password: 'password123', role: 'Pharmacy', status: 'Approved' }),
      User.create({ name: 'Alice Customer', email: 'alice@customer.com', password: 'password123', role: 'Customer', status: 'Approved' })
    ]);

    console.log('Created users:', users.map(u => ({ email: u.email, role: u.role })));

    // Create medicines
    const medsData = [
      { name: 'Paracetamol 500mg', batchId: 'BTH-1001', manufacturer: 'Acme Pharmaceuticals', expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 2)), qrCode: 'SOM-QR-BTH-1001' },
      { name: 'Amoxicillin 250mg', batchId: 'BTH-2002', manufacturer: 'Acme Pharmaceuticals', expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 1)), qrCode: 'SOM-QR-BTH-2002' },
      { name: 'Ibuprofen 200mg', batchId: 'BTH-3003', manufacturer: 'Acme Pharmaceuticals', expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 3)), qrCode: 'SOM-QR-BTH-3003' },
      { name: 'Cetirizine 10mg', batchId: 'BTH-4004', manufacturer: 'Acme Pharmaceuticals', expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 2)), qrCode: 'SOM-QR-BTH-4004' },
      { name: 'Vitamin C 500mg', batchId: 'BTH-5005', manufacturer: 'Acme Pharmaceuticals', expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 2)), qrCode: 'SOM-QR-BTH-5005' },
      { name: 'Metformin 500mg', batchId: 'BTH-6006', manufacturer: 'Acme Pharmaceuticals', expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 1)), qrCode: 'SOM-QR-BTH-6006' },
      { name: 'Amlodipine 5mg', batchId: 'BTH-7007', manufacturer: 'GlobalMed', expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 3)), qrCode: 'SOM-QR-BTH-7007' },
      { name: 'Atorvastatin 20mg', batchId: 'BTH-8008', manufacturer: 'GlobalMed', expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 2)), qrCode: 'SOM-QR-BTH-8008' },
      { name: 'Omeprazole 20mg', batchId: 'BTH-9009', manufacturer: 'GlobalMed', expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 2)), qrCode: 'SOM-QR-BTH-9009' },
      { name: 'Azithromycin 500mg', batchId: 'BTH-1010', manufacturer: 'LifeCare', expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 1)), qrCode: 'SOM-QR-BTH-1010' },
      { name: 'Lisinopril 10mg', batchId: 'BTH-2020', manufacturer: 'LifeCare', expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 3)), qrCode: 'SOM-QR-BTH-2020' },
      { name: 'Levothyroxine 50mcg', batchId: 'BTH-3030', manufacturer: 'LifeCare', expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 2)), qrCode: 'SOM-QR-BTH-3030' },
      { name: 'Gabapentin 300mg', batchId: 'BTH-4040', manufacturer: 'BioGen', expiry: new Date(new Date().setFullYear(new Date().getFullYear() + 2)), qrCode: 'SOM-QR-BTH-4040' }
    ];

    const meds = await Promise.all(medsData.map(m => Medicine.create(m)));
    console.log('Created medicines:', meds.length);

    // Supply chain history
    const history = [];
    // Full chain
    ['BTH-1001', 'BTH-4004', 'BTH-7007', 'BTH-1010'].forEach(bid => {
      history.push({ batchId: bid, stage: 'manufacturer', updatedBy: medsData.find(m => m.batchId === bid).manufacturer });
      history.push({ batchId: bid, stage: 'distributor', updatedBy: 'FastDistribute' });
      history.push({ batchId: bid, stage: 'pharmacy', updatedBy: 'HealthPharma' });
    });

    // Partial chain (Manufacturer + Distributor)
    ['BTH-2002', 'BTH-5005', 'BTH-8008', 'BTH-2020'].forEach(bid => {
      history.push({ batchId: bid, stage: 'manufacturer', updatedBy: medsData.find(m => m.batchId === bid).manufacturer });
      history.push({ batchId: bid, stage: 'distributor', updatedBy: 'FastDistribute' });
    });

    // New batches (Manufacturer only)
    ['BTH-3003', 'BTH-6006', 'BTH-9009', 'BTH-3030', 'BTH-4040'].forEach(bid => {
      history.push({ batchId: bid, stage: 'manufacturer', updatedBy: medsData.find(m => m.batchId === bid).manufacturer });
    });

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

