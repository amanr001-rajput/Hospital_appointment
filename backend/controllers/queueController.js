const pool = require('../config/db');

// @desc    Get queue for a doctor on a specific date (default today)
// @route   GET /api/queues/:doctorId
// @access  Public/Patient/Doctor
const getQueue = async (req, res) => {
  const doctorId = req.params.doctorId;
  const date = req.query.date || new Date().toISOString().split('T')[0];

  try {
    const query = `
      SELECT q.id, q.token_number, q.status, q.date, a.appointment_time, u.name AS patient_name
      FROM queues q
      JOIN appointments a ON q.appointment_id = a.id
      JOIN users u ON a.patient_id = u.id
      WHERE q.doctor_id = ? AND q.date = ?
      ORDER BY q.token_number ASC
    `;
    const [queue] = await pool.query(query, [doctorId, date]);

    res.json(queue);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

// @desc    Update queue status
// @route   PUT /api/queues/:id/status
// @access  Doctor/Admin
const updateQueueStatus = async (req, res) => {
  const { status } = req.body;
  const queueId = req.params.id;

  try {
    const [queues] = await pool.query('SELECT * FROM queues WHERE id = ?', [queueId]);

    if (queues.length === 0) {
      return res.status(404).json({ message: 'Queue explicitly not found' });
    }

    const queue = queues[0];

    // Ownership check for Doctor
    if (req.user.role === 'doctor' && queue.doctor_id !== req.user.id) {
      return res.status(403).json({ message: 'Forbidden: Can only manage your own queue' });
    }

    await pool.query('UPDATE queues SET status = ? WHERE id = ?', [status, queueId]);

    // Emit socket event for real-time tracking
    const io = req.app.get('io');
    if (io) {
      const today = new Date().toISOString().split('T')[0];
      io.emit(`queueUpdate_${queue.doctor_id}_${today}`, {
        queueId,
        token_number: queue.token_number,
        status,
        date: queue.date
      });
    }

    res.json({ message: 'Queue updated successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = { getQueue, updateQueueStatus };
