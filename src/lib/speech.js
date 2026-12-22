/**
 * Motor de voz en español (es-ES) mediante Web Speech API.
 * Anuncia el nombre del ejercicio, cambios de lado bilaterales y avisos posturales.
 */

export function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function getSpanishVoice() {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;
  return (
    voices.find((v) => v.lang === 'es-ES' && v.localService) ||
    voices.find((v) => v.lang === 'es-ES') ||
    voices.find((v) => v.lang.toLowerCase().startsWith('es')) ||
    null
  );
}

export function stopSpeaking() {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignorar en navegadores restringidos
  }
}

export function speakSpanish(text, { enabled = true, volume = 0.85, rate = 1.0 } = {}) {
  if (!enabled || !text || !isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'es-ES';
    utterance.volume = Math.max(0, Math.min(1, volume));
    utterance.rate = Math.max(0.75, Math.min(1.25, rate));
    const voice = getSpanishVoice();
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Fallback silencioso
  }
}
