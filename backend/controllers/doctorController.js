const pool = require('../config/db');

// @desc    Get all doctors profiles
// @route   GET /api/doctors
// @access  Public or Patient/Admin
const getDoctors = async (req, res) => {
  try {
    const query = `
      SELECT u.id, u.name, u.email, dp.specialization, dp.experience_years, 
             dp.consultation_fee, dp.available_days, dp.start_time, dp.end_time
      FROM users u
      JOIN doctor_profiles dp ON u.id = dp.user_id
      WHERE u.role = 'doctor'
    `;
    const [doctors] = await pool.query(query);
    res.json(doctors);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get single doctor profile
// @route   GET /api/doctors/:id
// @access  Public or Patient/Admin
const getDoctorById = async (req, res) => {
  try {
    const query = `
      SELECT u.id, u.name, u.email, dp.specialization, dp.experience_years, 
             dp.consultation_fee, dp.available_days, dp.start_time, dp.end_time
      FROM users u
      JOIN doctor_profiles dp ON u.id = dp.user_id
      WHERE u.id = ? AND u.role = 'doctor'
    `;
    const [doctors] = await pool.query(query, [req.params.id]);

    if (doctors.length === 0) {
      return res.status(404).json({ message: 'Doctor not found' });
    }

    res.json(doctors[0]);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update doctor profile
// @route   PUT /api/doctors/:id
// @access  Doctor/Admin
const updateDoctorProfile = async (req, res) => {
  const { specialization, experience_years, consultation_fee, available_days, start_time, end_time } = req.body;
  const doctorId = req.params.id;

  // Verify the user is updating their own profile OR is an admin
  if (req.user.role !== 'admin' && req.user.id !== parseInt(doctorId)) {
    return res.status(403).json({ message: 'Forbidden: Cannot update another doctor profile' });
  }

  try {
    // Check if profile exists
    const [profiles] = await pool.query('SELECT id FROM doctor_profiles WHERE user_id = ?', [doctorId]);

    if (profiles.length === 0) {
      return res.status(404).json({ message: 'Doctor profile not found' });
    }

    await pool.query(
      `UPDATE doctor_profiles 
       SET specialization = ?, experience_years = ?, consultation_fee = ?, 
           available_days = ?, start_time = ?, end_time = ?
       WHERE user_id = ?`,
      [specialization, experience_years, consultation_fee, available_days, start_time, end_time, doctorId]
    );

    res.json({ message: 'Doctor profile updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getDoctors, getDoctorById, updateDoctorProfile };
