// backend/middlewares/authMiddleware.js

const jwt = require('jsonwebtoken');
const { User, Role } = require('../models');

// Middleware to protect routes for logged-in users
const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      // Get token from header
      token = req.headers.authorization.split(' ')[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Get user from the token's ID, excluding the password
      // Important: Include the Role to check for admin status later
      req.user = await User.findByPk(decoded.id, {
        attributes: { exclude: ['password'] },
        include: Role,
      });

      if (!req.user) {
        return res.status(401).json({ message: 'Not authorized, user not found' });
      }

      next(); // Move to the next middleware or controller
    } catch (error) {
      console.error(error);
      res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    res.status(401).json({ message: 'Not authorized, no token' });
  }
};

// Middleware to authorize only admins
const admin = (req, res, next) => {
  if (req.user && req.user.Role && req.user.Role.name === 'System Administrator') {
    next();
  } else {
    res.status(403).json({ message: 'Not authorized as an admin' }); // 403 Forbidden
  }
};

// Middleware to authorize only store owners
const storeOwner = (req, res, next) => {
  if (req.user && req.user.Role && req.user.Role.name === 'Store Owner') {
    next();
  } else {
    res.status(403).json({ message: 'Not authorized as a store owner' });
  }
};


module.exports = { protect, admin, storeOwner };