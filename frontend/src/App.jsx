import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';
import Layout from './components/Layout';

// Mock imports for pages (to be created)
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import PatientDoctors from './pages/PatientDoctors';
import Appointments from './pages/Appointments';
import QueueLive from './pages/QueueLive';
import ManageUsers from './pages/ManageUsers';
import Profile from './pages/Profile';
import AboutUs from './pages/AboutUs';
import PatientProfile from './pages/PatientProfile';

const PrivateRoute = ({ children, allowedRoles }) => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div className="container" style={{ padding: '40px' }}>Loading...</div>;

  if (!user) return <Navigate to="/login" replace />;

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />; // Or unauthorized page
  }

  return children;
};

const DashboardRedirect = () => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div className="container" style={{ padding: '40px' }}>Loading...</div>;
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to="/dashboard" replace />;
};

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<DashboardRedirect />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="about" element={<AboutUs />} />

          {/* Protected Routes */}
          <Route path="dashboard" element={<PrivateRoute><Dashboard /></PrivateRoute>} />
          <Route path="patient-profile" element={<PrivateRoute allowedRoles={['patient']}><PatientProfile /></PrivateRoute>} />
          <Route path="doctors" element={<PrivateRoute allowedRoles={['patient']}><PatientDoctors /></PrivateRoute>} />
          <Route path="appointments" element={<PrivateRoute><Appointments /></PrivateRoute>} />
          <Route path="queue" element={<PrivateRoute allowedRoles={['patient', 'doctor']}><QueueLive /></PrivateRoute>} />
          <Route path="manage-users" element={<PrivateRoute allowedRoles={['admin']}><ManageUsers /></PrivateRoute>} />
          <Route path="profile" element={<PrivateRoute allowedRoles={['doctor']}><Profile /></PrivateRoute>} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
