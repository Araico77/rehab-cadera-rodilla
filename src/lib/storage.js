/**
 * Capa de acceso aislada a localStorage para RehabPro 180.
 * Gestiona progreso diario, días completados, racha, registros de dolor EVA (0-10)
 * pre/post sesión en cadera y rodilla derechas, favoritos, preferencias y exportación/importación JSON.
 */

const STORAGE_KEY = 'rehabpro180_ruben_araico_v1';

export const DEFAULT_STATE = {
  version: 1,
  profile: {
    name: 'Rubén Araico',
    githubUser: 'Araico77',
    age: 50,
    targetSide: 'Cadera y rodilla derechas',
    startDate: new Date().toISOString().slice(0, 10)
  },
  currentDay: 1,
  completedDays: {}, // { [dayNumber]: { date, xpEarned, durationSec, preEva, postEva, mode } }
  evaLogs: [], // [{ id, date, day, phase, preHip, preKnee, postHip, postKnee, recommendation, notes }]
  favorites: [], // [exerciseId]
  gaitCompletedCount: 0,
  totalXp: 0,
  streak: {
    current: 0,
    best: 0,
    lastCompletedDate: null
  },
  preferences: {
    theme: 'light', // 'light' (fondo blanco alto contraste por defecto) | 'dark'
    themeVersion: 2,
    soundProfile: 'gym', // 'gym' | 'boxing' | 'mute'
    volume: 0.75,
    voiceEnabled: true,
    voiceRate: 1.0,
    bilateralOrder: 'right-first', // 'right-first' (Derecha -> 5s -> Izquierda) | 'healthy-first' (Izquierda sana -> 5s -> Derecha)
    reducedMotionOverride: false,
    clinicalNoticeAcknowledged: false
  }
};

function isStorageAvailable() {
  try {
    const testKey = '__rehabpro_storage_test__';
    window.localStorage.setItem(testKey, '1');
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

export function loadAppState() {
  if (typeof window === 'undefined' || !isStorageAvailable()) {
    return structuredClone(DEFAULT_STATE);
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return mergeWithDefaults(parsed);
  } catch {
    return structuredClone(DEFAULT_STATE);
  }
}

export function saveAppState(state) {
  if (typeof window === 'undefined' || !isStorageAvailable()) return false;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function mergeWithDefaults(candidate) {
  if (!candidate || typeof candidate !== 'object') {
    return structuredClone(DEFAULT_STATE);
  }
  const mergedPrefs = {
    ...DEFAULT_STATE.preferences,
    ...(candidate.preferences || {})
  };
  // Migrar usuarios con la preferencia antigua (v1 dark) al nuevo tema blanco por defecto
  if ((candidate.preferences?.themeVersion || 1) < 2) {
    mergedPrefs.theme = 'light';
    mergedPrefs.themeVersion = 2;
  }

  return {
    ...structuredClone(DEFAULT_STATE),
    ...candidate,
    profile: {
      ...DEFAULT_STATE.profile,
      ...(candidate.profile || {})
    },
    streak: {
      ...DEFAULT_STATE.streak,
      ...(candidate.streak || {})
    },
    preferences: mergedPrefs,
    completedDays:
      candidate.completedDays && typeof candidate.completedDays === 'object'
        ? candidate.completedDays
        : {},
    evaLogs: Array.isArray(candidate.evaLogs) ? candidate.evaLogs : [],
    favorites: Array.isArray(candidate.favorites) ? candidate.favorites : []
  };
}

export function exportProgressToJson(state) {
  const payload = {
    app: 'RehabPro 180',
    exportedAt: new Date().toISOString(),
    data: state
  };
  return JSON.stringify(payload, null, 2);
}

export function importProgressFromJson(jsonText) {
  try {
    const parsed = JSON.parse(jsonText);
    const candidate = parsed?.data && typeof parsed.data === 'object' ? parsed.data : parsed;
    if (!candidate || typeof candidate !== 'object' || typeof candidate.currentDay !== 'number') {
      return { ok: false, error: 'El archivo JSON no tiene un formato válido de RehabPro 180.' };
    }
    const merged = mergeWithDefaults(candidate);
    saveAppState(merged);
    return { ok: true, state: merged };
  } catch {
    return { ok: false, error: 'No se pudo leer el archivo JSON. Verifica que no esté corrupto.' };
  }
}

export function resetAppState() {
  const fresh = structuredClone(DEFAULT_STATE);
  saveAppState(fresh);
  return fresh;
}
