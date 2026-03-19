// TTS Utility — wraps Web Speech API
// For production: replace speak() with Murf API call

export function speakText(text, lang = 'en-US', rate = 1, pitch = 1) {
  return new Promise((resolve, reject) => {
    if (!window.speechSynthesis) {
      reject(new Error('Speech synthesis not supported'));
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate;
    utterance.pitch = pitch;

    // Load voices (may be async on some browsers)
    const setVoiceAndSpeak = () => {
      const voices = window.speechSynthesis.getVoices();
      const code = lang.split('-')[0];
      const match = voices.find(v => v.lang.startsWith(code));
      if (match) utterance.voice = match;
      utterance.onend = () => resolve();
      utterance.onerror = (e) => reject(e);
      window.speechSynthesis.speak(utterance);
    };

    if (window.speechSynthesis.getVoices().length > 0) {
      setVoiceAndSpeak();
    } else {
      window.speechSynthesis.onvoiceschanged = setVoiceAndSpeak;
    }
  });
}

export function stopSpeech() {
  window.speechSynthesis?.cancel();
}

// Language code map for TTS
export const LANG_TTS_MAP = {
  'en': 'en-US',
  'hi': 'hi-IN',
  'mr': 'mr-IN',
  'es': 'es-ES',
  'fr': 'fr-FR',
  'de': 'de-DE',
  'ja': 'ja-JP',
  'zh': 'zh-CN',
};
