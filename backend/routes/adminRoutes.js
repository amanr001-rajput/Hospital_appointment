const express = require('express');
const { getAnalytics } = require('../controllers/adminController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/analytics', protect, restrictTo('admin'), getAnalytics);

module.exports = router;
