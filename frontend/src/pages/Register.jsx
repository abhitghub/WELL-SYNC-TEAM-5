import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import supabase from '../lib/supabase';

export default function Register() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'patient' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const { data, error: signupError } = await supabase.auth.signUp({
        email: formData.email,
        password: formData.password,
        options: {
          data: {
            full_name: formData.name,
            role: formData.role
          },
          emailRedirectTo: 'http://localhost:3000/login' 
        }
      });

      if (signupError) throw signupError;
      if (data.user) setSuccess(true);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResend = async () => {
    setResendLoading(true);
    try {
      await supabase.auth.resend({ type: 'signup', email: formData.email });
      alert("Verification email resent!");
    } catch (err) {
      setError(err.message);
    } finally {
      setResendLoading(false);
    }
  };

  return (
    <div style={{ 
      minHeight: '100vh', 
      background: '#0a101f', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      padding: '40px 20px',
      margin: '-24px' 
    }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }} 
        animate={{ opacity: 1, y: 0 }} 
        style={{ 
          maxWidth: 480, 
          width: '100%',
          background: 'rgba(255,255,255,0.03)', 
          border: '1px solid rgba(255,255,255,0.08)', 
          borderRadius: 32, 
          padding: 56,
          backdropFilter: 'blur(20px)'
        }}
      >
        <div style={{ textAlign: 'center', marginBottom: 40 }}>
           <h2 style={{ fontSize: 36, fontWeight: 900, marginBottom: 12, color: '#fff', letterSpacing: '-1px' }}>Join WellSync</h2>
           <p style={{ color: '#94a3b8' }}>Create your secure health identity.</p>
        </div>

        {success ? (
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 48, marginBottom: 24 }}>📧</div>
            <h3 style={{ color: '#10b981', marginBottom: 16 }}>Check your email!</h3>
            <p style={{ color: '#94a3b8', lineHeight: 1.6, marginBottom: 32 }}>We've sent a link to <strong>{formData.email}</strong>.<br/>Please confirm your account to continue.</p>
            <Button onClick={handleResend} disabled={resendLoading} fullWidth style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
              {resendLoading ? 'Sending...' : 'Resend Verification Email'}
            </Button>
            <Button onClick={() => navigate('/login')} fullWidth style={{ marginTop: 16 }}>Back to Login</Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <Input label="Full Name" placeholder="John Doe" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} style={{ background: 'rgba(255,255,255,0.05)', color: '#fff' }} required />
            <Input label="Email Address" type="email" placeholder="name@example.com" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} style={{ background: 'rgba(255,255,255,0.05)', color: '#fff' }} required />
            <Input label="Password" type="password" placeholder="••••••••" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} style={{ background: 'rgba(255,255,255,0.05)', color: '#fff' }} required />
            
            <div style={{ marginBottom: 32 }}>
              <label style={{ display: 'block', marginBottom: 10, fontSize: 13, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>Account Type</label>
              <select 
                value={formData.role} 
                onChange={(e) => setFormData({...formData, role: e.target.value})}
                style={{ width: '100%', padding: '14px', borderRadius: 16, background: '#181C23', border: '1px solid rgba(255,255,255,0.1)', color: '#fff', fontWeight: 600 }}
              >
                <option value="patient">Patient</option>
                <option value="hospital">Hospital / Staff</option>
              </select>
            </div>

            {error && <p style={{ color: '#ef4444', fontSize: 13, marginBottom: 20, fontWeight: 600 }}>⚠️ {error}</p>}

            <Button type="submit" fullWidth disabled={loading} style={{ padding: 20, fontSize: 16, background: '#2563eb' }}>
              {loading ? 'Processing...' : 'Create Account'}
            </Button>
            
            <p style={{ textAlign: 'center', marginTop: 32, fontSize: 14, color: '#94a3b8' }}>
              Already have an account? <Link to="/login" style={{ color: '#2A7FFF', fontWeight: 700, textDecoration: 'none' }}>Login</Link>
            </p>
          </form>
        )}
      </motion.div>
    </div>
  );
}
