import React, { useRef, useState } from 'react';

export default function UploadBox({ onFileSelect, preview }) {
  const inputRef = useRef(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) {
      onFileSelect(file);
    }
  };

  const handleChange = (e) => {
    const file = e.target.files?.[0];
    if (file) onFileSelect(file);
  };

  return (
    <div>
      <div
        className={`upload-box ${isDragging ? 'drag-over' : ''}`}
        onClick={() => inputRef.current.click()}
        onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        style={{
          minHeight: '180px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '12px',
          padding: '2rem',
          textAlign: 'center',
        }}
      >
        {preview ? (
          <img
            src={preview}
            alt="Uploaded preview"
            style={{
              maxHeight: '240px',
              maxWidth: '100%',
              borderRadius: '12px',
              objectFit: 'contain',
            }}
          />
        ) : (
          <>
            <div style={{
              width: '56px',
              height: '56px',
              borderRadius: '14px',
              background: '#EEF2FF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
            }}>🖼️</div>
            <div>
              <p style={{ fontWeight: '600', color: '#0F172A', marginBottom: '4px' }}>
                Drop your image here
              </p>
              <p style={{ fontSize: '0.85rem', color: '#94A3B8' }}>
                or <span style={{ color: '#4F46E5', fontWeight: '600' }}>click to browse</span> · PNG, JPG, WEBP
              </p>
            </div>
          </>
        )}
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          style={{ display: 'none' }}
          onChange={handleChange}
        />
      </div>

      {preview && (
        <button
          onClick={(e) => { e.stopPropagation(); onFileSelect(null); }}
          style={{
            marginTop: '10px',
            padding: '6px 14px',
            borderRadius: '8px',
            border: '1.5px solid #E2E8F0',
            background: 'white',
            fontSize: '0.8rem',
            color: '#475569',
            cursor: 'pointer',
            fontWeight: '500',
          }}
        >
          Remove image
        </button>
      )}
    </div>
  );
}
