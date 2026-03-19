// src/utils/murfApi.js

const MURF_API_KEY = "ap2_48d58398-04c6-4a28-87b6-bac493cdfb24";

// Simple mapping to default voices by language prefix
const VOICE_MAP = {
  'en': 'en-US-natalie',
  'hi': 'hi-IN-aakanksha',
  'es': 'es-ES-alvaro',
  'fr': 'fr-FR-camille',
};

export async function generateSpeechUrl(text, langCode = 'en') {
  const prefix = langCode.split('-')[0].toLowerCase();
  const voiceId = VOICE_MAP[prefix] || 'en-US-natalie';

  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'api-key': MURF_API_KEY
    },
    body: JSON.stringify({
      voiceId: voiceId,
      style: "Conversational",
      text: text,
      rate: 0,
      pitch: 0,
      sampleRate: 48000,
      format: "MP3",
      channelType: "MONO"
    })
  };

  try {
    const res = await fetch('https://api.murf.ai/v1/speech/generate', options);
    const data = await res.json();
    if (!res.ok) {
      throw new Error(data.message || `Murf API Error: ${res.status}`);
    }
    // Murf returns an audioFile pointing to a URL usually
    if (data.audioFile) return data.audioFile;
    if (data.url) return data.url;
    if (data.audioUrl) return data.audioUrl;
    
    throw new Error('No audio URL found in response');
  } catch (err) {
    console.warn("Murf API generation failed, falling back to Web Speech:", err);
    throw err;
  }
}
