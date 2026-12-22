/**
 * Motor de audio sintético con Web Audio API (sin archivos externos).
 * Soporta perfiles:
 * - 'gym': Clásico gimnasio (pitidos nítidos y chicharra electrónica)
 * - 'boxing': Campana de boxeo (síntesis metálica inarmónica resonante)
 * - 'mute': Silenciar
 */

let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const AudioContextClass = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextClass) return null;
  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone({ freq, duration, type = 'sine', volume = 0.5, delay = 0, attack = 0.01 }) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(Math.max(0.001, volume), now + attack);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/**
 * Campana de boxeo sintetizada con parciales metálicos inarmónicos.
 */
function playBoxingBell(volume = 0.7, strikes = 1) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const partials = [
    { freq: 880, amp: 0.55, decay: 1.35 },
    { freq: 1318, amp: 0.35, decay: 1.1 },
    { freq: 1765, amp: 0.28, decay: 0.9 },
    { freq: 2489, amp: 0.18, decay: 0.65 },
    { freq: 3120, amp: 0.12, decay: 0.45 }
  ];

  for (let s = 0; s < strikes; s += 1) {
    const startOffset = s * 0.28;
    for (const p of partials) {
      playTone({
        freq: p.freq,
        duration: p.decay,
        type: 'sine',
        volume: Math.min(0.85, volume * p.amp),
        delay: startOffset,
        attack: 0.004
      });
    }
  }
}

/**
 * Chicharra clásica de gimnasio (doble oscilador diente de sierra/cuadrada filtrada).
 */
function playGymBuzzer(volume = 0.65, duration = 0.48, baseFreq = 520) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc1.type = 'sawtooth';
  osc2.type = 'square';
  osc1.frequency.setValueAtTime(baseFreq, now);
  osc2.frequency.setValueAtTime(baseFreq * 1.015, now);

  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1600, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.linearRampToValueAtTime(volume * 0.4, now + 0.015);
  gain.gain.setValueAtTime(volume * 0.38, now + duration - 0.06);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc1.connect(filter);
  osc2.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc1.start(now);
  osc2.start(now);
  osc1.stop(now + duration + 0.03);
  osc2.stop(now + duration + 0.03);
}

export function playCountdownBeep(secondsLeft, profile = 'gym', volume = 0.7) {
  if (profile === 'mute' || volume <= 0) return;
  const freqMap = { 3: 660, 2: 740, 1: 880 };
  const freq = freqMap[secondsLeft] || 700;
  playTone({
    freq,
    duration: 0.14,
    type: profile === 'boxing' ? 'triangle' : 'sine',
    volume: volume * 0.55
  });
}

export function playStartCue(profile = 'gym', volume = 0.7) {
  if (profile === 'mute' || volume <= 0) return;
  if (profile === 'boxing') {
    playBoxingBell(volume, 1);
  } else {
    playTone({ freq: 880, duration: 0.14, type: 'triangle', volume: volume * 0.6, delay: 0 });
    playTone({ freq: 1174.66, duration: 0.28, type: 'triangle', volume: volume * 0.7, delay: 0.14 });
  }
}

export function playEndCue(profile = 'gym', volume = 0.7) {
  if (profile === 'mute' || volume <= 0) return;
  if (profile === 'boxing') {
    playBoxingBell(volume, 2);
  } else {
    playGymBuzzer(volume, 0.5, 440);
  }
}

export function playSideSwitchCue(profile = 'gym', volume = 0.7) {
  if (profile === 'mute' || volume <= 0) return;
  playTone({ freq: 587.33, duration: 0.16, type: 'sine', volume: volume * 0.55, delay: 0 });
  playTone({ freq: 880, duration: 0.22, type: 'sine', volume: volume * 0.65, delay: 0.18 });
}

export function playSessionCompleteFanfare(profile = 'gym', volume = 0.7) {
  if (profile === 'mute' || volume <= 0) return;
  if (profile === 'boxing') {
    playBoxingBell(volume, 3);
    return;
  }
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((freq, i) => {
    playTone({
      freq,
      duration: i === notes.length - 1 ? 0.55 : 0.18,
      type: 'triangle',
      volume: volume * 0.6,
      delay: i * 0.12
    });
  });
}

export function testAudioProfile(profile = 'gym', volume = 0.7) {
  if (profile === 'mute') return;
  playCountdownBeep(3, profile, volume);
  setTimeout(() => playCountdownBeep(2, profile, volume), 260);
  setTimeout(() => playCountdownBeep(1, profile, volume), 520);
  setTimeout(() => playStartCue(profile, volume), 820);
}
