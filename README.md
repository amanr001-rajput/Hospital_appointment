# Hospital Management System (MedCore)

MedCore is a comprehensive full-stack web application designed for hospitals. It enables patients to book appointments, doctors to manage their schedules, and admins to view system analytics. A star feature is the real-time Queue & Token System powered by Socket.IO, offering live tracking of current appointments.

## Features
- **Role-based Authentication:** Secure JWT-based login for Patients, Doctors, and Admins.
- **Appointment Booking:** Patients can browse doctors, view fees, and book available slots.
- **Real-Time Queue:** Socket.IO integration allows patients to see the live queue status for their doctor.
- **Doctor Dashboard:** Doctors can manage their profile, availability, and update the live queue status of waiting patients.
- **Admin Analytics:** Simple overview of system statistics and user data.
- **Premium UI:** Glassmorphism and modern Vanilla CSS styling for a scalable, polished experience.

## Tech Stack
- Frontend: React.js (Vite), React Router, Context API, Vanilla CSS.
- Backend: Node.js, Express.js, Socket.IO.
- Database: MySQL (using `mysql2` promises).
- Security: bcryptjs (password hashing), jsonwebtoken (auth).

---

## Step-by-Step Setup Guide

### 1. Prerequisites
- [Node.js](https://nodejs.org/) (v16+)
- [MySQL Server](https://dev.mysql.com/downloads/mysql/) running locally
- Git

### 2. Database Initialization
Ensure your local MySQL server is running.
The backend comes with an initialization script to automatically create the database and required tables.
1. Open terminal and navigate to the backend folder:
   \`\`\`bash
   cd backend
   \`\`\`
2. Edit the `.env` file in the `backend` folder and ensure your MySQL credentials match (default user `root`, password `root`, port `3306`).
3. Run the database init script:
   \`\`\`bash
   node init_db.js
   \`\`\`
*(This will create the `hms_db` database and all required tables: `users`, `doctor_profiles`, `appointments`, and `queues`.)*

### 3. Running the Backend Server
From the `backend` directory, install dependencies and start the server:
\`\`\`bash
npm install
npm run dev
# Or just node server.js if nodemon is not installed globally
\`\`\`
The backend API and Socket.IO server will start on `http://localhost:5000`.

### 4. Running the Frontend App
Open a new terminal session, navigate to the frontend folder, install dependencies, and start React:
\`\`\`bash
cd frontend
npm install
npm run dev
\`\`\`
The frontend application will start on `http://localhost:5173`.

### 5. Testing the System
1. Open the frontend in your browser.
2. Register a new user and select "Doctor" as the role to set up your profile, or "Patient" to start booking appointments.
3. For Admin access, you can manually update the role of a registered user to `admin` in your MySQL database, or register a fresh user with the patient role and update their record in the `users` table manually.

---

> **Note**: This is a simulated system focusing on the core architectural requirements (Auth, Booking, Queueing, MVC, React Router).
