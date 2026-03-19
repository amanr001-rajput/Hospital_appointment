const pool = require('../config/db');

// @desc    Book an appointment
// @route   POST /api/appointments
// @access  Patient
const bookAppointment = async (req, res) => {
  const { doctor_id, appointment_date, appointment_time } = req.body;
  const patient_id = req.user.id;

  try {
    // Check if the doctor has an existing appointment at the same date and time
    const [existing] = await pool.query(
      "SELECT id FROM appointments WHERE doctor_id = ? AND appointment_date = ? AND appointment_time = ? AND status != 'cancelled'",
      [doctor_id, appointment_date, appointment_time]
    );

    if (existing.length > 0) {
      return res.status(400).json({ message: 'Time slot already booked' });
    }

    // Insert appointment
    const [result] = await pool.query(
      'INSERT INTO appointments (patient_id, doctor_id, appointment_date, appointment_time) VALUES (?, ?, ?, ?)',
      [patient_id, doctor_id, appointment_date, appointment_time]
    );

    const appointmentId = result.insertId;

    // Optional: After booking, we generate a token for the queue if it's for today?
    const today = new Date().toISOString().split('T')[0];
    if (appointment_date === today) {
      const [queueData] = await pool.query(
        'SELECT COALESCE(MAX(token_number), 0) + 1 AS next_token FROM queues WHERE doctor_id = ? AND date = ?',
        [doctor_id, today]
      );
      const nextToken = queueData[0].next_token;

      await pool.query(
        "INSERT INTO queues (appointment_id, doctor_id, date, token_number, status) VALUES (?, ?, ?, ?, 'waiting')",
        [appointmentId, doctor_id, today, nextToken]
      );
    }

    res.status(201).json({ message: 'Appointment booked successfully', appointmentId });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Get appointments
// @route   GET /api/appointments
// @access  Private (Patient/Doctor/Admin)
const getAppointments = async (req, res) => {
  try {
    let query = '';
    let params = [];

    if (req.user.role === 'patient') {
      query = `
        SELECT a.id, a.appointment_date, a.appointment_time, a.status, u.name AS doctor_name
        FROM appointments a
        JOIN users u ON a.doctor_id = u.id
        WHERE a.patient_id = ?
        ORDER BY a.appointment_date DESC, a.appointment_time DESC
      `;
      params = [req.user.id];
    } else if (req.user.role === 'doctor') {
      query = `
        SELECT a.id, a.appointment_date, a.appointment_time, a.status, u.name AS patient_name
        FROM appointments a
        JOIN users u ON a.patient_id = u.id
        WHERE a.doctor_id = ?
        ORDER BY a.appointment_date DESC, a.appointment_time DESC
      `;
      params = [req.user.id];
    } else {
      // Admin
      query = `
        SELECT a.id, a.appointment_date, a.appointment_time, a.status, p.name AS patient_name, d.name AS doctor_name
        FROM appointments a
        JOIN users p ON a.patient_id = p.id
        JOIN users d ON a.doctor_id = d.id
        ORDER BY a.appointment_date DESC, a.appointment_time DESC
      `;
    }

    const [appointments] = await pool.query(query, params);
    res.json(appointments);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update appointment status
// @route   PUT /api/appointments/:id
// @access  Patient/Doctor/Admin
const updateAppointment = async (req, res) => {
  const { status } = req.body;
  const appointmentId = req.params.id;

  try {
    const [appointments] = await pool.query('SELECT * FROM appointments WHERE id = ?', [appointmentId]);

    if (appointments.length === 0) {
      return res.status(404).json({ message: 'Appointment not found' });
    }

    const appointment = appointments[0];

    // Ownership check for cancellation
    if (req.user.role === 'patient' && appointment.patient_id !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }
    if (req.user.role === 'doctor' && appointment.doctor_id !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden' });
    }

    await pool.query('UPDATE appointments SET status = ? WHERE id = ?', [status, appointmentId]);

    res.json({ message: 'Appointment updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { bookAppointment, getAppointments, updateAppointment };
