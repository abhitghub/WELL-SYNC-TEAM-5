import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBars, faHospital, faNotesMedical, faHome, faExclamationTriangle, faUsers, faUserPlus } from '@fortawesome/free-solid-svg-icons';
import './Sidebar.css';

const navItems = [
  { label: 'Dashboard', icon: faHome, to: '/dashboard' },
  { label: 'Hospitals', icon: faHospital, to: '/hospitals' },
  { label: 'Emergency', icon: faExclamationTriangle, to: '/emergency' },
  { label: 'Logs', icon: faNotesMedical, to: '/logs' },
];

const memberItems = [
  { label: 'View Members', icon: faUsers, to: '/members' },
  { label: 'Add Member', icon: faUserPlus, to: '/members/add' },
];

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      className={`sidebar${collapsed ? ' collapsed' : ''}`}
      initial={{ width: 240 }}
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ type: 'spring', stiffness: 200, damping: 30 }}
    >
      <div className="sidebar-top">
        <button
          className="sidebar-toggle"
          aria-label="Toggle sidebar"
          onClick={() => setCollapsed((v) => !v)}
        >
          <FontAwesomeIcon icon={faBars} size="lg" />
        </button>
        <AnimatePresence>
          {!collapsed && (
            <motion.div
              className="sidebar-brand"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              <span className="brand-badge" />
              <span className="brand-text">WELLSYNC</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      <nav className="sidebar-nav">
        {navItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) =>
              'sidebar-link' + (isActive ? ' active' : '')
            }
            end={item.to === '/'}
          >
            <FontAwesomeIcon icon={item.icon} className="sidebar-icon" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  className="sidebar-label"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </NavLink>
        ))}

        {/* Team Members Section Divider */}
        <div style={{ margin: '12px 12px 4px', borderTop: '1px solid rgba(255,255,255,0.12)' }} />
        <AnimatePresence>
          {!collapsed && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ margin: '4px 16px 6px', fontSize: 10, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: 'rgba(255,255,255,0.45)' }}
            >
              Team Members
            </motion.p>
          )}
        </AnimatePresence>

        {memberItems.map((item) => (
          <NavLink
            key={item.label}
            to={item.to}
            className={({ isActive }) =>
              'sidebar-link' + (isActive ? ' active' : '')
            }
          >
            <FontAwesomeIcon icon={item.icon} className="sidebar-icon" />
            <AnimatePresence>
              {!collapsed && (
                <motion.span
                  className="sidebar-label"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {item.label}
                </motion.span>
              )}
            </AnimatePresence>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        {/* Add user avatar or settings here if needed */}
      </div>
    </motion.aside>
  );
}
