import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  clearPreRestoreSnapshot,
  exportProgressToJson,
  importProgressFromJson,
  inspectProgressBackup,
  loadAppState,
  loadPreRestoreSnapshot,
  resetAppState,
  saveAppState
} from '../lib/storage.js';
import { calculateUpdatedStreak, evaluateEva } from '../lib/progression.js';
import { TOTAL_DAYS } from '../data/plan.js';

const AppStateContext = createContext(null);

export function AppStateProvider({ children }) {
  const [state, setState] = useState(() => loadAppState());

  // Persistencia automática en cada cambio de estado
  useEffect(() => {
    saveAppState(state);
  }, [state]);

  // Sincronización del tema oscuro/claro en <html>
  useEffect(() => {
    const root = document.documentElement;
    if (state.preferences.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state.preferences.theme]);

  const updatePreferences = useCallback((patch) => {
    setState((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        ...patch
      }
    }));
  }, []);

  const setCurrentDay = useCallback((day) => {
    const clamped = Math.max(1, Math.min(TOTAL_DAYS, Number(day) || 1));
    setState((prev) => ({ ...prev, currentDay: clamped }));
  }, []);

  const toggleFavorite = useCallback((exerciseId) => {
    setState((prev) => {
      const exists = prev.favorites.includes(exerciseId);
      const favorites = exists
        ? prev.favorites.filter((id) => id !== exerciseId)
        : [...prev.favorites, exerciseId];
      return { ...prev, favorites };
    });
  }, []);

  const logSessionCompletion = useCallback(
    ({ day, phase, xpEarned = 120, durationSec = 0, preEva, postEva, notes = '', isGaitRoutine = false }) => {
      const todayIso = new Date().toISOString().slice(0, 10);
      const evalResult = evaluateEva(postEva?.hip ?? preEva?.hip ?? 0, postEva?.knee ?? preEva?.knee ?? 0);

      setState((prev) => {
        const nextStreak = calculateUpdatedStreak(prev.streak, todayIso);
        const completedDays = { ...prev.completedDays };

        if (!isGaitRoutine && day) {
          completedDays[day] = {
            date: todayIso,
            xpEarned,
            durationSec,
            preEva,
            postEva,
            recommendation: evalResult.shortLabel
          };
        }

        const evaEntry = {
          id: `eva-${Date.now()}`,
          date: todayIso,
          day: isGaitRoutine ? prev.currentDay : day,
          phase,
          preHip: preEva?.hip ?? 0,
          preKnee: preEva?.knee ?? 0,
          postHip: postEva?.hip ?? preEva?.hip ?? 0,
          postKnee: postEva?.knee ?? preEva?.knee ?? 0,
          recommendation: evalResult.shortLabel,
          notes,
          isGaitRoutine
        };

        const shouldAdvanceDay =
          !isGaitRoutine && day === prev.currentDay && prev.currentDay < TOTAL_DAYS && evalResult.level !== 'red';

        return {
          ...prev,
          currentDay: shouldAdvanceDay ? prev.currentDay + 1 : prev.currentDay,
          completedDays,
          evaLogs: [...prev.evaLogs, evaEntry],
          gaitCompletedCount: isGaitRoutine ? (prev.gaitCompletedCount || 0) + 1 : prev.gaitCompletedCount || 0,
          totalXp: (prev.totalXp || 0) + xpEarned,
          streak: nextStreak
        };
      });
    },
    []
  );

  const recordStandAloneEva = useCallback(({ day, phase, hip, knee, notes = '' }) => {
    const todayIso = new Date().toISOString().slice(0, 10);
    const evalResult = evaluateEva(hip, knee);
    setState((prev) => ({
      ...prev,
      evaLogs: [
        ...prev.evaLogs,
        {
          id: `eva-${Date.now()}`,
          date: todayIso,
          day: day || prev.currentDay,
          phase: phase || 1,
          preHip: hip,
          preKnee: knee,
          postHip: hip,
          postKnee: knee,
          recommendation: evalResult.shortLabel,
          notes
        }
      ]
    }));
  }, []);

  const exportJson = useCallback(() => {
    const { json, exportedAt } = exportProgressToJson(state);
    setState((prev) => ({ ...prev, lastBackupAt: exportedAt }));
    return json;
  }, [state]);

  const previewBackup = useCallback((jsonText) => inspectProgressBackup(jsonText), []);

  const importJson = useCallback(
    (jsonText) => {
      const res = importProgressFromJson(jsonText, state);
      if (res.ok) {
        setState(res.state);
      }
      return res;
    },
    [state]
  );

  const undoLastRestore = useCallback(() => {
    const snap = loadPreRestoreSnapshot();
    if (!snap) return { ok: false, error: 'No hay punto de restauración previo disponible.' };
    saveAppState(snap.state);
    setState(snap.state);
    clearPreRestoreSnapshot();
    return { ok: true, savedAt: snap.savedAt };
  }, []);

  const hasRestoreSnapshot = useCallback(() => Boolean(loadPreRestoreSnapshot()), []);

  const resetAll = useCallback(() => {
    const fresh = resetAppState();
    setState(fresh);
  }, []);

  return React.createElement(
    AppStateContext.Provider,
    {
      value: {
        state,
        updatePreferences,
        setCurrentDay,
        toggleFavorite,
        logSessionCompletion,
        recordStandAloneEva,
        exportJson,
        previewBackup,
        importJson,
        undoLastRestore,
        hasRestoreSnapshot,
        resetAll
      }
    },
    children
  );
}

export function useAppState() {
  const ctx = useContext(AppStateContext);
  if (!ctx) throw new Error('useAppState debe usarse dentro de AppStateProvider');
  return ctx;
}
