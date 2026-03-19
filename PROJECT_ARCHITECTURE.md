# MedCore System - Complete Project Architecture & Documentation

This document provides a comprehensive breakdown of the entire MedCore Hospital Appointment system. Designed for developers and maintainers, it explains the features, technologies, folder structure, and the exact purpose of every core file in the project so you can understand how everything connects internally.

---

## 🏗 High-Level Architecture
This project is a **Full-Stack Application** built using the **MERN-like stack** (but with MySQL instead of MongoDB).
- **Frontend:** React.js (built with Vite)
- **Backend:** Node.js + Express.js
- **Database:** MySQL
- **Real-Time Communication:** Socket.IO
- **Styling:** Custom Vanilla CSS with a Medical Teal Glassmorphic theme.

### Key Workflows
1. **Authentication Flow:** Users register/login. The backend verifies credentials, hashes passwords using `bcrypt`, and returns a JWT (JSON Web Token). The frontend stores this token in `localStorage` and attaches it to every subsequent API request using an Axios interceptor.
2. **Booking Flow:** Patients browse a list of doctors via the frontend. When they select a time and date, a POST request is sent to the backend, which saves an `appointment` record in MySQL.
3. **Queue / Socket.IO Flow:** Doctors have a "Live Queue" dashboard. When they mark a patient as "completed", the backend updates the database and immediately broadcasts a `queueUpdate` event via Socket.IO. The patient's dashboard listens to this event and updates their screen in real time without refreshing the page.

---

## 📂 Backend Structure (`/backend`)
The backend is responsible for database communication, business logic, authenticating users, and handling the real-time sockets.

### 1. Root Files
- **`server.js`**: The main entry point of the backend. It initializes the Express application, configures CORS, parses JSON bodies, connects to MySQL, sets up the Socket.IO server for real-time queues, and mounts all the API routes.
- **`.env`**: Stores sensitive environment variables like the database password, port (`5001`), and JWT Secret.
- **`init_db.js`**: A setup script that creates the `hms_db` database and builds the foundation tables (`users`, `doctor_profiles`, `appointments`, `queues`).
- **`update_db.js`**: A migration script used to seamlessly add the `patient_profiles` table without dropping existing data.
- **`seed_indian_doctors.js`**: A script that injects a realistic list of Indian doctors (with specific prices, specializations, and available days) directly into the database.

### 2. `/routes` Directory
These files map HTTP endpoints (like GET or POST) to specific controller functions.
- **`authRoutes.js`**: Handles login and registration endpoints.
- **`doctorRoutes.js`**: Endpoints for fetching the list of doctors or specific doctor details.
- **`patientRoutes.js`**: Endpoints for fetching (`GET`) and updating (`PUT`) the logged-in patient's medical profile.
- **`appointmentRoutes.js`**: Endpoints for booking new appointments or fetching a user's appointment history.
- **`queueRoutes.js`**: Endpoints for the real-time queue system (fetching current waiting lists, advancing the queue).
- **`adminRoutes.js`**: Endpoints for administrative tasks, like gathering platform-wide statistics.

### 3. `/controllers` Directory
These files contain the actual business logic executed when a route is hit. They run the SQL queries against the database.
- **`authController.js`**: Handles hashing passwords, verifying logins, and generating JWT tokens.
- **`doctorController.js`**: Runs `SELECT` statements to join `users` and `doctor_profiles` tables to return formatted doctor lists.
- **`patientController.js`**: Manages the `patient_profiles` table. Handles logic to calculate BMI dynamically and safely `INSERT` or `UPDATE` a patient's medical history (Age, diseases, blood group).
- **`appointmentController.js`**: Validates booking conflicts, checks doctor availability, and inserts new `appointments` into the database.
- **`queueController.js`**: Fetches today's appointments for a doctor, manages token numbers, and triggers Socket.IO emits when a patient's status changes.
- **`adminController.js`**: Runs aggregate queries (e.g., `COUNT(*)`) to generate total patient/doctor/appointment statistics for the admin dashboard.

### 4. `/middlewares` Directory
- **`authMiddleware.js`**: Contains two critical functions:
  - `protect`: Verifies the JWT token from the request header. If valid, attaches the user's ID and Role to the request. If invalid, blocks the request.
  - `restrictTo`: A role-based guard (e.g., `restrictTo('admin')`) that blocks users from accessing endpoints they shouldn't.

---

## 💻 Frontend Structure (`/frontend`)
The frontend is a React Single Page Application (SPA). It manages the visuals, the routes, and the local state.

### 1. Root & Configuration
- **`src/App.jsx`**: The React router. It maps URLs (like `/dashboard` or `/queue`) to their respective Page components. It also enforces security using a `<PrivateRoute>` wrapper, preventing unauthenticated users from viewing secure pages.
- **`src/index.css`**: The global stylesheet. Defines the "Medical Teal" color palette, creates the glassmorphism UI classes (`.glass-panel`), typography, and micro-animations.
- **`src/api/axios.js`**: A custom configured Axios instance. It sets the base backend URL (`http://127.0.0.1:5001/api`) and automatically intercepts all outgoing requests to inject the `localStorage` JWT token into the headers.

### 2. Context & Layout
- **`src/context/AuthContext.jsx`**: Global React context. It tracks whether a user is logged in, exposes their `user` object (name, role), and provides `login()` and `logout()` functions globally to any component.
- **`src/components/Layout.jsx`**: The main shell of the app. It renders the persistent Top Navigation bar, the contextual Sidebar (which changes depending on if you are a Patient, Doctor, or Admin), and an `<Outlet />` where the specific page content is displayed.

### 3. `/pages` Directory (The Views)
- **`Dashboard.jsx`**: The landing page after login. 
  - *For Patients:* Shows a comprehensive Medical Profile (Age, BMI, Medical History) and quick action buttons.
  - *For Doctors:* Shows today's agenda and queued patient numbers.
  - *For Admins:* Shows platform-wide statistics.
- **`PatientDoctors.jsx`**: A patient-facing view. Renders the list of seeded Indian doctors in beautiful cards. Allows the user to select a doctor, pick a date/time, and book an appointment.
- **`PatientProfile.jsx`**: A form where patients can manage and update their vital statistics (Height, Weight, Blood Group) and disease history. It submits data back to the patient controller.
- **`Appointments.jsx`**: A tabular view allowing users to see their past and upcoming scheduled appointments.
- **`QueueLive.jsx`**: The heart of the Socket.IO integration.
  - *For Patients:* A live screen showing what token number is currently inside the doctor's office.
  - *For Doctors:* A management interface to click "Next Patient", which updates the database and pings all listening patient screens to update instantly.
- **`AboutUs.jsx`**: A statically designed page showcasing the creator's details (Aman Rajput), contact information, and the platform's overarching mission.
- **`Login.jsx` & `Register.jsx`**: Beautifully styled authentication forms that hit the auth endpoints and save the resulting JWT to local storage.
- **`ManageUsers.jsx`**: An Admin-only view to oversee all registered accounts on the platform.
- **`Profile.jsx`**: A Doctor-only view where doctors can update their specializations, working hours, and consultation fees.

---

## 🚀 Key Features Recap
1. **Role-Based Access Control (RBAC):** Patients, Doctors, and Admins experience completely different dashboards, sidebars, and permissions.
2. **Dynamic Medical Profiles:** Patients have robust health profiles with auto-calculated BMIs mapped to a relational database.
3. **Live Socket Queues:** Token systems update instantly across multiple devices without reloading the browser.
4. **Premium Aesthetics:** Entire UI utilizes modern CSS variables, glassmorphic rendering, and a tailored Medical Teal aesthetic with Lucide-React icons.
