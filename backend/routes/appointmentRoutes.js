const express = require('express');
const { bookAppointment, getAppointments, updateAppointment } = require('../controllers/appointmentController');
const { protect } = require('../middlewares/authMiddleware');

const router = express.Router();

router.post('/', protect, bookAppointment);
router.get('/', protect, getAppointments);
router.put('/:id', protect, updateAppointment);

module.exports = router;
