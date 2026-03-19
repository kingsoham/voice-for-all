import React from 'react';
import { Link } from 'react-router-dom';
import FeatureCard from '../components/ui/FeatureCard';

export default function Home() {
  const features = [
    {
      icon: '👁️',
      title: 'See Through Voice',
      description: 'Upload any image and let AI describe what it sees aloud. Perfect for visual impairments or learning.',
      to: '/image-voice',
    },
    {
      icon: '🌍',
      title: 'Break Language Barriers',
      description: 'Translate across languages and hear it spoken naturally with perfect pronunciation.',
      to: '/translate-voice',
    },
    {
      icon: '🧠',
      title: 'Talk & Heal',
      description: 'Have a calm, supportive AI conversation whenever you need it. A safe space to talk.',
      to: '/mental-support',
    },
  ];

  return (
    <div style={{ background: '#FFFFFF', minHeight: 'calc(100vh - 72px)' }}>
      {/* Hero Section */}
      <section style={{
        padding: '6rem 1.5rem',
        textAlign: 'center',
        maxWidth: '800px',
        margin: '0 auto',
      }}>
        <h1 className="animate-fade-in-up" style={{
          fontSize: '4rem',
          fontWeight: '800',
          color: '#0F172A',
          lineHeight: '1.1',
          marginBottom: '1.25rem',
          letterSpacing: '-0.03em',
        }}>
          VoiceForAll
        </h1>
        <p className="animate-fade-in-up delay-100" style={{
          fontSize: '1.25rem',
          color: '#475569',
          lineHeight: '1.6',
          marginBottom: '3rem',
          fontWeight: '400',
        }}>
          Understand. Communicate. Feel Better —<br />
          Using Voice.
        </p>

        <div className="animate-fade-in-up delay-200" style={{
          display: 'flex',
          gap: '12px',
          justifyContent: 'center',
          flexWrap: 'wrap',
        }}>
          <Link to="/image-voice" className="btn-primary" style={{ textDecoration: 'none' }}>
            Get Started
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M4 10h12M10 4l6 6-6 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </Link>
          <a href="#features" className="btn-secondary" style={{ textDecoration: 'none' }}>
            Learn More
          </a>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" style={{
        background: '#F8FAFC',
        padding: '6rem 1.5rem',
        borderTop: '1px solid #E2E8F0',
      }}>
        <div style={{
          maxWidth: '1200px',
          margin: '0 auto',
        }}>
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{
              fontSize: '2.25rem',
              fontWeight: '700',
              color: '#0F172A',
              marginBottom: '1rem',
              letterSpacing: '-0.02em',
            }}>Core Features</h2>
            <p style={{
              fontSize: '1.1rem',
              color: '#475569',
              maxWidth: '600px',
              margin: '0 auto',
            }}>
              Simple, accessible tools designed to break barriers and put the power of voice in your hands.
            </p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '1.5rem',
          }}>
            {features.map((feature, i) => (
              <div key={feature.to} className={`animate-fade-in-up delay-${(i % 3 + 1) * 100}`}>
                <FeatureCard {...feature} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{
        padding: '3rem 1.5rem',
        borderTop: '1px solid #E2E8F0',
        background: '#FFFFFF',
        textAlign: 'center',
      }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '8px',
          marginBottom: '1rem',
        }}>
          <img 
            src="/logo.png" 
            alt="VoiceForAll Logo" 
            style={{ 
              width: '24px', 
              height: '24px', 
              objectFit: 'contain', 
              borderRadius: '6px' 
            }} 
          />
          <span style={{ fontWeight: '600', color: '#0F172A' }}>VoiceForAll</span>
        </div>
        <p style={{ color: '#94A3B8', fontSize: '0.875rem' }}>
          Minimal, accessible, voice-first platform.
        </p>
      </footer>
    </div>
  );
}
