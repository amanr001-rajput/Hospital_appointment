import React, { useState, useEffect } from 'react';
import api from '../api/axios';
import { Save, User } from 'lucide-react';

const PatientProfile = () => {
  const [formData, setFormData] = useState({
    age: '',
    gender: 'Male',
    height_cm: '',
    weight_kg: '',
    blood_group: 'A+',
    past_diseases: '',
    current_diseases: ''
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/patient/profile');
        if (res.data) {
          setFormData({
            age: res.data.age || '',
            gender: res.data.gender || 'Male',
            height_cm: res.data.height_cm || '',
            weight_kg: res.data.weight_kg || '',
            blood_group: res.data.blood_group || 'A+',
            past_diseases: res.data.past_diseases || '',
            current_diseases: res.data.current_diseases || ''
          });
        }
      } catch (err) {
        if (err.response?.status !== 404) {
          console.error("Error fetching profile", err);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    try {
      await api.put('/patient/profile', formData);
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error(err);
      setMessage('Failed to save profile. Please try again.');
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  if (loading) return <div>Loading Profile...</div>;

  return (
    <div className="flex-col gap-lg" style={{ maxWidth: '800px', margin: '0 auto', width: '100%' }}>
      <div className="flex items-center gap-md" style={{ marginBottom: '24px' }}>
        <div style={{ padding: '12px', background: 'var(--color-primary-light)', color: 'var(--color-primary-dark)', borderRadius: '12px' }}>
          <User size={28} />
        </div>
        <div>
          <h1 className="text-xl font-bold" style={{ fontSize: '2rem' }}>Edit Medical Profile</h1>
          <p className="text-muted">Keep your health metrics updated for better care.</p>
        </div>
      </div>

      {message && (
        <div className={`badge ${message.includes('success') ? 'badge-success' : 'badge-danger'}`} style={{ padding: '12px', marginBottom: '16px', fontSize: '1rem' }}>
          {message}
        </div>
      )}

      <form onSubmit={handleSubmit} className="glass-panel" style={{ padding: '32px' }}>
        <div className="grid grid-cols-2 gap-md" style={{ marginBottom: '24px' }}>
          <div className="input-group">
            <label>Age (years)</label>
            <input type="number" name="age" className="input-main" value={formData.age} onChange={handleChange} placeholder="e.g. 28" />
          </div>
          <div className="input-group">
            <label>Gender</label>
            <select name="gender" className="input-main" value={formData.gender} onChange={handleChange}>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <div className="input-group">
            <label>Height (cm)</label>
            <input type="number" step="0.1" name="height_cm" className="input-main" value={formData.height_cm} onChange={handleChange} placeholder="e.g. 175" />
          </div>
          <div className="input-group">
            <label>Weight (kg)</label>
            <input type="number" step="0.1" name="weight_kg" className="input-main" value={formData.weight_kg} onChange={handleChange} placeholder="e.g. 70.5" />
          </div>
          <div className="input-group">
            <label>Blood Group</label>
            <select name="blood_group" className="input-main" value={formData.blood_group} onChange={handleChange}>
              <option value="A+">A+</option>
              <option value="A-">A-</option>
              <option value="B+">B+</option>
              <option value="B-">B-</option>
              <option value="AB+">AB+</option>
              <option value="AB-">AB-</option>
              <option value="O+">O+</option>
              <option value="O-">O-</option>
            </select>
          </div>
        </div>

        <h3 className="font-bold text-lg" style={{ marginBottom: '16px', borderTop: '1px solid var(--border-color)', paddingTop: '24px' }}>Medical History</h3>
        
        <div className="input-group">
          <label>Past Diseases / Operations</label>
          <textarea name="past_diseases" className="input-main" style={{ minHeight: '100px', resize: 'vertical' }} value={formData.past_diseases} onChange={handleChange} placeholder="Any major past illnesses or surgeries..."></textarea>
        </div>
        
        <div className="input-group">
          <label>Current Diseases / Chronic Conditions</label>
          <textarea name="current_diseases" className="input-main" style={{ minHeight: '100px', resize: 'vertical' }} value={formData.current_diseases} onChange={handleChange} placeholder="Any ongoing conditions like Asthma, Diabetes..."></textarea>
        </div>

        <button type="submit" className="btn btn-primary" style={{ marginTop: '24px', width: '100%', padding: '16px', fontSize: '1.1rem' }}>
          <Save size={20}/> Save Medical Profile
        </button>
      </form>
    </div>
  );
};

export default PatientProfile;
