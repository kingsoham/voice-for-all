import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const location = useLocation();

  const navLinks = [
    { label: 'See Through Voice', to: '/image-voice' },
    { label: 'Translate', to: '/translate-voice' },
    { label: 'Mental Support', to: '/mental-support' },
  ];

  return (
    <nav style={{
      position: 'sticky',
      top: 0,
      zIndex: 100,
      backgroundColor: '#FFFFFF',
      borderBottom: '1px solid #E2E8F0',
      height: '72px',
      display: 'flex',
      alignItems: 'center',
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '0 1.5rem',
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* Logo */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <img 
            src="/logo.png" 
            alt="VoiceForAll Logo" 
            style={{ 
              width: '36px', 
              height: '36px', 
              objectFit: 'contain', 
              borderRadius: '8px' 
            }} 
          />
          <span style={{
            fontSize: '1.125rem',
            fontWeight: '700',
            color: '#0F172A',
            letterSpacing: '-0.02em',
          }}>VoiceForAll</span>
        </Link>

        {/* Nav links – hidden on mobile */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '0.25rem',
        }} className="nav-links">
          {navLinks.map(link => {
            const isActive = location.pathname === link.to;
            return (
              <Link
                key={link.to}
                to={link.to}
                style={{
                  textDecoration: 'none',
                  padding: '7px 14px',
                  borderRadius: '8px',
                  fontSize: '0.875rem',
                  fontWeight: isActive ? '600' : '500',
                  color: isActive ? '#4F46E5' : '#475569',
                  background: isActive ? '#EEF2FF' : 'transparent',
                  transition: 'background 0.2s, color 0.2s',
                }}
                onMouseEnter={e => {
                  if (!isActive) {
                    e.currentTarget.style.background = '#F8FAFC';
                    e.currentTarget.style.color = '#0F172A';
                  }
                }}
                onMouseLeave={e => {
                  if (!isActive) {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = '#475569';
                  }
                }}
              >
                {link.label}
              </Link>
            );
          })}

        </div>
      </div>
    </nav>
  );
}
