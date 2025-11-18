// routes/adminRoutes.js
const express = require('express');
const { loginAdmin, getAllOrders } = require('../controllers/adminController');
const adminAuth = require('../middleware/adminAuth');

const router = express.Router();

router.post('/login', loginAdmin);
router.get('/orders', adminAuth, getAllOrders);

module.exports = router;