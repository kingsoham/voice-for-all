import React from 'react';

export default function ChatBubble({ message, isUser, timestamp }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: isUser ? 'row-reverse' : 'row',
      alignItems: 'flex-end',
      gap: '10px',
      marginBottom: '1rem',
    }}>
      {/* Avatar */}
      {!isUser && (
        <div style={{
          width: '32px',
          height: '32px',
          borderRadius: '50%',
          background: '#EEF2FF',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '1rem',
          flexShrink: 0,
          border: '1px solid #E2E8F0',
        }}>🧠</div>
      )}

      {/* Bubble */}
      <div style={{ maxWidth: '75%' }}>
        <div className={isUser ? 'chat-bubble-user' : 'chat-bubble-ai'}>
          {message}
        </div>
        {timestamp && (
          <p style={{
            fontSize: '0.7rem',
            color: '#94A3B8',
            marginTop: '4px',
            textAlign: isUser ? 'right' : 'left',
          }}>
            {timestamp}
          </p>
        )}
      </div>
    </div>
  );
}
