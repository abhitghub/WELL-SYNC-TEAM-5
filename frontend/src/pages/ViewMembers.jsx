import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { motion } from 'framer-motion';

export default function ViewMembers() {
  const navigate = useNavigate();
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    api.get('/members')
      .then((res) => setMembers(res.data))
      .catch(() => setError('Failed to fetch team members. Please check connection.'))
      .finally(() => setLoading(false));
  }, []);

  const avatarUrl = (filename) => filename ? `http://127.0.0.1:5008/uploads/${filename}` : null;
  const getInitials = (name) => name.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase();
  const roleColors = ['#2A7FFF', '#00C9A7', '#a855f7', '#f59e0b', '#dc2626', '#0ea5e9'];
  const colorFor = (idx) => roleColors[idx % roleColors.length];

  return (
    <div style={{ paddingBottom: 40 }}>
      <div className="cardHeaderRow" style={{ marginBottom: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: 32, fontWeight: 900, margin: 0, color: 'var(--text)' }}>Team Directory</h1>
          <p style={{ color: 'var(--muted)', marginTop: 8 }}>Discover and connect with our talented team members.</p>
        </div>
        <div style={{ display: 'flex', gap: 12 }}>
          <button className="btn btn-ghost" onClick={() => navigate('/dashboard')}>Go to Dashboard</button>
          <button className="btn" onClick={() => navigate('/members/add')}>+ Add New Member</button>
        </div>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: 50 }}>🌀 Loading team data...</div>
      ) : error ? (
        <div style={{ textAlign: 'center', color: 'var(--danger)', padding: 50 }}>⚠️ {error}</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: 24 }}>
          {members.map((m, idx) => (
            <motion.div key={m._id} whileHover={{ y: -8 }} className="card" style={{ textAlign: 'center', padding: 40 }}>
              <div style={{
                width: 100, height: 100, borderRadius: 32, margin: '0 auto 20px',
                background: colorFor(idx), display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 36, fontWeight: 900, color: '#fff', transform: 'rotate(-3deg)'
              }}>
                {avatarUrl(m.image) ? <img src={avatarUrl(m.image)} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : getInitials(m.name)}
              </div>
              <h2 style={{ margin: '0 0 6px', fontSize: 20, fontWeight: 800 }}>{m.name}</h2>
              <p style={{ color: colorFor(idx), fontSize: 13, fontWeight: 800 }}>{m.role}</p>
              <button className="btn btn-ghost" onClick={() => navigate(`/members/${m._id}`)} style={{ marginTop: 24, width: '100%' }}>View Profile</button>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
