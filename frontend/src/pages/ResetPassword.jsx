import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

const BASE_URL = 'http://127.0.0.1:5008';

export default function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (password !== confirmPassword) return setError("Passwords do not match");
    
    setLoading(true);
    setError('');

    try {
      const res = await fetch(`${BASE_URL}/api/auth/reset-password/${token}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Reset failed');

      setSuccess(true);
      setTimeout(() => navigate('/'), 3000);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 450, margin: '100px auto', padding: 20 }}>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="card" style={{ padding: 40, borderRadius: 24 }}>
        <h2 style={{ fontSize: 28, fontWeight: 900, marginBottom: 8, textAlign: 'center' }}>Set New Password</h2>
        <p style={{ color: 'var(--muted)', textAlign: 'center', marginBottom: 32, fontSize: 14 }}>Enter your new secure password below.</p>

        {success ? (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>✅</div>
            <h3 style={{ color: 'var(--success)', marginBottom: 12 }}>Password Reset Successful!</h3>
            <p style={{ color: 'var(--muted)' }}>Redirecting you to login...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <Input label="New Password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
            <Input label="Confirm New Password" type="password" placeholder="••••••••" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required />

            {error && <p style={{ color: 'var(--danger)', fontSize: 13, marginBottom: 16, fontWeight: 600 }}>⚠️ {error}</p>}

            <Button type="submit" fullWidth disabled={loading} style={{ padding: 16 }}>
              {loading ? 'Updating...' : 'Update Password'}
            </Button>
          </form>
        )}
      </motion.div>
    </div>
  );
}
