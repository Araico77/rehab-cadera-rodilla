/**
 * Capa de acceso aislada a localStorage para RehabPro 180.
 * Gestiona progreso diario, días completados, racha, registros de dolor EVA (0-10)
 * pre/post sesión en cadera y rodilla derechas, favoritos, preferencias y
 * copia de seguridad / recuperación en JSON con previsualización y deshacer.
 */

const STORAGE_KEY = 'rehabpro180_ruben_araico_v1';
const SNAPSHOT_KEY = 'rehabpro180_pre_restore_snapshot_v1';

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
  completedDays: {},
  evaLogs: [],
  favorites: [],
  gaitCompletedCount: 0,
  totalXp: 0,
  lastBackupAt: null,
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
    bilateralOrder: 'right-first', // 'right-first' | 'healthy-first'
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
  const exportedAt = new Date().toISOString();
  const payload = {
    app: 'RehabPro 180',
    schemaVersion: 1,
    exportedAt,
    summary: {
      user: state.profile?.name || 'Rubén Araico',
      currentDay: state.currentDay,
      completedDaysCount: Object.keys(state.completedDays || {}).length,
      evaLogsCount: (state.evaLogs || []).length,
      favoritesCount: (state.favorites || []).length,
      totalXp: state.totalXp || 0,
      bestStreak: state.streak?.best || 0
    },
    data: {
      ...state,
      lastBackupAt: exportedAt
    }
  };
  return {
    exportedAt,
    json: JSON.stringify(payload, null, 2)
  };
}

/**
 * Valida y previsualiza una copia de seguridad JSON sin sobrescribir aún el progreso actual.
 */
export function inspectProgressBackup(jsonText) {
  try {
    const parsed = JSON.parse(jsonText);
    const candidate = parsed?.data && typeof parsed.data === 'object' ? parsed.data : parsed;
    if (!candidate || typeof candidate !== 'object' || typeof candidate.currentDay !== 'number') {
      return {
        ok: false,
        error: 'El archivo no corresponde a una copia de seguridad válida de RehabPro 180.'
      };
    }

    const normalized = mergeWithDefaults(candidate);
    return {
      ok: true,
      exportedAt: parsed?.exportedAt || normalized.lastBackupAt || null,
      summary: {
        user: normalized.profile?.name || 'Rubén Araico',
        currentDay: normalized.currentDay,
        completedDaysCount: Object.keys(normalized.completedDays || {}).length,
        evaLogsCount: normalized.evaLogs.length,
        favoritesCount: normalized.favorites.length,
        totalXp: normalized.totalXp || 0,
        currentStreak: normalized.streak?.current || 0,
        bestStreak: normalized.streak?.best || 0
      },
      state: normalized
    };
  } catch {
    return {
      ok: false,
      error: 'No se pudo leer el JSON. Comprueba que el archivo o texto pegado esté completo y sin errores.'
    };
  }
}

/**
 * Guarda una instantánea de seguridad previa a la restauración para permitir deshacer si fue un error.
 */
export function savePreRestoreSnapshot(currentState) {
  if (typeof window === 'undefined' || !isStorageAvailable()) return;
  try {
    window.localStorage.setItem(
      SNAPSHOT_KEY,
      JSON.stringify({ savedAt: new Date().toISOString(), data: currentState })
    );
  } catch {
    // Ignorar
  }
}

export function loadPreRestoreSnapshot() {
  if (typeof window === 'undefined' || !isStorageAvailable()) return null;
  try {
    const raw = window.localStorage.getItem(SNAPSHOT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed?.data) return null;
    return {
      savedAt: parsed.savedAt,
      state: mergeWithDefaults(parsed.data)
    };
  } catch {
    return null;
  }
}

export function clearPreRestoreSnapshot() {
  if (typeof window === 'undefined' || !isStorageAvailable()) return;
  try {
    window.localStorage.removeItem(SNAPSHOT_KEY);
  } catch {
    // Ignorar
  }
}

export function importProgressFromJson(jsonText, currentStateForRollback = null) {
  const inspected = inspectProgressBackup(jsonText);
  if (!inspected.ok) return inspected;

  if (currentStateForRollback) {
    savePreRestoreSnapshot(currentStateForRollback);
  }

  saveAppState(inspected.state);
  return inspected;
}

export function resetAppState() {
  const fresh = structuredClone(DEFAULT_STATE);
  saveAppState(fresh);
  return fresh;
}
