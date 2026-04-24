import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import supabase from '../lib/supabase';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Pill } from '../components/ui/Pill';

const BASE_URL = 'http://127.0.0.1:5008';

export default function HomePage() {
  const navigate = useNavigate();
  const { setUser } = useAuth();
  const [authMode, setAuthMode] = useState('login'); 
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [members, setMembers] = useState([]);

  useEffect(() => {
    axios.get(`${BASE_URL}/api/members`)
      .then(res => setMembers(res.data))
      .catch(err => console.log('Backend connection failed:', err.message));
  }, []);

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      if (authMode === 'login') {
        const { data, error: loginError } = await supabase.auth.signInWithPassword({
          email: authForm.email,
          password: authForm.password,
        });
        if (loginError) throw loginError;
        navigate('/dashboard');
      } else if (authMode === 'signup') {
        const { data, error: signupError } = await supabase.auth.signUp({
          email: authForm.email,
          password: authForm.password,
          options: {
            data: { full_name: authForm.name, role: 'patient' },
            emailRedirectTo: 'http://localhost:3000/login'
          }
        });
        if (signupError) throw signupError;
        setSuccess("Check your email to confirm your account!");
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const roleColors = ['#2A7FFF', '#00C9A7', '#a855f7', '#f59e0b', '#dc2626', '#0ea5e9'];
  const colorFor = (idx) => roleColors[idx % roleColors.length];

  return (
    <div style={{ background: '#0a101f', minHeight: '100vh', color: '#fff', padding: '80px 40px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: 80, maxWidth: 1300, margin: '0 auto 120px auto', alignItems: 'center' }}>
        
        {/* Left Section: Hero Text */}
        <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
          <h1 style={{ fontSize: 96, fontWeight: 900, letterSpacing: -4, margin: '0 0 24px', lineHeight: 0.9 }}>TEAM<br/>WELLSYNC</h1>
          <p style={{ color: '#94a3b8', fontSize: 20, lineHeight: 1.6, maxWidth: 500, marginBottom: 48 }}>
            The official student management directory and health portal. Join the team below or sign in to your secure care portal.
          </p>
          <button 
            onClick={() => document.getElementById('team-section').scrollIntoView({ behavior: 'smooth' })} 
            style={{ padding: '16px 32px', borderRadius: 99, background: '#fff', color: '#000', border: 'none', fontWeight: 700, fontSize: 16, cursor: 'pointer', boxShadow: '0 10px 25px rgba(0,0,0,0.2)' }}
          >
            Scroll to Directory ↓
          </button>
        </motion.div>

        {/* Right Section: Portal Access Card */}
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', borderRadius: 40, padding: 60, backdropFilter: 'blur(40px)', boxShadow: '0 40px 100px rgba(0,0,0,0.5)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 40 }}>
            <h2 style={{ fontSize: 32, fontWeight: 800, margin: 0 }}>Portal Access</h2>
            <div style={{ display: 'flex', gap: 12, background: 'rgba(255,255,255,0.05)', padding: 6, borderRadius: 16 }}>
              <button 
                onClick={() => setAuthMode('login')} 
                style={{ padding: '8px 20px', borderRadius: 12, border: 'none', background: authMode === 'login' ? '#70C1FF' : 'transparent', color: authMode === 'login' ? '#000' : '#fff', fontWeight: 700, cursor: 'pointer', transition: '0.2s' }}
              >
                Login
              </button>
              <button 
                onClick={() => setAuthMode('signup')} 
                style={{ padding: '8px 20px', borderRadius: 12, border: 'none', background: authMode === 'signup' ? '#fff' : 'transparent', color: authMode === 'signup' ? '#000' : '#fff', fontWeight: 700, cursor: 'pointer', transition: '0.2s' }}
              >
                Join
              </button>
            </div>
          </div>

          <form onSubmit={handleAuth}>
            {authMode === 'signup' && (
              <Input 
                label="Full Name" 
                placeholder="John Doe" 
                value={authForm.name} 
                onChange={(e) => setAuthForm({...authForm, name: e.target.value})} 
                style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', color: '#fff' }}
              />
            )}
            <Input 
              label="Email Address" 
              type="email" 
              placeholder="name@example.com" 
              value={authForm.email} 
              onChange={(e) => setAuthForm({...authForm, email: e.target.value})} 
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', color: '#fff' }}
              required 
            />
            <Input 
              label="Password" 
              type="password" 
              placeholder="••••••••" 
              value={authForm.password} 
              onChange={(e) => setAuthForm({...authForm, password: e.target.value})} 
              style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.05)', color: '#fff' }}
              required 
            />
            
            {error && <p style={{ color: '#ef4444', fontSize: 13, marginBottom: 16, fontWeight: 600 }}>⚠️ {error}</p>}
            {success && <p style={{ color: '#10b981', fontSize: 13, marginBottom: 16, fontWeight: 600 }}>✅ {success}</p>}
            
            <Button type="submit" fullWidth disabled={loading} style={{ padding: 20, fontSize: 18, background: '#2563eb', borderRadius: 20, fontWeight: 700 }}>
              {loading ? 'Processing...' : 'Enter Portal'}
            </Button>
          </form>
        </motion.div>
      </div>
      
      {/* Team Directory Section */}
      <div id="team-section" style={{ maxWidth: 1300, margin: '0 auto', paddingTop: 100, borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 60 }}>
          <div><h2 style={{ fontSize: 64, fontWeight: 900, margin: 0 }}>Team Directory</h2><p style={{ color: '#64748b', marginTop: 16, fontSize: 18 }}>Verified student members of the WellSync project.</p></div>
          <button onClick={() => navigate('/members/add')} style={{ padding: '16px 32px', borderRadius: 99, background: 'transparent', color: '#2A7FFF', border: '1px solid rgba(42,127,255,0.3)', fontWeight: 700, fontSize: 16, cursor: 'pointer' }}>+ Register Member</button>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: 40 }}>
          {members.map((m, idx) => (
            <motion.div key={m._id} whileHover={{ y: -12 }} style={{ background: 'rgba(255,255,255,0.01)', border: '1px solid rgba(255,255,255,0.03)', borderRadius: 40, padding: 48, textAlign: 'center' }}>
               <div style={{ width: 120, height: 120, borderRadius: 36, margin: '0 auto 32px', background: colorFor(idx), display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 48, fontWeight: 900, color: '#fff', transform: 'rotate(-4deg)' }}>{m.name[0].toUpperCase()}</div>
              <h3 style={{ margin: '0 0 8px', fontSize: 28, fontWeight: 800 }}>{m.name}</h3><p style={{ color: colorFor(idx), fontSize: 14, fontWeight: 800, textTransform: 'uppercase', letterSpacing: 2, marginBottom: 24 }}>{m.role}</p>
              <div style={{ height: 1, background: 'rgba(255,255,255,0.05)', margin: '24px 0' }} /><p style={{ color: '#4b5563', fontSize: 16, marginBottom: 40 }}>{m.email}</p>
              <button onClick={() => navigate(`/members/${m._id}`)} style={{ width: '100%', padding: '16px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', color: '#fff', borderRadius: 20, fontWeight: 600, cursor: 'pointer' }}>View Profile</button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
