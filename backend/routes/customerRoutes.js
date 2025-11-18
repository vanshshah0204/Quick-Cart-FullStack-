// routes/customerRoutes.js
const express = require('express');
const {
  registerCustomer,
  loginCustomer,
  placeOrder,
  getCustomerOrders,
} = require('../controllers/customerController');
const customerAuth = require('../middleware/customerAuth');

const router = express.Router();

// Public routes
router.post('/register', registerCustomer);
router.post('/login', loginCustomer);

// Protected routes
router.post('/order', customerAuth, placeOrder);
router.get('/orders', customerAuth, getCustomerOrders);

module.exports = router;