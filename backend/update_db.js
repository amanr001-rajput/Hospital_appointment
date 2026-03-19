const mysql = require('mysql2/promise');
require('dotenv').config();

async function updateDB() {
  let connection;
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    console.log('Connected to MySQL server. Applying updates...');

    // Create Patient Profiles Table
    await connection.query(`
      CREATE TABLE IF NOT EXISTS patient_profiles (
        id INT AUTO_INCREMENT PRIMARY KEY,
        user_id INT NOT NULL,
        age INT,
        gender VARCHAR(10),
        height_cm DECIMAL(5, 2),
        weight_kg DECIMAL(5, 2),
        blood_group VARCHAR(5),
        past_diseases TEXT,
        current_diseases TEXT,
        FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
      )
    `);

    console.log('patient_profiles table created successfully.');
  } catch (error) {
    console.error('Error updating database:', error);
  } finally {
    if (connection) {
      await connection.end();
    }
    process.exit(0);
  }
}

updateDB();
