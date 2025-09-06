// backend/routes/adminRoutes.js

const express = require('express');
const router = express.Router();
const {
  getDashboardStats,
  addUser,
  getAllUsers,
  addStore,
  getAllStores,
} = require('../controllers/adminController');
const { protect, admin } = require('../middlewares/authMiddleware');

// All routes in this file are protected and require admin access
router.use(protect, admin);

router.get('/dashboard', getDashboardStats);
router.post('/users', addUser);
router.get('/users', getAllUsers);
router.post('/stores', addStore);
router.get('/stores', getAllStores);

module.exports = router;