// backend/server.js
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const cors = require('cors');
require('dotenv').config();

const app = express();

// -----------------------------
// Middleware
// -----------------------------
app.use(cors({ origin: 'http://localhost:3000' }));
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// -----------------------------
// Routes
// -----------------------------
const lawyerRoutes = require('./routes/lawyerRoutes');
const clientRoutes = require('./routes/clientRoutes');
const orderRoutes = require('./routes/orderRoutes');
const authRoutes = require('./routes/authRoutes');
app.use('/api/auth', authRoutes);
// Add categoryRoutes if needed
// const categoryRoutes = require('./routes/categoryRoutes');

app.use('/api/lawyers', lawyerRoutes);
app.use('/api/clients', clientRoutes);
app.use('/api/orders', orderRoutes);
// app.use('/api/categories', categoryRoutes);

// -----------------------------
// Test route
// -----------------------------
app.get('/', (req, res) => res.send('Law Firm API is running'));

// -----------------------------
// MongoDB Connection
// -----------------------------
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected successfully'))
  .catch(err => console.error(err));

// -----------------------------
// Start Server
// -----------------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
