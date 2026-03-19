const mysql = require('mysql2/promise');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const doctors = [
  {
    name: 'Dr. Rohan Sharma',
    email: 'rohan.sharma@hospital.com',
    password: 'password123',
    specialization: 'Cardiologist',
    experience_years: 15,
    consultation_fee: 1500.0,
    available_days: 'Mon,Wed,Fri',
    start_time: '09:00:00',
    end_time: '17:00:00'
  },
  {
    name: 'Dr. Priya Patel',
    email: 'priya.patel@hospital.com',
    password: 'password123',
    specialization: 'Dermatologist',
    experience_years: 8,
    consultation_fee: 1200.0,
    available_days: 'Tue,Thu,Sat',
    start_time: '10:00:00',
    end_time: '16:00:00'
  },
  {
    name: 'Dr. Amit Verma',
    email: 'amit.verma@hospital.com',
    password: 'password123',
    specialization: 'Neurologist',
    experience_years: 20,
    consultation_fee: 2000.0,
    available_days: 'Mon,Tue,Thu',
    start_time: '11:00:00',
    end_time: '15:00:00'
  },
  {
    name: 'Dr. Sneha Reddy',
    email: 'sneha.reddy@hospital.com',
    password: 'password123',
    specialization: 'Pediatrician',
    experience_years: 12,
    consultation_fee: 1000.0,
    available_days: 'Wed,Fri,Sat',
    start_time: '09:00:00',
    end_time: '14:00:00'
  },
  {
    name: 'Dr. Vikram Singh',
    email: 'vikram.singh@hospital.com',
    password: 'password123',
    specialization: 'Orthopedic',
    experience_years: 18,
    consultation_fee: 1800.0,
    available_days: 'Mon,Thu,Fri',
    start_time: '12:00:00',
    end_time: '18:00:00'
  }
];

async function seedDoctors() {
  let connection;
  try {
    connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    console.log('Connected to MySQL server. Seeding doctors...');

    for (const doc of doctors) {
      // Check if user already exists
      const [existingUsers] = await connection.execute(
        'SELECT id FROM users WHERE email = ?',
        [doc.email]
      );

      if (existingUsers.length > 0) {
        console.log(`Doctor ${doc.name} (${doc.email}) already exists. Skipping.`);
        continue;
      }

      // Hash password and insert into users
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(doc.password, salt);

      const [userResult] = await connection.execute(
        'INSERT INTO users (name, email, password_hash, role) VALUES (?, ?, ?, ?)',
        [doc.name, doc.email, hashedPassword, 'doctor']
      );

      const userId = userResult.insertId;

      // Insert into doctor_profiles
      await connection.execute(
        `INSERT INTO doctor_profiles 
          (user_id, specialization, experience_years, consultation_fee, available_days, start_time, end_time) 
         VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [userId, doc.specialization, doc.experience_years, doc.consultation_fee, doc.available_days, doc.start_time, doc.end_time]
      );

      console.log(`Successfully added ${doc.name}`);
    }

    console.log('Seeding completed successfully!');
  } catch (error) {
    console.error('Error seeding doctors:', error);
  } finally {
    if (connection) {
      await connection.end();
    }
    process.exit(0);
  }
}

seedDoctors();
