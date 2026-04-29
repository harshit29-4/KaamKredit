import { useUser } from '../context/UserContext';
import strings from './strings';

/**
 * Translation hook.
 * Returns a function t(key, params?) that resolves the string
 * for the current language. Falls back to English if not found.
 *
 * Usage:
 *   const t = useT();
 *   t('proceed')             → "Continue →" or "आगे बढ़ें →"
 *   t('namaste', { name })   → "Hi, Raju" or "नमस्ते, Raju"
 */
export function useT() {
  const { language } = useUser();

  // Hindi → 'hindi', English → 'english'
  // Tamil/Telugu/Kannada/Marathi → fallback to 'english'
  const lang =
    language === 'hindi' ? 'hindi' : 'english';

  return function t(key, params) {
    const entry = strings[key];
    if (!entry) return key; // missing key → show key name

    let text = entry[lang] ?? entry['english'] ?? key;

    // Replace {param} placeholders
    if (params) {
      Object.entries(params).forEach(([k, v]) => {
        text = text.replace(new RegExp(`\\{${k}\\}`, 'g'), String(v));
      });
    }

    return text;
  };
}

/**
 * Hook that returns a pickText(obj) helper.
 * Resolves language from engine objects that have:
 *   - text (Hindi/Hinglish default) + textEn (English)
 *   - text (English) + textHi (Hindi)
 *
 * For Hindi: prefers textHi > text
 * For English: prefers textEn > text
 */
export function useLang() {
  const { language } = useUser();
  const isHindi = language === 'hindi';

  function pickText(obj) {
    if (!obj) return '';
    if (isHindi) return obj.textHi ?? obj.text ?? '';
    return obj.textEn ?? obj.text ?? '';
  }

  return { isHindi, pickText };
}

export default useT;

