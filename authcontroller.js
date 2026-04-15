const User = require('../models/user'); // Check karein models folder me user.js hai
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

// Register Logic
exports.register = async (req, res) => {
    try {
        const { email, password, role } = req.body;
        
        // Check agar user pehle se hai
        const existingUser = await User.findOne({ email });
        if (existingUser) return res.status(400).json({ message: "User already exists" });

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ 
            email, 
            password: hashedPassword, 
            role: role || 'Entrepreneur' 
        });

        res.status(201).json({ message: "User created!", user: { id: user._id, email: user.email } });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

// Login Logic
exports.login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ email });
        
        if (!user) return res.status(401).json({ message: "Invalid email or password" });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(401).json({ message: "Invalid credentials" });

        const token = jwt.sign(
            { id: user._id, role: user.role }, 
            process.env.JWT_SECRET, 
            { expiresIn: '1h' }
        );

        res.json({ token, role: user.role, userId: user._id });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};