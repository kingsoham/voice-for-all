import React from 'react';
import { Link } from 'react-router-dom';

export default function FeatureCard({ icon, title, description, to, accent = '#4F46E5' }) {
  return (
    <Link to={to} className="feature-card" style={{ display: 'block', textDecoration: 'none', color: 'inherit' }}>
      {/* Icon */}
      <div style={{
        width: '52px',
        height: '52px',
        borderRadius: '14px',
        background: '#EEF2FF',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '1.5rem',
        marginBottom: '1.25rem',
      }}>
        {icon}
      </div>

      {/* Title */}
      <h3 style={{
        fontSize: '1.1rem',
        fontWeight: '700',
        color: '#0F172A',
        marginBottom: '0.625rem',
        letterSpacing: '-0.01em',
      }}>{title}</h3>

      {/* Description */}
      <p style={{
        fontSize: '0.9rem',
        color: '#475569',
        lineHeight: '1.6',
        marginBottom: '1.5rem',
      }}>{description}</p>

      {/* Explore link */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: '6px',
        fontSize: '0.875rem',
        fontWeight: '600',
        color: '#4F46E5',
      }}>
        Explore
        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
          <path d="M3 8h10M9 4l4 4-4 4" stroke="#4F46E5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </div>
    </Link>
  );
}
