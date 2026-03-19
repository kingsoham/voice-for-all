import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { callDeepSeek } from '../utils/ai';
import LanguageSelector from '../components/ui/LanguageSelector';
import VoicePlayer from '../components/ui/VoicePlayer';

export default function TranslateVoice() {
  const [inputText, setInputText] = useState('');
  const [sourceLang, setSourceLang] = useState('en');
  const [targetLang, setTargetLang] = useState('hi');
  const [isTranslating, setIsTranslating] = useState(false);
  const [translatedText, setTranslatedText] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  const handleTranslate = async () => {
    if (!inputText.trim()) return;

    setIsTranslating(true);
    setTranslatedText('');

    try {
      const apiMessages = [
        { role: 'system', content: `You are a highly accurate translator. Translate the following text from ${LANGUAGES.find(l => l.code === sourceLang)?.label || sourceLang} to ${LANGUAGES.find(l => l.code === targetLang)?.label || targetLang}. Only output the translated text and nothing else.` },
        { role: 'user', content: inputText }
      ];

      const responseText = await callDeepSeek(apiMessages);
      setTranslatedText(responseText);
    } catch (error) {
      setTranslatedText(`⚠️ ${error.message}`);
    } finally {
      setIsTranslating(false);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      setTimeout(() => {
        setIsRecording(false);
        setInputText('Hello, this is a very beautiful and clean voice based AI platform.');
      }, 3000);
    }
  };

  return (
    <div className="animated-gradient-bg" style={{ minHeight: 'calc(100vh - 72px)', padding: '2rem 1.5rem', position: 'relative', overflow: 'hidden' }}>
      {/* Decorative Bubbles */}
      <div className="floating-bubble" style={{ width: '350px', height: '350px', top: '-5%', right: '-10%', animationDelay: '1s' }}></div>
      <div className="floating-bubble" style={{ width: '250px', height: '250px', bottom: '15%', left: '-5%', animationDelay: '3s', background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.15) 0%, rgba(59, 130, 246, 0.15) 100%)' }}></div>

      <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        
        {/* Back Button */}
        <div style={{ marginBottom: '2rem' }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#4F46E5', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '500' }}>
            <span style={{ fontSize: '1.25rem' }}>←</span>
            Back to Home
          </Link>
        </div>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem', position: 'relative' }}>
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
          }}>🌍</div>
          
          <div style={{ position: 'absolute', top: '10px', right: '0' }}>
             <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(16, 185, 129, 0.1)', color: '#059669', padding: '6px 12px', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 600 }}>
                <div className="pulse-avatar" style={{ width: '8px', height: '8px', background: '#10B981', borderRadius: '50%' }}></div>
                Live Translator
             </div>
          </div>

          <h1 className="page-title" style={{ background: 'linear-gradient(to right, #1E293B, #4F46E5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Translate & Speak</h1>
          <p className="page-subtitle">Break language barriers with instant translation and natural voice.</p>
        </div>

        {/* Translation Container */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 48px minmax(0, 1fr)',
          gap: '1rem',
          alignItems: 'start',
        }}>
          
          {/* Source Panel */}
          <div className="card-cool" style={{ padding: '1.5rem', position: 'relative' }}>
            <div style={{ marginBottom: '1rem', display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
              <div style={{ flex: 1, minWidth: '150px' }}>
                <LanguageSelector value={sourceLang} onChange={setSourceLang} label="Translate From" />
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem', overflowX: 'auto', paddingBottom: '4px', scrollbarWidth: 'none' }}>
              {['en', 'hi', 'es', 'fr'].map(code => (
                <button
                  key={`src-${code}`}
                  onClick={() => setSourceLang(code)}
                  className="chip-btn"
                  style={{ background: sourceLang === code ? '#4F46E5' : '', color: sourceLang === code ? '#fff' : '', borderColor: sourceLang === code ? '#4F46E5' : 'rgba(79, 70, 229, 0.2)' }}
                >
                  {LANGUAGES.find(l => l.code === code)?.label}
                </button>
              ))}
            </div>
            
            <div style={{ position: 'relative' }}>
              <textarea
                value={inputText}
                onChange={e => setInputText(e.target.value)}
                placeholder="Type or speak what you want to translate..."
                className="input-field"
                style={{ height: '180px', paddingBottom: '3rem' }}
              />
              <div style={{ position: 'absolute', bottom: '12px', right: '12px', left: '12px', display: 'flex', justifyContent: 'space-between' }}>
                <button
                  onClick={toggleRecording}
                  className={`btn-icon ${isRecording ? 'active mic-recording' : ''}`}
                  style={{ width: '36px', height: '36px', fontSize: '1rem' }}
                  title="Speak"
                >
                  🎙️
                </button>
                <span style={{ fontSize: '0.75rem', color: '#94A3B8', alignSelf: 'center' }}>
                  {inputText.length} chars
                </span>
              </div>
            </div>
          </div>

          {/* Swap Button */}
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: '40px' }}>
            <button
              onClick={() => {
                const temp = sourceLang;
                setSourceLang(targetLang);
                setTargetLang(temp);
                setInputText(translatedText);
                setTranslatedText('');
              }}
              style={{
                width: '40px',
                height: '40px',
                borderRadius: '50%',
                background: '#FFFFFF',
                border: '1.5px solid #E2E8F0',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 4px rgba(0,0,0,0.02)',
                color: '#475569'
              }}
            >
              ⇄
            </button>
          </div>

          {/* Target Panel */}
          <div className="card-cool" style={{ padding: '1.5rem', position: 'relative' }}>
            <div style={{ marginBottom: '1rem', display: 'flex', gap: '10px', flexWrap: 'wrap', alignItems: 'flex-end' }}>
              <div style={{ flex: 1, minWidth: '150px' }}>
                <LanguageSelector value={targetLang} onChange={setTargetLang} label="Translate To" />
              </div>
            </div>
            
            <div style={{ display: 'flex', gap: '8px', marginBottom: '1.5rem', overflowX: 'auto', paddingBottom: '4px', scrollbarWidth: 'none' }}>
              {['hi', 'en', 'es', 'fr'].map(code => (
                <button
                  key={`tgt-${code}`}
                  onClick={() => setTargetLang(code)}
                  className="chip-btn"
                  style={{ background: targetLang === code ? '#4F46E5' : '', color: targetLang === code ? '#fff' : '', borderColor: targetLang === code ? '#4F46E5' : 'rgba(79, 70, 229, 0.2)' }}
                >
                  {LANGUAGES.find(l => l.code === code)?.label}
                </button>
              ))}
            </div>
            
            <textarea
              readOnly
              value={isTranslating ? 'Translating...' : translatedText}
              placeholder="Translation will appear here..."
              className="input-field"
              style={{
                height: '180px',
                background: '#F8FAFC',
                borderColor: 'transparent',
                color: isTranslating ? '#94A3B8' : '#0F172A',
              }}
            />
          </div>

        </div>

        {/* Playback & Action */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '1.5rem', gap: '1rem', flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: '300px' }}>
            <VoicePlayer text={translatedText} lang={targetLang} label={`Read Translation in ${LANGUAGES.find(l => l.code === targetLang)?.label}`} />
          </div>
          
          <button
            onClick={handleTranslate}
            disabled={!inputText.trim() || isTranslating}
            className="btn-primary"
            style={{ padding: '16px 32px' }}
          >
            Translate Now
          </button>
        </div>

      </div>
    </div>
  );
}

const LANGUAGES = [
  { code: 'en', label: 'English' },
  { code: 'hi', label: 'Hindi' },
  { code: 'mr', label: 'Marathi' },
  { code: 'ta', label: 'Tamil' },
  { code: 'te', label: 'Telugu' },
  { code: 'bn', label: 'Bengali' },
  { code: 'gu', label: 'Gujarati' },
  { code: 'kn', label: 'Kannada' },
  { code: 'ml', label: 'Malayalam' },
  { code: 'pa', label: 'Punjabi' },
  { code: 'fr', label: 'French' },
  { code: 'de', label: 'German' },
  { code: 'es', label: 'Spanish' },
  { code: 'ja', label: 'Japanese' },
  { code: 'zh', label: 'Chinese' },
  { code: 'ar', label: 'Arabic' },
];
