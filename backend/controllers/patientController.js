const mysql = require('mysql2/promise');
require('dotenv').config();

const dbConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
};

exports.getProfile = async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute('SELECT * FROM patient_profiles WHERE user_id = ?', [req.user.id]);
    await connection.end();

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error fetching profile' });
  }
};

exports.updateProfile = async (req, res) => {
  const { age, gender, height_cm, weight_kg, blood_group, past_diseases, current_diseases } = req.body;
  
  try {
    const connection = await mysql.createConnection(dbConfig);
    
    // Check if profile exists
    const [existing] = await connection.execute('SELECT id FROM patient_profiles WHERE user_id = ?', [req.user.id]);
    
    if (existing.length > 0) {
      // Update
      await connection.execute(`
        UPDATE patient_profiles 
        SET age = ?, gender = ?, height_cm = ?, weight_kg = ?, blood_group = ?, past_diseases = ?, current_diseases = ?
        WHERE user_id = ?
      `, [age, gender, height_cm, weight_kg, blood_group, past_diseases, current_diseases, req.user.id]);
    } else {
      // Insert
      await connection.execute(`
        INSERT INTO patient_profiles (user_id, age, gender, height_cm, weight_kg, blood_group, past_diseases, current_diseases)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `, [req.user.id, age, gender, height_cm, weight_kg, blood_group, past_diseases, current_diseases]);
    }

    await connection.end();
    res.json({ message: 'Profile saved successfully' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error saving profile' });
  }
};
