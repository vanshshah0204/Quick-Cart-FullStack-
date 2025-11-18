// server.js
// Entry point for the QuickCart backend
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// Load environment variables from .env file
dotenv.config();

const customerRoutes = require('./routes/customerRoutes');
const adminRoutes = require('./routes/adminRoutes');
const productRoutes = require('./routes/productRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to MongoDB
connectDB();

// Parse incoming JSON bodies
app.use(express.json());
// Allow frontend (Vite) to access API
app.use(cors());

// Basic health route
app.get('/', (req, res) => {
  res.send('QuickCart API is running ✅');
});

// API routes
app.use('/customer', customerRoutes);
app.use('/admin', adminRoutes);
app.use('/products', productRoutes);

// Global error handler to catch unexpected errors
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ message: 'Something went wrong.' });
});

const server = app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

server.on('error', (err) => {
  if (err.code === 'EADDRINUSE') {
    console.error(
      `Port ${PORT} is already in use. Set a different PORT in .env or stop the other process.`
    );
  } else {
    console.error('Server error:', err);
  }
  process.exit(1);
});