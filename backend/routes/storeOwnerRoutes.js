// backend/routes/storeOwnerRoutes.js

const express = require('express');
const router = express.Router();
const { getDashboard } = require('../controllers/storeOwnerController');
const { protect, storeOwner } = require('../middlewares/authMiddleware');

// All routes in this file require store owner access
router.get('/dashboard', protect, storeOwner, getDashboard);

module.exports = router;