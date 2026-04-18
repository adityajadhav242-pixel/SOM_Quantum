const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const bcrypt = require('bcryptjs');
const cors = require('cors');
const jwt = require('jsonwebtoken');

const JWT_SECRET = 'secret123';

const app = express();
const PORT = 5000;

// 1. Middleware
app.use(cors());
app.use(express.json());

// 2. Setup SQLite Database
const db = new sqlite3.Database('./som.db', (err) => {
    if (err) {
        console.error('❌ Database connection error:', err.message);
    } else {
        console.log('✅ Connected to SQLite database (som.db)');
        
        // 3. Create Users Table
        db.run(`
            CREATE TABLE IF NOT EXISTS users (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT UNIQUE NOT NULL,
                password TEXT NOT NULL,
                role TEXT NOT NULL,
                status TEXT NOT NULL
            )
        `, (err) => {
            if (err) console.error('Error creating table:', err.message);
            else console.log('✅ Users table ready.');
        });
    }
});

// 4. Basic Route
app.get('/', (req, res) => {
    res.send('SOM Backend Running 🚀');
});

// 5. Signup API
app.post('/signup', async (req, res) => {
    console.log(`[${new Date().toLocaleTimeString()}] POST request received at /signup`);
    
    const { name, email, password, role } = req.body;

    // Validation
    if (!name || !email || !password || !role) {
        return res.status(400).json({ message: 'Error: Missing required fields' });
    }

    try {
        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        // Determine status
        const status = role.toLowerCase() === 'customer' ? 'approved' : 'pending';

        const sql = `INSERT INTO users (name, email, password, role, status) VALUES (?, ?, ?, ?, ?)`;
        db.run(sql, [name, email, hashedPassword, role, status], function(err) {
            if (err) {
                if (err.message.includes('UNIQUE constraint failed')) {
                    return res.status(400).json({ message: 'Error: Email already exists' });
                }
                return res.status(500).json({ message: 'Database error' });
            }
            console.log(`✅ User created: ${email}`);
            res.status(201).json({ message: 'User created' });
        });
    } catch (error) {
        console.error('Signup error:', error);
        res.status(500).json({ message: 'Server error during signup' });
    }
});

// 6. Login API
app.post('/login', (req, res) => {
    console.log(`[${new Date().toLocaleTimeString()}] POST request received at /login`);
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: 'Error: Email and password required' });
    }

    const sql = `SELECT * FROM users WHERE email = ?`;
    db.get(sql, [email], async (err, user) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        if (!user) return res.status(401).json({ message: 'Invalid credentials' });

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Generate JWT Token
        const token = jwt.sign(
            { id: user.id, role: user.role },
            JWT_SECRET,
            { expiresIn: '1d' }
        );

        res.json({
            message: 'Login successful',
            token: token
        });
    });
});

// 6. Start Server
app.listen(PORT, () => {
    console.log('-------------------------------------------');
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`🌐 Test here: http://localhost:${PORT}`);
    console.log('-------------------------------------------');
});
