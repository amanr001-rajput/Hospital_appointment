const express = require('express');
const { getQueue, updateQueueStatus } = require('../controllers/queueController');
const { protect, restrictTo } = require('../middlewares/authMiddleware');

const router = express.Router();

router.get('/:doctorId', getQueue);
router.put('/:id/status', protect, restrictTo('admin', 'doctor'), updateQueueStatus);

module.exports = router;
