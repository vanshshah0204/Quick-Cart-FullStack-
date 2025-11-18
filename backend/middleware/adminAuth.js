// middleware/adminAuth.js
// JWT auth middleware for admin-only routes
const jwt = require('jsonwebtoken');

module.exports = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ message: 'No token provided.' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Optional role check ensures only admin tokens work
    if (decoded.role !== 'admin') {
      return res.status(403).json({ message: 'Admins only.' });
    }

    req.adminId = decoded.id;
    next();
  } catch (error) {
    res.status(401).json({ message: 'Invalid or expired token.' });
  }
};