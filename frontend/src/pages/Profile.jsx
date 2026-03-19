import React, { useEffect, useState, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { User } from 'lucide-react';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState({
    specialization: '',
    experience_years: '',
    consultation_fee: '',
    available_days: '',
    start_time: '',
    end_time: ''
  });
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    const fetchProfile = async () => {
      if (user.role !== 'doctor') return;
      try {
        const res = await api.get(`/doctors/${user.id}`);
        setProfile({
          specialization: res.data.specialization,
           अनुभव_years: res.data.experience_years, // Note, let's keep it simple
          experience_years: res.data.experience_years,
          consultation_fee: res.data.consultation_fee,
          available_days: res.data.available_days,
          start_time: res.data.start_time,
          end_time: res.data.end_time
        });
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage({ text: '', type: '' });
    try {
      await api.put(`/doctors/${user.id}`, profile);
      setMessage({ text: 'Profile updated successfully!', type: 'success' });
    } catch (err) {
      setMessage({ text: 'Failed to update profile', type: 'error' });
    }
  };

  if (loading) return <div>Loading profile...</div>;

  return (
    <div className="flex-col gap-lg" style={{ maxWidth: '600px' }}>
      <h1 className="text-xl font-bold" style={{ fontSize: '2rem', marginBottom: '8px' }}>Doctor Profile Setup</h1>
      <p className="text-muted" style={{ marginBottom: '24px' }}>Configure your specialty, hours, and fees.</p>

      {message.text && (
        <div className={`badge badge-${message.type === 'error' ? 'danger' : 'success'}`} style={{ padding: '12px', marginBottom: '20px', fontSize: '1rem' }}>
          {message.text}
        </div>
      )}

      <div className="glass-panel" style={{ padding: '32px' }}>
         <form onSubmit={handleSubmit} className="flex-col gap-md">
            <div className="input-group">
              <label>Specialization</label>
              <input type="text" className="input-main" required value={profile.specialization} onChange={(e) => setProfile({...profile, specialization: e.target.value})} />
            </div>

            <div className="grid grid-cols-2 gap-md">
              <div className="input-group">
                <label>Experience (Years)</label>
                <input type="number" className="input-main" required value={profile.experience_years} onChange={(e) => setProfile({...profile, experience_years: e.target.value})} />
              </div>
              <div className="input-group">
                <label>Consultation Fee ($)</label>
                <input type="number" className="input-main" required value={profile.consultation_fee} onChange={(e) => setProfile({...profile, consultation_fee: e.target.value})} />
              </div>
            </div>
            
            <div className="input-group">
              <label>Available Days</label>
              <input type="text" className="input-main" required value={profile.available_days} placeholder="Mon,Tue,Wed,Thu,Fri" onChange={(e) => setProfile({...profile, available_days: e.target.value})} />
            </div>

            <div className="grid grid-cols-2 gap-md">
              <div className="input-group">
                <label>Start Time</label>
                <input type="time" className="input-main" required value={profile.start_time} onChange={(e) => setProfile({...profile, start_time: e.target.value})} />
              </div>
              <div className="input-group">
                <label>End Time</label>
                <input type="time" className="input-main" required value={profile.end_time} onChange={(e) => setProfile({...profile, end_time: e.target.value})} />
              </div>
            </div>

            <button type="submit" className="btn btn-primary flex items-center justify-center gap-sm" style={{ marginTop: '16px', padding: '14px' }}>
              <User size={18}/> Save Profile Details
            </button>
          </form>
      </div>
    </div>
  );
};

export default Profile;
