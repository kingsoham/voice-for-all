import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { analyzeImage } from '../utils/ai';
import UploadBox from '../components/ui/UploadBox';
import VoicePlayer from '../components/ui/VoicePlayer';

export default function ImageVoice() {
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [resultText, setResultText] = useState('');

  const handleFileSelect = (selectedFile) => {
    setFile(selectedFile);
    if (selectedFile) {
      setPreview(URL.createObjectURL(selectedFile));
      setResultText('');
    } else {
      setPreview(null);
      setResultText('');
    }
  };

  const handleAnalyze = async () => {
    if (!file) return;
    
    setIsProcessing(true);
    setResultText('');

    try {
      const description = await analyzeImage(file);
      setResultText(description);
    } catch (error) {
      setResultText(`⚠️ Error: ${error.message}`);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="animated-gradient-bg" style={{ minHeight: 'calc(100vh - 72px)', padding: '2rem 1.5rem', position: 'relative', overflow: 'hidden' }}>
      {/* Decorative Bubbles */}
      <div className="floating-bubble" style={{ width: '400px', height: '400px', top: '-10%', left: '-10%', animationDelay: '0s' }}></div>
      <div className="floating-bubble" style={{ width: '300px', height: '300px', bottom: '10%', right: '-5%', animationDelay: '2s', background: 'linear-gradient(135deg, rgba(236, 72, 153, 0.15) 0%, rgba(139, 92, 246, 0.15) 100%)' }}></div>

      <div style={{ maxWidth: '1000px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        
        {/* Back Button */}
        <div style={{ marginBottom: '2rem' }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#4F46E5', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '500' }}>
            <span style={{ fontSize: '1.25rem' }}>←</span>
            Back to Home
          </Link>
        </div>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="glow-icon" style={{
            width: '72px',
            height: '72px',
            borderRadius: '24px',
            background: 'rgba(255, 255, 255, 0.9)',
            border: '1px solid rgba(255,255,255,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2.5rem',
            margin: '0 auto 1.5rem',
            boxShadow: '0 8px 24px rgba(79, 70, 229, 0.15)',
          }}>👁️</div>
          <h1 className="page-title" style={{ background: 'linear-gradient(to right, #1E293B, #4F46E5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>See Through Voice</h1>
          <p className="page-subtitle">Upload an image and let AI describe it to you.</p>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))',
          gap: '2rem',
          alignItems: 'start'
        }}>
          {/* Left Column: Upload Section */}
          <div className={`card-cool scanner-container ${isProcessing ? 'scanning' : ''}`} style={{ padding: '1.5rem' }}>
            <div className="scanner-line"></div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <h2 style={{ fontSize: '1.1rem', fontWeight: '600', color: '#0F172A' }}>
                Image Source
              </h2>
              {file && !isProcessing && <span style={{ fontSize: '0.8rem', color: '#10B981', fontWeight: 500, background: '#D1FAE5', padding: '2px 8px', borderRadius: '12px' }}>Ready to analyze</span>}
            </div>
            
            <UploadBox onFileSelect={handleFileSelect} preview={preview} />
            
            <div style={{ display: 'flex', justifyContent: 'center', marginTop: '1.5rem' }}>
              <button
                onClick={handleAnalyze}
                disabled={!file || isProcessing}
                className="btn-primary"
                style={{ width: '100%', justifyContent: 'center', padding: '16px' }}
              >
                {isProcessing ? (
                  <>
                    <span style={{ fontSize: '1.1rem', animation: 'spin-slow 2s linear infinite' }}>⟳</span>
                    Analyzing Image Details...
                  </>
                ) : (
                  <>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/></svg>
                    Analyze & Describe
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right Column: Result or Features */}
          <div className="card-cool" style={{ minHeight: '400px', display: 'flex', flexDirection: 'column' }}>
            {(!file && !resultText && !isProcessing) ? (
              <div style={{ margin: 'auto 0', textAlign: 'center' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.8 }}>✨</div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 600, color: '#0F172A', marginBottom: '0.5rem' }}>How it works</h3>
                <p style={{ color: '#475569', fontSize: '0.95rem', marginBottom: '2rem', lineHeight: 1.6 }}>
                  Upload any photo and our AI will instantly describe it to you aloud.
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', textAlign: 'left' }}>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center', background: '#F8FAFC', padding: '12px 16px', borderRadius: '12px' }}>
                    <span style={{ fontSize: '1.2rem' }}>🔍</span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#0F172A' }}>Detailed Analysis</div>
                      <div style={{ fontSize: '0.8rem', color: '#64748B' }}>Recognizes objects, text, and emotions</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'center', background: '#F8FAFC', padding: '12px 16px', borderRadius: '12px' }}>
                    <span style={{ fontSize: '1.2rem' }}>🗣️</span>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.9rem', color: '#0F172A' }}>Natural Voice</div>
                      <div style={{ fontSize: '0.8rem', color: '#64748B' }}>Reads the description back to you</div>
                    </div>
                  </div>
                </div>
              </div>
            ) : isProcessing ? (
              <div style={{ padding: '2rem', textAlign: 'center', margin: 'auto 0' }}>
                <div className="pulse-avatar" style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, #4F46E5, #EC4899)', margin: '0 auto 2rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem' }}>
                   🤖
                </div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 600, color: '#0F172A', marginBottom: '0.5rem' }}>AI is observing...</h3>
                <p style={{ color: '#64748B', fontSize: '0.9rem' }}>Identifying objects, reading text, and analyzing context.</p>
              </div>
            ) : (
              <div className="animate-fade-in-up" style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
                  <span style={{ fontSize: '1.5rem' }}>📝</span>
                  <h2 style={{ fontSize: '1.25rem', fontWeight: '600', color: '#0F172A', margin: 0 }}>
                    Analysis Result
                  </h2>
                </div>
                
                <div style={{
                  background: 'rgba(248, 250, 252, 0.8)',
                  border: '1px solid rgba(226, 232, 240, 0.8)',
                  borderRadius: '16px',
                  padding: '1.5rem',
                  fontSize: '1rem',
                  color: '#334155',
                  lineHeight: '1.7',
                  flex: 1,
                  marginBottom: '1.5rem',
                  boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.02)'
                }}>
                  {resultText}
                </div>

                <div style={{ marginTop: 'auto' }}>
                  <VoicePlayer text={resultText} label="Read Description Aloud" />
                </div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
}
