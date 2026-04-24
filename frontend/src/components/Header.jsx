import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBell, faMoon, faSun, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import './Header.css';

export default function Header({ onToggleDark, darkMode }) {
  const { user, logout } = useAuth();

  return (
    <header className="header glass">
      <div className="header-left">
        <motion.h1
          className="header-welcome"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          Welcome, <span className="header-username">{user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'User'}</span>
        </motion.h1>
        <span className="header-sub">Your secure health portal overview</span>
      </div>
      <div className="header-right">
        <button className="header-icon-btn" aria-label="Notifications">
          <FontAwesomeIcon icon={faBell} />
        </button>
        <button
          className="header-icon-btn header-dark-toggle"
          aria-label="Toggle dark mode"
          onClick={onToggleDark}
        >
          <FontAwesomeIcon icon={darkMode ? faSun : faMoon} />
        </button>
        
        <button 
          className="header-icon-btn" 
          onClick={logout} 
          style={{ color: 'var(--danger)', marginLeft: 8 }}
          title="Sign Out"
        >
          <FontAwesomeIcon icon={faSignOutAlt} />
        </button>

        <div className="header-avatar" style={{ marginLeft: 16 }}>
          {user?.avatar ? (
            <img src={user.avatar} alt="Profile" />
          ) : (
            <span>{user?.name?.[0] || 'U'}</span>
          )}
        </div>
      </div>
    </header>
  );
}
