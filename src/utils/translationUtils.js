// Mock Translation Utility
// For production: replace translateText() with a real API call (e.g. LibreTranslate, DeepL, Google Translate)

const mockTranslations = {
  hi: {
    'Hello': 'नमस्ते',
    'How are you?': 'आप कैसे हैं?',
    'Good morning': 'सुप्रभात',
    'Thank you': 'धन्यवाद',
    'I love you': 'मैं तुमसे प्यार करता हूँ',
  },
  mr: {
    'Hello': 'नमस्कार',
    'How are you?': 'तुम्ही कसे आहात?',
    'Good morning': 'शुभ प्रभात',
    'Thank you': 'धन्यवाद',
    'I love you': 'मी तुझ्यावर प्रेम करतो',
  },
};

const langNames = {
  en: 'English',
  hi: 'Hindi (हिंदी)',
  mr: 'Marathi (मराठी)',
  es: 'Spanish (Español)',
  fr: 'French (Français)',
  de: 'German (Deutsch)',
  ja: 'Japanese (日本語)',
  zh: 'Chinese (中文)',
};

/**
 * Translate text to target language.
 * Returns a mock translation for demo; replaces placeholder [TRANSLATED] prefix for other content.
 */
export async function translateText(text, targetLang) {
  // Simulate network delay
  await new Promise(r => setTimeout(r, 800));

  if (targetLang === 'en') return text;

  // Check mock dictionary
  const dict = mockTranslations[targetLang];
  if (dict && dict[text]) return dict[text];

  // Fallback: prefix to show translation "happened"
  const prefixes = {
    hi: `[हिंदी अनुवाद]: ${text}`,
    mr: `[मराठी भाषांतर]: ${text}`,
    es: `[Traducción ES]: ${text}`,
    fr: `[Traduction FR]: ${text}`,
    de: `[Übersetzung DE]: ${text}`,
    ja: `[日本語翻訳]: ${text}`,
    zh: `[中文翻译]: ${text}`,
  };
  return prefixes[targetLang] || text;
}

export const SUPPORTED_LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'hi', label: 'Hindi', flag: '🇮🇳', native: 'हिंदी' },
  { code: 'mr', label: 'Marathi', flag: '🇮🇳', native: 'मराठी' },
  { code: 'es', label: 'Spanish', flag: '🇪🇸', native: 'Español' },
  { code: 'fr', label: 'French', flag: '🇫🇷', native: 'Français' },
  { code: 'de', label: 'German', flag: '🇩🇪', native: 'Deutsch' },
  { code: 'ja', label: 'Japanese', flag: '🇯🇵', native: '日本語' },
  { code: 'zh', label: 'Chinese', flag: '🇨🇳', native: '中文' },
];

export { langNames };
