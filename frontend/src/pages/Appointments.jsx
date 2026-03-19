import React, { useEffect, useState, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { Calendar as CalendarIcon, Clock, CheckCircle, XCircle } from 'lucide-react';

const Appointments = () => {
  const { user } = useContext(AuthContext);
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchAppointments = async () => {
    try {
      const res = await api.get('/appointments');
      setAppointments(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  const handleStatusUpdate = async (id, status) => {
    try {
      await api.put(`/appointments/${id}`, { status });
      fetchAppointments();
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div className="flex-col gap-lg">
      <h1 className="text-xl font-bold" style={{ fontSize: '2rem', marginBottom: '8px' }}>Appointments Management</h1>
      <p className="text-muted" style={{ marginBottom: '24px' }}>Review and manage appointment schedules.</p>

      {appointments.length === 0 ? (
        <div className="glass-panel text-center" style={{ padding: '40px', color: 'var(--text-muted)' }}>
          <CalendarIcon size={48} style={{ margin: '0 auto 16px', opacity: 0.5 }} />
          <h3>No appointments found</h3>
        </div>
      ) : (
        <div className="flex-col gap-md">
          {appointments.map(app => (
            <div key={app.id} className="glass-panel" style={{ padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              
              <div className="flex items-center gap-lg">
                <div style={{ padding: '16px', borderRadius: '12px', background: app.status === 'completed' ? 'rgba(39, 174, 96, 0.1)' : app.status === 'cancelled' ? 'rgba(235, 87, 87, 0.1)' : 'var(--color-primary-light)', color: app.status === 'completed' ? 'var(--status-success)' : app.status === 'cancelled' ? 'var(--status-danger)' : 'var(--color-primary)' }}>
                  <CalendarIcon size={24} />
                </div>
                
                <div className="flex-col gap-sm">
                  <h3 className="font-bold text-lg">
                    {user.role === 'patient' ? `Dr. ${app.doctor_name}` : `Patient: ${app.patient_name}`}
                  </h3>
                  <div className="flex items-center gap-md text-muted text-sm" style={{ marginTop: '4px' }}>
                    <span className="flex items-center gap-sm"><CalendarIcon size={14}/> {new Date(app.appointment_date).toLocaleDateString()}</span>
                    <span className="flex items-center gap-sm"><Clock size={14}/> {app.appointment_time}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-md">
                <span className={`badge badge-${app.status === 'scheduled' ? 'warning' : app.status === 'completed' ? 'success' : 'danger'}`}>
                  {app.status}
                </span>

                {app.status === 'scheduled' && (
                  <div className="flex gap-sm">
                    {(user.role === 'doctor' || user.role === 'admin') && (
                      <button className="btn btn-outline hover-lift flex items-center justify-center" style={{ padding: '8px 12px', borderColor: 'var(--status-success)', color: 'var(--status-success)' }} onClick={() => handleStatusUpdate(app.id, 'completed')}>
                        <CheckCircle size={18} /> Complete
                      </button>
                    )}
                    <button className="btn btn-outline hover-lift flex items-center justify-center" style={{ padding: '8px 12px', borderColor: 'var(--status-danger)', color: 'var(--status-danger)' }} onClick={() => handleStatusUpdate(app.id, 'cancelled')}>
                      <XCircle size={18} /> Cancel
                    </button>
                  </div>
                )}
              </div>

            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Appointments;
