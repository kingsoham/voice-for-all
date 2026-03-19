import React, { createContext, useContext, useState } from 'react';

const VoiceContext = createContext(null);

export function VoiceProvider({ children }) {
  const [voiceSettings, setVoiceSettings] = useState({
    language: 'en-US',
    rate: 1,
    pitch: 1,
    volume: 1,
  });
  const [isPlaying, setIsPlaying] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const speak = (text, lang = voiceSettings.language) => {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = voiceSettings.rate;
    utterance.pitch = voiceSettings.pitch;
    utterance.volume = voiceSettings.volume;
    utterance.onstart = () => setIsPlaying(true);
    utterance.onend = () => setIsPlaying(false);
    utterance.onerror = () => setIsPlaying(false);
    // Try to find a matching voice
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find(v => v.lang.startsWith(lang.split('-')[0]));
    if (match) utterance.voice = match;
    window.speechSynthesis.speak(utterance);
  };

  const stopSpeaking = () => {
    window.speechSynthesis?.cancel();
    setIsPlaying(false);
  };

  const updateVoiceSettings = (updates) => {
    setVoiceSettings(prev => ({ ...prev, ...updates }));
  };

  return (
    <VoiceContext.Provider value={{
      voiceSettings,
      updateVoiceSettings,
      isPlaying,
      isListening,
      setIsListening,
      speak,
      stopSpeaking,
    }}>
      {children}
    </VoiceContext.Provider>
  );
}

export function useVoice() {
  const ctx = useContext(VoiceContext);
  if (!ctx) throw new Error('useVoice must be used within VoiceProvider');
  return ctx;
}
