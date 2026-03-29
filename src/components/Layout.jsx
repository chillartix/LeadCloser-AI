import React, { useState, useEffect } from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import { Building, Moon, Sun, Menu, X, ShieldCheck } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

export default function Layout({ onOpenDemo }) {
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isPro] = useLocalStorage('is-pro-access', false);
  const [isDark, setIsDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (isDark) {
      root.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const navItems = [
    { name: 'Generator', path: '/app' },
    { name: 'Dashboard', path: '/app/dashboard' },
    { name: 'Templates', path: '/app/templates' },
    { name: 'Tips', path: '/app/tips' },
  ];

  return (
    <div className="app-container">
      <nav className="navbar">
        <NavLink to="/" className="logo-container" onClick={() => setIsMobileOpen(false)}>
          <div className="logo-icon-glow">
            <Building className="logo-icon" size={32} />
          </div>
          <div className="logo-text">
            <h1>LeadCloser AI</h1>
            <p>Never lose a lead again</p>
          </div>
        </NavLink>

        <div className={`nav-links ${isMobileOpen ? 'mobile-open' : ''}`}>
          {navItems.map((item) => (
            <NavLink 
              key={item.name} 
              to={item.path} 
              end={item.path === '/app'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setIsMobileOpen(false)}
            >
              {item.name}
            </NavLink>
          ))}
        </div>

        <div className="nav-controls">
          {isPro ? (
            <div className="badge-pro hide-mobile">
              <ShieldCheck size={16} /> <span>Pro Access Active</span>
            </div>
          ) : (
            <button className="btn-outline-sm hide-mobile" onClick={onOpenDemo}>
              Book a Demo
            </button>
          )}
          
          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle Theme">
            {isDark ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          <button className="hamburger" onClick={() => setIsMobileOpen(!isMobileOpen)}>
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      <div className="page-enter" style={{ flex: 1, display: 'flex' }}>
        <Outlet />
      </div>
    </div>
  );
}
