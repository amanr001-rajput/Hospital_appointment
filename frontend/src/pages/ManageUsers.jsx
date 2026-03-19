import React, { useEffect, useState } from 'react';
import api from '../api/axios';
import { Users, User, Clock, ShieldCheck } from 'lucide-react';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Basic mock fetch for an admin.
    // In a real app, an admin route like GET /api/admin/users would be needed.
    // Assuming backend returns doctor list at /api/doctors, 
    // And for patient we could just mock this view.
    const fetchUsers = async () => {
      try {
        const res = await api.get('/doctors');
        setUsers(res.data.map(d => ({ ...d, role: 'doctor' })));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);

  if (loading) return <div>Loading...</div>;

  return (
    <div className="flex-col gap-lg">
      <div className="flex justify-between items-center" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="text-xl font-bold" style={{ fontSize: '2rem', marginBottom: '8px' }}>Manage Users</h1>
          <p className="text-muted">Administrator panel to view registered doctors.</p>
        </div>
      </div>

      <div className="glass-panel" style={{ padding: '0' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ background: 'var(--bg-surface)', borderBottom: '1px solid var(--border-color)' }}>
              <th style={{ padding: '16px 24px', fontWeight: 'bold' }}>Name</th>
              <th style={{ padding: '16px 24px', fontWeight: 'bold' }}>Email</th>
              <th style={{ padding: '16px 24px', fontWeight: 'bold' }}>Role</th>
              <th style={{ padding: '16px 24px', fontWeight: 'bold' }}>Specialization</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, i) => (
              <tr key={i} style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '16px 24px', fontWeight: '500' }}><span className="flex items-center gap-sm"><User size={16}/> {u.name}</span></td>
                <td style={{ padding: '16px 24px', color: 'var(--text-muted)' }}>{u.email}</td>
                <td style={{ padding: '16px 24px' }}><span className="badge badge-primary">{u.role}</span></td>
                <td style={{ padding: '16px 24px', color: 'var(--text-muted)' }}>{u.specialization || 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ManageUsers;
