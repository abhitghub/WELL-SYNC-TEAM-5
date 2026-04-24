import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../lib/api';
import { motion, AnimatePresence } from 'framer-motion';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';

export default function AddMember() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', role: '', email: '', phone: '', bio: '' });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setPreview(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    const formData = new FormData();
    Object.keys(form).forEach(key => formData.append(key, form[key]));
    if (image) formData.append('image', image);

    try {
      await api.post('/members', formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setSuccess('Member onboarded successfully!');
      setTimeout(() => navigate('/members'), 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Onboarding failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: 800, margin: '0 auto', paddingBottom: 60 }}>
      <div style={{ marginBottom: 40, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
         <div>
           <button onClick={() => navigate('/members')} style={{ background: 'none', border: 'none', color: 'var(--primary)', fontWeight: 800, cursor: 'pointer', marginBottom: 12 }}>← BACK TO DIRECTORY</button>
           <h1 style={{ fontSize: 32, fontWeight: 900, margin: 0 }}>Onboard Member</h1>
         </div>
         <Button variant="ghost" onClick={() => navigate('/dashboard')}>Go to Dashboard</Button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr', gap: 32 }}>
        <form onSubmit={handleSubmit} className="card stack" style={{ padding: 40 }}>
          <Input label="Full Name" name="name" value={form.name} onChange={handleChange} required />
          <Input label="Role" name="role" value={form.role} onChange={handleChange} required />
          <Input label="Email" name="email" type="email" value={form.email} onChange={handleChange} required />
          <Input label="Phone" name="phone" value={form.phone} onChange={handleChange} />
          <textarea 
            name="bio" value={form.bio} onChange={handleChange} placeholder="Professional Bio" 
            style={{ width: '100%', padding: 16, borderRadius: 16, background: 'var(--bg)', border: '1px solid var(--border)', color: 'var(--text)', minHeight: 120 }}
          />
          
          {error && <p style={{ color: 'var(--danger)', fontWeight: 700 }}>⚠️ {error}</p>}
          {success && <p style={{ color: 'var(--success)', fontWeight: 700 }}>✅ {success}</p>}

          <Button type="submit" disabled={loading} style={{ padding: 16 }}>{loading ? 'Onboarding...' : 'Complete Onboarding'}</Button>
        </form>

        <div className="card" style={{ padding: 40, textAlign: 'center' }}>
          <div onClick={() => document.getElementById('imgInp').click()} style={{ width: 150, height: 150, borderRadius: 40, border: '3px dashed var(--primary)', margin: '0 auto 20px', cursor: 'pointer', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {preview ? <img src={preview} style={{ width: '100%', height: '100%', objectFit: 'cover' }} /> : '📸'}
          </div>
          <input id="imgInp" type="file" hidden onChange={handleImage} />
          <p style={{ fontSize: 13, color: 'var(--muted)' }}>Upload headshot</p>
        </div>
      </div>
    </div>
  );
}
