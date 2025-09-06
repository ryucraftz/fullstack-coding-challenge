// backend/routes/userRoutes.js

const express = require('express');
const router = express.Router();
const {
  getStores,
  rateStore,
  updatePassword,
} = require('../controllers/userController');
const { protect } = require('../middlewares/authMiddleware');

// All routes in this file are protected
router.use(protect);

router.get('/stores', getStores);
router.post('/stores/:id/rate', rateStore);
router.put('/password', updatePassword);

module.exports = router;