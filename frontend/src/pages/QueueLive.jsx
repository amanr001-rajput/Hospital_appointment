import React, { useEffect, useState, useContext } from 'react';
import api from '../api/axios';
import { AuthContext } from '../context/AuthContext';
import { io } from 'socket.io-client';
import { Users, Clock, CheckCircle, Navigation } from 'lucide-react';

const QueueLive = () => {
  const { user } = useContext(AuthContext);
  const [queues, setQueues] = useState([]);
  const [loading, setLoading] = useState(true);

  // For patient, we'll just fetch a doctor's queue if they select one.
  // But for simplicity, we show the doctor's own queue.
  const doctorId = user.role === 'doctor' ? user.id : 1; // Default to Dr. ID 1 for patient demo

  const fetchQueue = async () => {
    try {
      const res = await api.get(`/queues/${doctorId}`);
      setQueues(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQueue();

    const socket = io('http://127.0.0.1:5001');
    const today = new Date().toISOString().split('T')[0];

    socket.on(`queueUpdate_${doctorId}_${today}`, (data) => {
      setQueues(prev => prev.map(q => 
        q.id === data.queueId ? { ...q, status: data.status } : q
      ));
    });

    return () => socket.disconnect();
  }, [doctorId]);

  const updateStatus = async (id, status) => {
    try {
      await api.put(`/queues/${id}/status`, { status });
    } catch (err) {
      console.error(err);
    }
  };

  if (loading) return <div>Loading live queue...</div>;

  const currentToken = queues.find(q => q.status === 'in_progress');
  const waitingTokens = queues.filter(q => q.status === 'waiting');

  return (
    <div className="flex-col gap-lg">
      <div className="flex items-center justify-between" style={{ marginBottom: '24px' }}>
        <div>
          <h1 className="text-xl font-bold" style={{ fontSize: '2rem', marginBottom: '8px' }}>Live Token Queue</h1>
          <p className="text-muted">Real-time tracking of current appointments.</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-lg" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))' }}>
        
        {/* Current Token Card */}
        <div className="glass-panel" style={{ padding: '32px', textAlign: 'center', borderColor: 'var(--color-primary)' }}>
          <h3 className="text-muted text-lg font-medium" style={{ marginBottom: '16px' }}>Currently Consulting</h3>
          {currentToken ? (
            <div className="flex-col items-center gap-md">
              <div style={{ fontSize: '4rem', fontWeight: '800', lineHeight: 1, color: 'var(--color-primary)' }}>
                #{currentToken.token_number}
              </div>
              <div className="badge badge-primary">{currentToken.patient_name}</div>
              
              {user.role === 'doctor' && (
                <button className="btn btn-outline" style={{ marginTop: '20px', borderColor: 'var(--status-success)', color: 'var(--status-success)' }} onClick={() => updateStatus(currentToken.id, 'completed')}>
                  <CheckCircle size={18} /> Mark Completed
                </button>
              )}
            </div>
          ) : (
            <div className="text-muted text-lg">No patient in consultation</div>
          )}
        </div>

        {/* Stats Card */}
        <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div className="flex items-center justify-between">
            <h3 className="text-muted text-lg font-medium">Waiting Queue</h3>
            <div style={{ color: 'var(--status-warning)' }}><Clock size={24} /></div>
          </div>
          <div style={{ fontSize: '3.5rem', fontWeight: '800', lineHeight: 1 }}>
            {waitingTokens.length} 
            <span className="text-lg font-medium text-muted" style={{ marginLeft: '8px' }}>patients</span>
          </div>
          
          {user.role === 'doctor' && waitingTokens.length > 0 && !currentToken && (
            <button className="btn btn-primary flex items-center gap-sm justify-center" onClick={() => updateStatus(waitingTokens[0].id, 'in_progress')}>
              <Navigation size={18} /> Call Next Patient (#{waitingTokens[0].token_number})
            </button>
          )}
        </div>

      </div>

      <div className="glass-panel" style={{ padding: '24px', marginTop: '24px' }}>
        <h3 className="font-bold text-lg" style={{ marginBottom: '20px' }}>Today's Token List</h3>
        <div className="flex-col gap-sm">
          {queues.length === 0 ? (
            <p className="text-muted">No appointments generated for the queue today.</p>
          ) : queues.map(q => (
             <div key={q.id} className="flex items-center justify-between" style={{ padding: '16px', borderBottom: '1px solid var(--border-color)' }}>
               <div className="flex items-center gap-md">
                 <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--bg-surface)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                   {q.token_number}
                 </div>
                 <div>
                   <p className="font-semibold">{q.patient_name}</p>
                   <p className="text-muted text-sm">{q.appointment_time}</p>
                 </div>
               </div>
               <div>
                  <span className={`badge badge-${q.status === 'completed' ? 'success' : q.status === 'in_progress' ? 'primary' : q.status === 'waiting' ? 'warning' : 'danger'}`}>
                    {q.status}
                  </span>
               </div>
             </div> 
          ))}
        </div>
      </div>
    </div>
  );
};

export default QueueLive;
