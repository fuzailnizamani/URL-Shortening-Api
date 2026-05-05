require('dotenv').config();
const express = require('express');
const connectDB = require('./config/db');
const urlRoutes = require('./routes/urlRoutes');

const app = express();

// Connect to the Storage Vault
connectDB();

// Global Middleware
app.use(express.json()); // Essential for parsing POST requests
app.use(express.urlencoded({ extended: false }));

// Redirect & API Routes
// We mount this at root '/' because the URL shortener 
// needs to handle 'localhost:5000/CODE' directly.
app.use('/', urlRoutes);

// Port Configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});