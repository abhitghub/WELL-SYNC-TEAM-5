import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Header from './components/Header';

// Pages
import HomePage from './pages/HomePage'; // This is the Landing Page with the integrated Login card
import Register from './pages/Register';
import ResetPassword from './pages/ResetPassword';
import AddMember from './pages/AddMember';
import ViewMembers from './pages/ViewMembers';
import MemberDetails from './pages/MemberDetails';
import Dashboard from './pages/Dashboard';
import Hospitals from './pages/Hospitals';
import Emergency from './pages/Emergency';
import Tutorial2 from './pages/Tutorial2';
import Antibiotics from './pages/Antibiotics';
import Profile from './pages/Profile';
import Appointments from './pages/Appointments';

import { ThemeProvider, ThemeContext } from './context/ThemeContext';
import { AuthProvider, useAuth } from './context/AuthContext';
import { useContext } from 'react';
import './index.css';

/**
 * 🔐 AUTHENTICATED LAYOUT
 * Redirects to the Landing Page (/) if the user is not logged in.
 */
function AuthenticatedLayout({ children }) {
  const { dark, setDark } = useContext(ThemeContext);
  const { user, loading } = useAuth();
  
  if (loading) return null; // Wait for auth check
  
  // 🚀 REDIRECT TO LANDING PAGE (/) INSTEAD OF /LOGIN
  if (!user) return <Navigate to="/" />;

  return (
    <div className={dark ? 'dark' : ''}>
      <Sidebar />
      <div style={{ marginLeft: 240, minHeight: '100vh', transition: 'margin-left 0.3s' }}>
        <Header onToggleDark={() => setDark((v) => !v)} darkMode={dark} />
        <main style={{ padding: '32px 24px 24px 24px', maxWidth: 1400, margin: '0 auto' }}>
          {children}
        </main>
      </div>
    </div>
  );
}

/**
 * 🏠 PUBLIC LAYOUT
 */
function PublicLayout({ children }) {
  const { dark } = useContext(ThemeContext);
  return (
    <div className={dark ? 'dark' : ''} style={{ minHeight: '100vh', background: 'var(--bg)' }}>
      <main style={{ padding: '0', maxWidth: '100%', margin: '0 auto' }}>
        {children}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <ThemeProvider>
        <Router>
          <Routes>
            {/* ✅ Public Routes (Integrated Login is on "/") */}
            <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
            <Route path="/register" element={<PublicLayout><Register /></PublicLayout>} />
            <Route path="/reset-password/:token" element={<PublicLayout><ResetPassword /></PublicLayout>} />
            <Route path="/members" element={<PublicLayout><ViewMembers /></PublicLayout>} />
            <Route path="/members/add" element={<PublicLayout><AddMember /></PublicLayout>} />
            <Route path="/members/:id" element={<PublicLayout><MemberDetails /></PublicLayout>} />

            {/* 🔐 Protected Portal Routes */}
            <Route path="/dashboard" element={<AuthenticatedLayout><Dashboard /></AuthenticatedLayout>} />
            <Route path="/hospitals" element={<AuthenticatedLayout><Hospitals /></AuthenticatedLayout>} />
            <Route path="/emergency" element={<AuthenticatedLayout><Emergency /></AuthenticatedLayout>} />
            <Route path="/logs" element={<AuthenticatedLayout><Tutorial2 /></AuthenticatedLayout>} />
            <Route path="/antibiotics" element={<AuthenticatedLayout><Antibiotics /></AuthenticatedLayout>} />
            <Route path="/profile" element={<AuthenticatedLayout><Profile /></AuthenticatedLayout>} />
            <Route path="/appointments" element={<AuthenticatedLayout><Appointments /></AuthenticatedLayout>} />

            {/* Catch-all redirects back to Home */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </Router>
      </ThemeProvider>
    </AuthProvider>
  );
}
