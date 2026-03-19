import React, { useContext } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Activity, LogOut, User, Calendar, Users, LayoutDashboard, Clock } from 'lucide-react';

const Layout = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex flex-col min-h-screen">
      {/* Navigation Bar */}
      <header className="glass-panel" style={{ borderRadius: 0, borderBottom: '1px solid var(--border-color)', position: 'sticky', top: 0, zIndex: 50, padding: '16px 0' }}>
        <div className="container flex items-center justify-between">
          <Link to="/" className="flex items-center gap-sm">
            <Activity color="var(--color-primary)" size={28} />
            <span className="font-bold text-lg text-gradient">MedCore System</span>
          </Link>
          
          <nav className="flex items-center gap-md">
            <Link to="/about" className="font-semibold text-muted hover-lift" style={{ marginRight: '16px' }}>About Us</Link>
            {user ? (
              <>
                <div className="flex items-center gap-sm px-4 py-2" style={{ background: 'var(--bg-surface)', borderRadius: 'var(--radius-full)', border: '1px solid var(--border-color)' }}>
                  <User size={16} className="text-muted" />
                  <span className="text-sm font-semibold">{user.name}</span>
                  <span className="badge badge-primary">{user.role}</span>
                </div>
                <button onClick={handleLogout} className="btn btn-outline gap-sm" style={{ padding: '8px 16px', borderRadius: 'var(--radius-full)' }}>
                  <LogOut size={16} />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-outline" style={{ borderRadius: 'var(--radius-full)' }}>Login</Link>
                <Link to="/register" className="btn btn-primary" style={{ borderRadius: 'var(--radius-full)' }}>Register</Link>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Main Content Area */}
      <div className="container flex flex-col md:flex-row gap-lg flex-1" style={{ paddingTop: '32px', paddingBottom: '60px' }}>
        
        {/* Sidebar Navigation */}
        {user && (
          <aside style={{ width: '280px', flexShrink: 0 }}>
            <div className="glass-panel hover-lift" style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              
              {user.role === 'patient' && (
                <>
                  <Link to="/dashboard" className="btn btn-outline" style={{ justifyContent: 'flex-start', border: 'none', background: 'var(--bg-surface)' }}>
                    <LayoutDashboard size={18} /> Dashboard
                  </Link>
                  <Link to="/doctors" className="btn btn-outline"  style={{ justifyContent: 'flex-start', border: 'none' }}>
                    <Users size={18} /> Find Doctors
                  </Link>
                  <Link to="/appointments" className="btn btn-outline"  style={{ justifyContent: 'flex-start', border: 'none' }}>
                    <Calendar size={18} /> My Appointments
                  </Link>
                  <Link to="/patient-profile" className="btn btn-outline"  style={{ justifyContent: 'flex-start', border: 'none' }}>
                    <User size={18} /> Edit Medical Profile
                  </Link>
                </>
              )}

              {user.role === 'doctor' && (
                <>
                  <Link to="/dashboard" className="btn btn-outline" style={{ justifyContent: 'flex-start', border: 'none', background: 'var(--bg-surface)' }}>
                    <Calendar size={18} /> Schedule
                  </Link>
                  <Link to="/queue" className="btn btn-outline"  style={{ justifyContent: 'flex-start', border: 'none' }}>
                    <Clock size={18} /> Live Queue
                  </Link>
                  <Link to="/profile" className="btn btn-outline"  style={{ justifyContent: 'flex-start', border: 'none' }}>
                    <User size={18} /> My Profile
                  </Link>
                </>
              )}

              {user.role === 'admin' && (
                <>
                  <Link to="/dashboard" className="btn btn-outline" style={{ justifyContent: 'flex-start', border: 'none', background: 'var(--bg-surface)' }}>
                    <Activity size={18} /> Analytics Overview
                  </Link>
                  <Link to="/manage-users" className="btn btn-outline"  style={{ justifyContent: 'flex-start', border: 'none' }}>
                    <Users size={18} /> Manage Users
                  </Link>
                </>
              )}
              
            </div>
          </aside>
        )}

        {/* Dynamic Route Content */}
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
