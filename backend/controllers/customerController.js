// controllers/customerController.js
// Contains simple controller functions for customer features
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const Customer = require('../models/Customer');
const Order = require('../models/Order');

// Helper to create JWT token
const createToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

exports.registerCustomer = async (req, res) => {
  try {
    const { username, password, address } = req.body;

    if (!username || !password || !address) {
      return res.status(400).json({ message: 'Please provide all fields.' });
    }

    const existing = await Customer.findOne({ username });
    if (existing) {
      return res.status(400).json({ message: 'Username already taken.' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const customer = await Customer.create({
      username,
      password: hashedPassword,
      address,
      orders: [],
    });

    res.status(201).json({ message: 'Customer registered successfully.', id: customer._id });
  } catch (error) {
    res.status(500).json({ message: 'Registration failed.', error: error.message });
  }
};

exports.loginCustomer = async (req, res) => {
  try {
    const { username, password } = req.body;
    const customer = await Customer.findOne({ username });

    if (!customer) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const isMatch = await bcrypt.compare(password, customer.password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials.' });
    }

    const token = createToken(customer._id);
    res.json({ token, username: customer.username });
  } catch (error) {
    res.status(500).json({ message: 'Login failed.', error: error.message });
  }
};

exports.placeOrder = async (req, res) => {
  try {
    const { items } = req.body;
    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ message: 'Provide items to place an order.' });
    }

    // Calculate total amount
    const totalAmount = items.reduce((sum, item) => {
      const price = Number(item.price) || 0;
      const quantity = Number(item.quantity) || 0;
      return sum + price * quantity;
    }, 0);

    const order = await Order.create({
      customerId: req.customerId,
      items,
      totalAmount,
    });

    // Link order to customer
    await Customer.findByIdAndUpdate(req.customerId, { $push: { orders: order._id } });

    res.status(201).json({ message: 'Order placed.', orderId: order._id });
  } catch (error) {
    res.status(500).json({ message: 'Failed to place order.', error: error.message });
  }
};

exports.getCustomerOrders = async (req, res) => {
  try {
    const orders = await Order.find({ customerId: req.customerId }).sort({ createdAt: -1 });
    res.json({ orders });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load orders.', error: error.message });
  }
};