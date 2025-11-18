// controllers/adminController.js
// Handles admin login and viewing of all orders
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');
const Order = require('../models/Order');

const createToken = (userId) => {
  return jwt.sign({ id: userId, role: 'admin' }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

exports.loginAdmin = async (req, res) => {
  try {
    const { username, password } = req.body;
    const admin = await Admin.findOne({ username });

    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const token = createToken(admin._id);
    res.json({ token, username: admin.username });
  } catch (error) {
    res.status(500).json({ message: 'Admin login failed.', error: error.message });
  }
};

exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('customerId', 'username address')
      .sort({ createdAt: -1 });

    const formatted = orders.map((order) => ({
      orderId: order._id,
      customer: order.customerId?.username,
      address: order.customerId?.address,
      items: order.items,
      totalAmount: order.totalAmount,
      date: order.createdAt,
    }));

    res.json({ orders: formatted });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load orders.', error: error.message });
  }
};