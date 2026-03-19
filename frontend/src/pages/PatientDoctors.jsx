import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { User, Activity, Clock, Banknote, Calendar } from 'lucide-react';

const PatientDoctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDoctor, setSelectedDoctor] = useState(null);
  const [appointmentDate, setAppointmentDate] = useState('');
  const [appointmentTime, setAppointmentTime] = useState('');
  const [bookingMessage, setBookingMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const res = await api.get('/doctors');
        setDoctors(res.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDoctors();
  }, []);

  const handleBook = async (e) => {
    e.preventDefault();
    setBookingMessage({ text: '', type: '' });
    try {
      await api.post('/appointments', {
        doctor_id: selectedDoctor.id,
        appointment_date: appointmentDate,
        appointment_time: appointmentTime
      });
      setBookingMessage({ text: 'Appointment booked successfully!', type: 'success' });
      setSelectedDoctor(null);
      setAppointmentDate('');
      setAppointmentTime('');
    } catch (err) {
      setBookingMessage({ text: err.response?.data?.message || 'Failed to book slot', type: 'error' });
    }
  };

  if (loading) return <div>Loading doctors...</div>;

  return (
    <div className="flex-col gap-lg">
      <h1 className="text-xl font-bold mb-4" style={{ fontSize: '2rem' }}>Find a Doctor</h1>
      
      {bookingMessage.text && (
        <div className={`badge badge-${bookingMessage.type === 'error' ? 'danger' : 'success'}`} style={{ padding: '12px', marginBottom: '20px', fontSize: '1rem' }}>
          {bookingMessage.text}
        </div>
      )}

      {selectedDoctor ? (
        <div className="glass-panel" style={{ padding: '32px', maxWidth: '600px' }}>
          <button className="btn btn-outline" style={{ marginBottom: '20px' }} onClick={() => setSelectedDoctor(null)}>← Back to List</button>
          
          <h2 className="text-lg font-bold" style={{ marginBottom: '16px' }}>Book Appointment with Dr. {selectedDoctor.name}</h2>
          <p className="text-muted" style={{ marginBottom: '24px' }}>
            <Activity size={16} style={{ display: 'inline', marginRight: '6px' }}/> <b>{selectedDoctor.specialization}</b> &nbsp;|&nbsp;
            <Banknote size={16} style={{ display: 'inline', margin: '0 6px' }}/> ₹{selectedDoctor.consultation_fee}
          </p>

          <form onSubmit={handleBook} className="flex-col gap-md">
            <div className="input-group">
              <label>Date</label>
              <input type="date" className="input-main" required value={appointmentDate} onChange={(e) => setAppointmentDate(e.target.value)} min={new Date().toISOString().split('T')[0]} />
            </div>
            
            <div className="input-group">
              <label>Time</label>
              <input type="time" className="input-main" required value={appointmentTime} onChange={(e) => setAppointmentTime(e.target.value)} min={selectedDoctor.start_time} max={selectedDoctor.end_time} />
              <small className="text-muted" style={{ marginTop: '4px' }}>Available from {selectedDoctor.start_time} to {selectedDoctor.end_time}</small>
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '16px', padding: '14px' }}>Confirm Booking</button>
          </form>
        </div>
      ) : (
        <div className="grid gap-lg" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))' }}>
          {doctors.map(doc => (
            <div key={doc.id} className="glass-panel hover-lift" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div className="flex items-center gap-md">
                <div style={{ padding: '16px', background: 'var(--bg-surface)', borderRadius: '50%', color: 'var(--color-primary)' }}>
                  <User size={32} />
                </div>
                <div>
                  <h3 className="font-bold text-lg">Dr. {doc.name}</h3>
                  <span className="badge badge-primary">{doc.specialization}</span>
                </div>
              </div>
              
              <div className="flex-col gap-sm" style={{ marginTop: '8px' }}>
                <div className="flex items-center gap-sm text-muted text-sm"><Clock size={16}/> {doc.experience_years} years experience</div>
                <div className="flex items-center gap-sm text-muted text-sm"><Calendar size={16}/> {doc.available_days}</div>
                <div className="flex items-center gap-sm font-semibold text-lg" style={{ marginTop: '8px', color: 'var(--status-success)' }}><Banknote size={18}/> ₹{doc.consultation_fee} Consultation Fee</div>
              </div>

              <button className="btn btn-primary" style={{ marginTop: 'auto' }} onClick={() => setSelectedDoctor(doc)}>Book Appointment</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PatientDoctors;
