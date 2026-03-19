import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Activity } from 'lucide-react';

const Register = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('patient');
  const [error, setError] = useState('');
  const { register } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await register(name, email, password, role);
      navigate('/dashboard');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="flex items-center justify-center h-full" style={{ minHeight: '60vh' }}>
      <div className="glass-panel hover-lift" style={{ padding: '40px', width: '100%', maxWidth: '420px' }}>
        <div className="flex flex-col items-center gap-sm" style={{ marginBottom: '32px' }}>
          <div style={{ background: 'var(--color-primary-light)', padding: '12px', borderRadius: '50%' }}>
            <Activity color="var(--color-primary-dark)" size={32} />
          </div>
          <h2 className="text-xl font-bold">Create an Account</h2>
          <p className="text-muted text-sm">Join MedCore to manage your health</p>
        </div>

        {error && (
          <div className="badge badge-danger" style={{ display: 'block', textAlign: 'center', marginBottom: '20px', padding: '10px' }}>
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="input-group">
            <label>Full Name</label>
            <input 
              type="text" 
              className="input-main" 
              placeholder="John Doe" 
              value={name}
              onChange={(e) => setName(e.target.value)}
              required 
            />
          </div>

          <div className="input-group">
            <label>Email Address</label>
            <input 
              type="email" 
              className="input-main" 
              placeholder="Enter your email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required 
            />
          </div>
          
          <div className="input-group">
            <label>Password</label>
            <input 
              type="password" 
              className="input-main" 
              placeholder="Create a password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required 
            />
          </div>

          <div className="input-group">
            <label>I am a...</label>
            <select 
              className="input-main"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="patient">Patient</option>
              <option value="doctor">Doctor</option>
              {/* Admin is not created through this generic register usually, but leaving it for demo sake if needed, or just exclude it */}
            </select>
          </div>

          <button type="submit" className="btn btn-primary" style={{ marginTop: '10px', padding: '12px' }}>
            Sign Up
          </button>
        </form>

        <div style={{ marginTop: '24px', textAlign: 'center' }}>
          <p className="text-sm text-muted">Already have an account? <Link to="/login" style={{ color: 'var(--color-primary)', fontWeight: '600' }}>Login here</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;
