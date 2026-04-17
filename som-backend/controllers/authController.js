const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
};

exports.signup = async (req, res) => {
    const { name, email, password, role } = req.body;

    if (!name || !email || !password) {
        return res.status(400).json({ message: 'Please provide name, email, and password' });
    }

    User.findByEmail(email, async (err, existingUser) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        if (existingUser) return res.status(400).json({ message: 'User already exists' });

        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const assignedRole = role || 'Customer';
        const status = assignedRole === 'Customer' ? 'Approved' : 'Pending';

        const newUser = {
            name,
            email,
            password: hashedPassword,
            role: assignedRole,
            status
        };

        User.create(newUser, (err, userId) => {
            if (err) return res.status(500).json({ message: 'Failed to create user' });
            
            res.status(201).json({
                message: 'User created successfully',
                user: { id: userId, name, email, role: assignedRole, status },
                token: generateToken(userId)
            });
        });
    });
};

exports.login = (req, res) => {
    const { email, password } = req.body;

    User.findByEmail(email, async (err, user) => {
        if (err) return res.status(500).json({ message: 'Database error' });
        if (!user) return res.status(401).json({ message: 'Invalid email or password' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ message: 'Invalid email or password' });

        res.json({
            message: 'Login successful',
            user: {
                id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
                status: user.status
            },
            token: generateToken(user.id)
        });
    });
};
