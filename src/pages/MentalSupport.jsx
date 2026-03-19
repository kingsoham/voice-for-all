import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { callDeepSeek } from '../utils/ai';
import { generateSpeechUrl } from '../utils/murfApi';
import ChatBubble from '../components/ui/ChatBubble';

export default function MentalSupport() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: "Hello. I'm here to listen and support you. How are you feeling right now?",
      isUser: false,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [input, setInput] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const bottomRef = useRef(null);
  const audioRef = useRef(null);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
      if (audioRef.current) audioRef.current.pause();
    };
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isRecording]);

  const handleSend = async (e) => {
    e?.preventDefault();
    if (!input.trim() || isProcessing) return;

    // Add user message
    const userMsg = {
      id: Date.now(),
      text: input,
      isUser: true,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    
    setMessages(prev => [...prev, userMsg]);
    const userInput = input; // Capture before clearing
    setInput('');
    setIsProcessing(true);

    try {
      const apiMessages = [
        { role: 'system', content: 'You are Nova, an empathetic and supportive AI companion. Keep your responses concise (1-3 sentences), warm, and helpful. You are a conversational partner for mental support.' }
      ];
      
      messages.forEach(m => {
        apiMessages.push({ role: m.isUser ? 'user' : 'assistant', content: m.text });
      });
      apiMessages.push({ role: 'user', content: userInput });

      const responseText = await callDeepSeek(apiMessages);

      const aiMsg = {
        id: Date.now() + 1,
        text: responseText,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, aiMsg]);
      
      try {
        if (audioRef.current) audioRef.current.pause();
        const audioUrl = await generateSpeechUrl(aiMsg.text, 'en');
        const audio = new Audio(audioUrl);
        audioRef.current = audio;
        await audio.play();
      } catch (err) {
        const utterance = new SpeechSynthesisUtterance(aiMsg.text);
        utterance.rate = 0.9;
        window.speechSynthesis.speak(utterance);
      }
    } catch (error) {
      const errorMsg = {
        id: Date.now() + 1,
        text: "⚠️ " + error.message,
        isUser: false,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, errorMsg]);
    } finally {
      setIsProcessing(false);
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      // Simulate listening
      setTimeout(() => {
        setIsRecording(false);
        setInput("I've been feeling a bit overwhelmed lately.");
      }, 3000);
    }
  };

  return (
    <div className="animated-gradient-bg" style={{ minHeight: 'calc(100vh - 72px)', padding: '2rem 1.5rem', position: 'relative', overflow: 'hidden' }}>
      {/* Decorative Bubbles */}
      <div className="floating-bubble" style={{ width: '400px', height: '400px', top: '10%', left: '-10%', animationDelay: '0.5s', background: 'linear-gradient(135deg, rgba(244, 114, 182, 0.15) 0%, rgba(251, 146, 60, 0.15) 100%)' }}></div>
      <div className="floating-bubble" style={{ width: '300px', height: '300px', bottom: '-5%', right: '-5%', animationDelay: '2.5s', background: 'linear-gradient(135deg, rgba(167, 139, 250, 0.15) 0%, rgba(139, 92, 246, 0.15) 100%)' }}></div>

      <div style={{ maxWidth: '600px', margin: '0 auto', position: 'relative', zIndex: 1 }}>
        
        {/* Back Button */}
        <div style={{ marginBottom: '2rem' }}>
          <Link to="/" style={{ textDecoration: 'none', color: '#4F46E5', display: 'flex', alignItems: 'center', gap: '8px', fontWeight: '500' }}>
            <span style={{ fontSize: '1.25rem' }}>←</span>
            Back to Home
          </Link>
        </div>

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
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
            margin: '0 auto 1rem',
            boxShadow: '0 8px 24px rgba(79, 70, 229, 0.15)',
          }}>🧠</div>
          <h1 className="page-title" style={{ marginBottom: '0.25rem', background: 'linear-gradient(to right, #1E293B, #4F46E5)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Talk & Heal</h1>
          <p className="page-subtitle">A calm, safe space to share your thoughts.</p>
        </div>

        {/* Chat Area */}
        <div className="card-cool" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '600px', background: 'rgba(255, 255, 255, 0.75)' }}>
          
          {/* Top Companion Status */}
          <div style={{ background: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(10px)', padding: '1rem 1.5rem', borderBottom: '1px solid rgba(226, 232, 240, 0.6)', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div className="pulse-avatar" style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, #A78BFA, #F472B6)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.2rem', boxShadow: '0 4px 10px rgba(167, 139, 250, 0.3)' }}>
              ✨
            </div>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 600, color: '#0F172A' }}>Nova</h3>
              <p style={{ margin: 0, fontSize: '0.8rem', color: '#10B981', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: 500 }}>
                <span style={{ width: '6px', height: '6px', background: '#10B981', borderRadius: '50%' }}></span>
                Online and listening
              </p>
            </div>
          </div>

          {/* Output / Messages */}
          <div className="chat-container">
            {messages.map(msg => (
              <ChatBubble key={msg.id} message={msg.text} isUser={msg.isUser} timestamp={msg.timestamp} />
            ))}
            {isRecording && (
              <div style={{ display: 'flex', justifyContent: 'center', padding: '1rem' }}>
                <span style={{ fontSize: '0.875rem', color: '#4F46E5', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span className="mic-recording" style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#4F46E5' }}></span>
                  Listening...
                </span>
              </div>
            )}
            
            {isProcessing && (
              <div style={{ display: 'flex', gap: '8px', marginBottom: '1rem' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', background: '#EEF2FF', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1rem', border: '1px solid #E2E8F0' }}>🧠</div>
                <div className="chat-bubble-ai" style={{ width: '60px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontSize: '1.2rem', animation: 'spin-slow 2s linear infinite' }}>⟳</span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          {/* Quick Actions */}
          <div style={{ padding: '0.75rem 1.5rem', display: 'flex', gap: '8px', overflowX: 'auto', scrollbarWidth: 'none', background: 'rgba(248, 250, 252, 0.5)' }}>
            {["I'm feeling anxious", "Just listen to me", "I need advice", "I had a bad day"].map(chip => (
              <button key={chip} type="button" onClick={() => setInput(chip)} className="chip-btn" style={{ fontSize: '0.8rem', padding: '6px 12px' }}>
                {chip}
              </button>
            ))}
          </div>

          {/* Input Area */}
          <div style={{
            padding: '1rem 1.5rem',
            background: '#F8FAFC',
            borderTop: '1px solid #E2E8F0',
          }}>
            <form onSubmit={handleSend} style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
              <button
                type="button"
                onClick={toggleRecording}
                className={`btn-icon ${isRecording ? 'active mic-recording' : ''}`}
                style={{ flexShrink: 0, borderRadius: '50%' }}
                title={isRecording ? 'Stop listening' : 'Start speaking'}
              >
                🎙️
              </button>
              
              <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Type your message..."
                className="input-field"
                style={{ borderRadius: '24px', padding: '12px 20px' }}
              />

              <button
                type="submit"
                className="btn-primary"
                style={{ padding: '0', width: '48px', height: '48px', borderRadius: '50%', flexShrink: 0, justifyContent: 'center' }}
                disabled={!input.trim() || isRecording}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path d="M18 2L2 9l5.5 3L14 7l-5 6v5l3-3.5 4-5z" fill="white" />
                </svg>
              </button>
            </form>
          </div>
        </div>

      </div>
    </div>
  );
}
