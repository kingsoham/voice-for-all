import React, { useState, useRef, useEffect } from 'react';
import { generateSpeechUrl } from '../../utils/murfApi';

export default function VoicePlayer({ text, label = 'Play Voice', lang = 'en' }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const utteranceRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  const handlePlay = async () => {
    if (!text) return;

    if (isPaused) {
      if (audioRef.current) {
        audioRef.current.play();
      } else {
        window.speechSynthesis.resume();
      }
      setIsPlaying(true);
      setIsPaused(false);
      return;
    }

    handleStop();
    setIsLoading(true);

    try {
      // 1. Try Murf AI
      const audioUrl = await generateSpeechUrl(text, lang);
      const audio = new Audio(audioUrl);
      audioRef.current = audio;
      
      audio.onplay = () => { setIsLoading(false); setIsPlaying(true); setIsPaused(false); };
      audio.onpause = () => { setIsPlaying(false); setIsPaused(true); };
      audio.onended = () => { setIsPlaying(false); setIsPaused(false); };
      audio.onerror = () => { throw new Error("Audio playback failed"); };
      
      await audio.play();
    } catch (err) {
      // 2. Fallback to native Web Speech API
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = lang === 'en' ? 'en-US' : lang;
      utterance.rate = 0.95;
      utterance.pitch = 1;

      utterance.onstart = () => { setIsLoading(false); setIsPlaying(true); };
      utterance.onend = () => { setIsPlaying(false); setIsPaused(false); };
      utterance.onerror = () => { setIsLoading(false); setIsPlaying(false); };

      utteranceRef.current = utterance;
      setTimeout(() => {
        window.speechSynthesis.speak(utterance);
        setIsLoading(false);
        setIsPlaying(true);
      }, 100);
    }
  };

  const handlePause = () => {
    if (audioRef.current && isPlaying) {
      audioRef.current.pause();
    } else {
      window.speechSynthesis.pause();
    }
    setIsPlaying(false);
    setIsPaused(true);
  };

  const handleStop = () => {
    window.speechSynthesis.cancel();
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    setIsPlaying(false);
    setIsPaused(false);
  };

  const disabled = !text;

  return (
    <div className="voice-player">
      {/* Play/Pause button */}
      <button
        onClick={isPlaying ? handlePause : handlePlay}
        disabled={disabled || isLoading}
        style={{
          width: '44px',
          height: '44px',
          borderRadius: '12px',
          border: 'none',
          background: disabled ? '#E2E8F0' : '#4F46E5',
          color: 'white',
          cursor: disabled ? 'not-allowed' : 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          transition: 'background 0.2s, transform 0.15s',
          fontSize: '1.1rem',
        }}
        onMouseEnter={e => { if (!disabled) e.currentTarget.style.background = '#4338CA'; }}
        onMouseLeave={e => { if (!disabled) e.currentTarget.style.background = '#4F46E5'; }}
        title={isPlaying ? 'Pause' : 'Play Voice'}
      >
        {isLoading ? (
          <span style={{ fontSize: '0.75rem', animation: 'spin 1s linear infinite' }}>⟳</span>
        ) : isPlaying ? (
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <rect x="4" y="3" width="4" height="12" rx="2" fill="white"/>
            <rect x="10" y="3" width="4" height="12" rx="2" fill="white"/>
          </svg>
        ) : (
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M5 3.5l10 5.5-10 5.5V3.5z" fill="white"/>
          </svg>
        )}
      </button>

      {/* Waveform visual */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '3px', height: '36px' }}>
        {Array.from({ length: 24 }).map((_, i) => {
          const heights = [20, 35, 55, 40, 65, 30, 70, 45, 55, 30, 40, 60, 35, 50, 25, 45, 65, 30, 55, 40, 35, 60, 25, 40];
          return (
            <div
              key={i}
              style={{
                width: '3px',
                height: `${isPlaying ? heights[i] : 20}%`,
                background: isPlaying ? '#4F46E5' : '#CBD5E1',
                borderRadius: '2px',
                transition: 'height 0.3s ease, background 0.3s ease',
                transitionDelay: isPlaying ? `${i * 0.03}s` : '0s',
              }}
            />
          );
        })}
      </div>

      {/* Status + stop */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <span style={{ fontSize: '0.75rem', color: '#94A3B8', whiteSpace: 'nowrap' }}>
          {isLoading ? 'Loading...' : isPlaying ? 'Playing' : isPaused ? 'Paused' : label}
        </span>
        {(isPlaying || isPaused) && (
          <button
            onClick={handleStop}
            style={{
              padding: '4px 10px',
              borderRadius: '8px',
              border: '1.5px solid #E2E8F0',
              background: 'white',
              fontSize: '0.75rem',
              color: '#475569',
              cursor: 'pointer',
              fontWeight: '500',
            }}
          >Stop</button>
        )}
      </div>
    </div>
  );
}
