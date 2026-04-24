import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { user } = await login(formData.email, formData.password);
      if (user) navigate('/dashboard');
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0a101f', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '20px',
      margin: '-24px' // Negate the layout padding
    }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }} 
        animate={{ opacity: 1, scale: 1 }} 
        style={{ 
          maxWidth: 450, 
          width: '100%',
          background: 'rgba(255,255,255,0.03)', 
          border: '1px solid rgba(255,255,255,0.08)', 
          borderRadius: 32, 
          padding: 56,
          backdropFilter: 'blur(20px)',
          boxShadow: '0 25px 50px -12px rgba(0,0,0,0.5)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
           <div style={{ width: 64, height: 64, background: 'linear-gradient(135deg, #2A7FFF, #00C9A7)', borderRadius: 20, margin: '0 auto 24px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28 }}>🧬</div>
           <h2 style={{ fontSize: 36, fontWeight: 900, marginBottom: 12, color: '#fff', letterSpacing: '-1px' }}>Welcome Back</h2>
           <p style={{ color: '#94a3b8', fontSize: 16 }}>Login to your secure health portal.</p>
        </div>

        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: 24 }}>
            <Input 
              label="Email Address" 
              type="email" 
              placeholder="name@example.com" 
              value={formData.email} 
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
              required 
              style={{ background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }}
            />
          </div>
          <div style={{ marginBottom: 32 }}>
            <Input 
              label="Password" 
              type="password" 
              placeholder="••••••••" 
              value={formData.password} 
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
              required 
              style={{ background: 'rgba(255,255,255,0.05)', color: '#fff', border: '1px solid rgba(255,255,255,0.1)' }}
            />
          </div>

          {error && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.2)', padding: '12px 16px', borderRadius: 12, marginBottom: 24 }}>
              <p style={{ color: '#f87171', fontSize: 13, margin: 0, fontWeight: 600 }}>⚠️ {error}</p>
            </motion.div>
          )}

          <Button type="submit" fullWidth disabled={loading} style={{ padding: 20, fontSize: 16, background: '#2563eb', boxShadow: '0 10px 15px -3px rgba(37,99,235,0.4)' }}>
            {loading ? 'Authenticating...' : 'Enter Portal'}
          </Button>
          
          <div style={{ marginTop: 32, textAlign: 'center' }}>
             <p style={{ fontSize: 14, color: '#94a3b8' }}>
              Don't have an account? <Link to="/register" style={{ color: '#2A7FFF', fontWeight: 700, textDecoration: 'none' }}>Sign Up</Link>
            </p>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
