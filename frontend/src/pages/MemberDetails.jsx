import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';

const BASE_URL = 'http://127.0.0.1:5008';

export default function MemberDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [member, setMember] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`${BASE_URL}/api/members/${id}`)
      .then((res) => setMember(res.data))
      .catch(() => setError('Member not found or backend unavailable.'))
      .finally(() => setLoading(false));
  }, [id]);

  const avatarUrl = (filename) => filename ? `${BASE_URL}/uploads/${filename}` : null;
  const getInitials = (name) => name.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase();

  const InfoCard = ({ icon, label, value }) => (
    value ? (
      <div style={{ padding: 20, background: 'var(--bg)', borderRadius: 16, border: '1px solid var(--border)' }}>
        <div style={{ fontSize: 24, marginBottom: 12 }}>{icon}</div>
        <p style={{ margin: 0, fontSize: 11, color: 'var(--muted)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: 1.5 }}>{label}</p>
        <p style={{ margin: '6px 0 0', fontSize: 16, fontWeight: 700, color: 'var(--text)' }}>{value}</p>
      </div>
    ) : null
  );

  if (loading) return (
    <div style={{ textAlign: 'center', padding: 100 }}>
      <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ repeat: Infinity, duration: 1.5 }} style={{ fontSize: 40 }}>👥</motion.div>
      <p style={{ color: 'var(--muted)', marginTop: 20, fontWeight: 600 }}>Loading profile details...</p>
    </div>
  );

  if (error) return (
    <div style={{ textAlign: 'center', padding: 80, background: 'rgba(220,38,38,0.05)', borderRadius: 24 }}>
      <div style={{ fontSize: 64, marginBottom: 20 }}>👤</div>
      <h2 style={{ color: 'var(--danger)', fontWeight: 800 }}>Profile Unavailable</h2>
      <p style={{ color: 'var(--muted)', marginTop: 10 }}>{error}</p>
      <button className="btn" onClick={() => navigate('/members')} style={{ marginTop: 24 }}>Return to Directory</button>
    </div>
  );

  return (
    <div style={{ maxWidth: 900, margin: '0 auto', paddingBottom: 60 }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 32 }}>
          <button
            onClick={() => navigate('/members')}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 800, cursor: 'pointer', padding: 0, fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}
          >
            ← BACK TO TEAM LIST
          </button>
          <button
            onClick={() => navigate('/dashboard')}
            style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 800, cursor: 'pointer', padding: 0, fontSize: 13, display: 'flex', alignItems: 'center', gap: 8 }}
          >
            GO TO DASHBOARD →
          </button>
        </div>

        <div style={{ display: 'flex', gap: 32, flexWrap: 'wrap' }}>
          {/* Main Profile Header Card */}
          <div className="card" style={{ flex: 1, minWidth: 300, padding: 0, borderRadius: 28, overflow: 'hidden' }}>
            <div style={{ height: 120, background: 'linear-gradient(135deg, var(--primary), #00C9A7)' }} />
            <div style={{ padding: '0 40px 40px', marginTop: -60, textAlign: 'center' }}>
              <div style={{
                width: 140, height: 140, borderRadius: 48, margin: '0 auto 20px',
                border: '6px solid #fff', overflow: 'hidden', position: 'relative',
                background: '#f8fafc', display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 48, fontWeight: 900, color: 'var(--primary)',
                boxShadow: '0 12px 30px rgba(0,0,0,0.1)'
              }}>
                {avatarUrl(member.image)
                  ? <img src={avatarUrl(member.image)} alt={member.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                  : getInitials(member.name)}
              </div>
              <h1 style={{ margin: '0 0 8px', fontSize: 28, fontWeight: 900 }}>{member.name}</h1>
              <div style={{ display: 'inline-block', padding: '6px 18px', borderRadius: 12, background: 'rgba(42,127,255,0.1)', color: 'var(--primary)', fontSize: 14, fontWeight: 800, marginBottom: 24 }}>
                {member.role}
              </div>
              
              {member.bio && (
                <div style={{ textAlign: 'left', padding: 24, background: 'var(--bg)', borderRadius: 20, border: '1px solid var(--border)' }}>
                  <p style={{ margin: '0 0 10px', fontSize: 11, fontWeight: 800, color: 'var(--muted)', letterSpacing: 1 }}>ABOUT THEM</p>
                  <p style={{ margin: 0, color: 'var(--text)', lineHeight: 1.7, fontSize: 15 }}>{member.bio}</p>
                </div>
              )}
            </div>
          </div>

          {/* Details & Contact Side */}
          <div style={{ flex: 1.2, minWidth: 320 }}>
            <div className="card" style={{ padding: 40, borderRadius: 28 }}>
              <h2 style={{ margin: '0 0 24px', fontSize: 20, fontWeight: 800 }}>Profile Information</h2>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
                <InfoCard icon="📧" label="Email Address" value={member.email} />
                <InfoCard icon="📱" label="Phone Number" value={member.phone || 'Not Provided'} />
                <InfoCard icon="💼" label="Department" value={member.role} />
                <InfoCard icon="🗓️" label="Joined Date" value={new Date(member.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })} />
              </div>

              <div style={{ marginTop: 32, height: 1, background: 'var(--border)' }} />
              
              <div style={{ marginTop: 32, display: 'flex', gap: 12 }}>
                <button className="btn" onClick={() => navigate('/members')} style={{ flex: 1, padding: 14, borderRadius: 14 }}>
                  Back to List
                </button>
                <button className="btn btn-ghost" onClick={() => window.print()} style={{ padding: '0 20px', borderRadius: 14 }}>
                  🖨️ Print Profile
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
