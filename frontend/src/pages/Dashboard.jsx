import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Activity, Calendar, Users, Clock, ArrowRight, HeartPulse, Droplets, ThermometerSun, Ruler, Dna, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../api/axios';

const Dashboard = () => {
  const { user } = useContext(AuthContext);
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        if (user.role === 'admin') {
          const res = await api.get('/admin/analytics');
          setStats(res.data);
        } else if (user.role === 'patient') {
          const res = await api.get('/appointments');
          const upcoming = res.data.filter(a => a.status === 'scheduled');
          let profile = null;
          try {
            const profRes = await api.get('/patient/profile');
            profile = profRes.data;
          } catch(err) { /* ignore 404 */ }
          setStats({ appointments: upcoming.length, profile });
        } else if (user.role === 'doctor') {
          const res = await api.get('/appointments');
          const today = res.data.filter(a => a.appointment_date.startsWith(new Date().toISOString().split('T')[0]));
          setStats({ todayAppointments: today.length });
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, [user]);

  if (loading) return <div>Loading dashboard...</div>;

  return (
    <div className="flex-col gap-lg">
      <div className="flex justify-between items-center" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="text-xl font-bold" style={{ fontSize: '2rem' }}>Welcome, {user.name}</h1>
          <p className="text-muted">Here's what's happening today.</p>
        </div>
      </div>

      {user.role === 'admin' && stats && (
        <div className="grid grid-cols-2 gap-lg" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))' }}>
          <StatCard title="Total Patients" value={stats.totalPatients} icon={<Users />} />
          <StatCard title="Total Doctors" value={stats.totalDoctors} icon={<Activity />} />
          <StatCard title="Appointments Today" value={stats.todayAppointments} icon={<Calendar />} />
          <StatCard title="All Appointments" value={stats.totalAppointments} icon={<Clock />} />
        </div>
      )}

      {user.role === 'patient' && stats && (
        <div className="flex-col gap-xl">
          {/* New Personal Health Profile */}
          <div>
            <div className="flex justify-between items-center" style={{ marginBottom: '16px' }}>
              <h2 className="text-lg font-bold">My Medical Profile</h2>
              <Link to="/patient-profile" className="btn btn-outline text-sm" style={{ padding: '6px 12px' }}>Edit Profile</Link>
            </div>
            {stats.profile ? (
              <div className="grid grid-cols-2 gap-md" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', marginBottom: '32px' }}>
                <StatCard title="Age & Sex" value={`${stats.profile.age || '--'} yrs, ${stats.profile.gender || '--'}`} icon={<User />} />
                <StatCard title="Height & Weight" value={`${stats.profile.height_cm || '--'} cm, ${stats.profile.weight_kg || '--'} kg`} icon={<Ruler />} />
                <StatCard title="BMI" value={stats.profile.height_cm && stats.profile.weight_kg ? (stats.profile.weight_kg / Math.pow(stats.profile.height_cm / 100, 2)).toFixed(1) : '--'} icon={<Activity />} />
                <StatCard title="Blood Group" value={stats.profile.blood_group || '--'} icon={<Droplets />} />
                <div className="glass-panel" style={{ padding: '24px', gridColumn: '1 / -1', marginTop: '8px' }}>
                  <h3 className="font-semibold text-lg" style={{ marginBottom: '12px' }}><Dna size={20} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '8px', color: 'var(--color-primary)' }}/> Medical History Snapshot</h3>
                  <div className="grid grid-cols-2 gap-md">
                    <div>
                      <h4 className="text-sm text-muted mb-1">Past Diseases</h4>
                      <p className="font-medium">{stats.profile.past_diseases || 'None recorded'}</p>
                    </div>
                    <div>
                      <h4 className="text-sm text-muted mb-1">Current Diseases</h4>
                      <p className="font-medium">{stats.profile.current_diseases || 'None recorded'}</p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <div className="glass-panel text-center" style={{ padding: '40px', marginBottom: '32px' }}>
                <Dna size={48} color="var(--color-primary)" style={{ opacity: 0.5, marginBottom: '16px', display: 'inline-block' }} />
                <h3 className="font-bold text-lg mb-2">No Profile Found</h3>
                <p className="text-muted mb-4">You haven't set up your medical profile yet. Adding your health details helps doctors provide better care.</p>
                <Link to="/patient-profile" className="btn btn-primary" style={{ padding: '10px 24px', fontSize: '1rem' }}>Create Medical Profile</Link>
              </div>
            )}
          </div>

          {/* New Health Overview Section */}
          <div>
            <h2 className="text-lg font-bold" style={{ marginBottom: '16px' }}>Your Health Overview</h2>
            <div className="grid grid-cols-3 gap-md" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))' }}>
              <StatCard title="Blood Pressure" value="120/80" icon={<HeartPulse />} />
              <StatCard title="Heart Rate" value="72 bpm" icon={<Activity />} />
              <StatCard title="Body Temp" value="98.6°F" icon={<ThermometerSun />} />
            </div>
          </div>

          <div>
            <h2 className="text-lg font-bold" style={{ marginBottom: '16px' }}>Quick Actions</h2>
            <div className="grid gap-lg" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
              <div className="glass-panel hover-lift" style={{ padding: '24px' }}>
                <div className="flex items-center gap-md" style={{ marginBottom: '16px' }}>
                  <div style={{ padding: '12px', background: 'var(--color-primary-light)', color: 'var(--color-primary-dark)', borderRadius: '12px' }}>
                    <Calendar size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Upcoming Appointments</h3>
                    <p className="text-muted text-sm">You have {stats.appointments} scheduled visits</p>
                  </div>
                </div>
                <Link to="/appointments" className="btn btn-primary" style={{ width: '100%' }}>View Details <ArrowRight size={16}/></Link>
              </div>

              <div className="glass-panel hover-lift" style={{ padding: '24px' }}>
                <div className="flex items-center gap-md" style={{ marginBottom: '16px' }}>
                  <div style={{ padding: '12px', background: 'rgba(39, 174, 96, 0.1)', color: 'var(--status-success)', borderRadius: '12px' }}>
                    <Activity size={24} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg">Book a Doctor</h3>
                    <p className="text-muted text-sm">Find specialists and book</p>
                  </div>
                </div>
                <Link to="/doctors" className="btn btn-outline" style={{ width: '100%' }}>Browse Doctors <ArrowRight size={16}/></Link>
              </div>
            </div>
          </div>
        </div>
      )}

      {user.role === 'doctor' && stats && (
        <div className="grid gap-lg" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
          <div className="glass-panel hover-lift" style={{ padding: '24px' }}>
            <div className="flex items-center gap-md" style={{ marginBottom: '16px' }}>
              <div style={{ padding: '12px', background: 'var(--color-primary-light)', color: 'var(--color-primary-dark)', borderRadius: '12px' }}>
                <Users size={24} />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Today's Agenda</h3>
                <p className="text-muted text-sm">You have {stats.todayAppointments} appointments today</p>
              </div>
            </div>
            <Link to="/queue" className="btn btn-primary" style={{ width: '100%' }}>Manage Live Queue <ArrowRight size={16}/></Link>
          </div>
        </div>
      )}
    </div>
  );
};

const StatCard = ({ title, value, icon }) => (
  <div className="glass-panel hover-lift" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
    <div className="flex items-center justify-between">
      <h3 className="text-muted font-medium">{title}</h3>
      <div style={{ color: 'var(--color-primary)' }}>{icon}</div>
    </div>
    <div className="text-xl font-bold" style={{ fontSize: '2.5rem' }}>{value}</div>
  </div>
);

export default Dashboard;
