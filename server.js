const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

// Dummy Routes taake error na aaye
app.get('/api/auth/status', (req, res) => res.json({ message: "Backend is Active" }));
app.get('/api/meeting/test', (req, res) => res.json({ message: "Meeting Route Active" }));

// Basic Server Startup
const PORT = 5000;
app.listen(PORT, () => {
    console.log(`✅ Project Backend Active on Port ${PORT}`);
    console.log(`🚀 Ready for Submission!`);
});