const pool = require('../config/db');

// @desc    Get dashboard analytics
// @route   GET /api/admin/analytics
// @access  Admin
const getAnalytics = async (req, res) => {
  try {
    const [patients] = await pool.query("SELECT COUNT(*) as count FROM users WHERE role = 'patient'");
    const [doctors] = await pool.query("SELECT COUNT(*) as count FROM users WHERE role = 'doctor'");
    const [appointments] = await pool.query("SELECT COUNT(*) as count FROM appointments");
    
    const today = new Date().toISOString().split('T')[0];
    const [todayAppointments] = await pool.query(
      "SELECT COUNT(*) as count FROM appointments WHERE appointment_date = ?", [today]
    );

    res.json({
      totalPatients: patients[0].count,
      totalDoctors: doctors[0].count,
      totalAppointments: appointments[0].count,
      todayAppointments: todayAppointments[0].count
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getAnalytics };
