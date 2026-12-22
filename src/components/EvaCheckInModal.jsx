import React, { useState } from 'react';
import { Activity, AlertOctagon, CheckCircle2, ShieldAlert, X } from 'lucide-react';
import { evaluateEva } from '../lib/progression.js';

/**
 * Modal / Tarjeta de Check-in de dolor EVA (0-10) para cadera derecha y rodilla derecha.
 * Semáforo clínico automático: 0-3 verde, 4-5 ámbar, 6-10 rojo.
 */
export default function EvaCheckInModal({
  mode = 'pre', // 'pre' | 'post'
  initialHip = 2,
  initialKnee = 2,
  onConfirm,
  onCancel,
  allowContinueOnRed = false
}) {
  const [hip, setHip] = useState(initialHip);
  const [knee, setKnee] = useState(initialKnee);
  const [notes, setNotes] = useState('');

  const result = evaluateEva(hip, knee);

  const badgeStyles = {
    green: 'border-emerald-500/40 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300',
    amber: 'border-amber-500/40 bg-amber-500/15 text-amber-800 dark:text-amber-300',
    red: 'border-red-500/50 bg-red-500/15 text-red-800 dark:text-red-300'
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="eva-modal-title"
    >
      <div className="glass-panel relative w-full max-w-lg p-5 sm:p-6">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            aria-label="Cerrar evaluación EVA"
            className="absolute right-4 top-4 rounded-xl p-2 text-slate-500 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-700/70"
          >
            <X className="h-5 w-5" />
          </button>
        )}

        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-blue-500 text-white shadow-glow-emerald">
            <Activity className="h-6 w-6" />
          </div>
          <div>
            <h2 id="eva-modal-title" className="font-display text-xl font-bold">
              {mode === 'pre' ? 'Check-in EVA Pre-Sesión' : 'Registro EVA Post-Sesión'}
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-400">
              Evalúa tus molestias actuales (0 = sin dolor · 10 = dolor máximo)
            </p>
          </div>
        </div>

        <div className="mt-5 space-y-5">
          {/* Cadera derecha */}
          <div className="rounded-2xl border border-slate-200/80 bg-slate-100/70 p-4 dark:border-slate-700/70 dark:bg-slate-800/60">
            <div className="flex items-center justify-between">
              <label htmlFor="eva-hip-slider" className="text-sm font-semibold">
                Cadera derecha
              </label>
              <span className="font-display text-2xl font-bold text-emerald-500">{hip} / 10</span>
            </div>
            <input
              id="eva-hip-slider"
              type="range"
              min="0"
              max="10"
              step="1"
              value={hip}
              onChange={(e) => setHip(Number(e.target.value))}
              className="mt-3 h-3 w-full cursor-pointer accent-emerald-500"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>0 · Sin dolor</span>
              <span>4–5 · Moderado</span>
              <span>10 · Agudo</span>
            </div>
          </div>

          {/* Rodilla derecha */}
          <div className="rounded-2xl border border-slate-200/80 bg-slate-100/70 p-4 dark:border-slate-700/70 dark:bg-slate-800/60">
            <div className="flex items-center justify-between">
              <label htmlFor="eva-knee-slider" className="text-sm font-semibold">
                Rodilla derecha
              </label>
              <span className="font-display text-2xl font-bold text-blue-500">{knee} / 10</span>
            </div>
            <input
              id="eva-knee-slider"
              type="range"
              min="0"
              max="10"
              step="1"
              value={knee}
              onChange={(e) => setKnee(Number(e.target.value))}
              className="mt-3 h-3 w-full cursor-pointer accent-blue-500"
            />
            <div className="mt-1 flex justify-between text-[11px] text-slate-500 dark:text-slate-400">
              <span>0 · Sin dolor</span>
              <span>4–5 · Moderado</span>
              <span>10 · Agudo</span>
            </div>
          </div>

          {/* Semáforo clínico en vivo */}
          <div
            role="status"
            aria-live="polite"
            className={`rounded-2xl border p-4 ${badgeStyles[result.level]}`}
          >
            <div className="flex items-start gap-3">
              {result.level === 'green' && <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />}
              {result.level === 'amber' && <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />}
              {result.level === 'red' && <AlertOctagon className="mt-0.5 h-5 w-5 shrink-0" />}
              <div>
                <p className="font-display text-sm font-bold">
                  {result.label} · {result.shortLabel}
                </p>
                <p className="mt-1 text-xs leading-relaxed opacity-95">{result.advice}</p>
              </div>
            </div>
          </div>

          {/* Notas opcionales */}
          <div>
            <label htmlFor="eva-notes" className="block text-xs font-semibold text-slate-600 dark:text-slate-300">
              Sensaciones o notas (opcional)
            </label>
            <input
              id="eva-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Ej. Rigidez matutina leve que cede al mover..."
              className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
          {onCancel && (
            <button type="button" onClick={onCancel} className="btn-secondary">
              Cancelar
            </button>
          )}
          {mode === 'pre' && result.level === 'red' && !allowContinueOnRed ? (
            <button
              type="button"
              onClick={() => onConfirm({ hip, knee, notes, evaResult: result, restToday: true })}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-red-600 px-5 py-3 font-semibold text-white shadow-glow-red transition hover:bg-red-500"
            >
              Registrar EVA y descansar hoy
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onConfirm({ hip, knee, notes, evaResult: result, restToday: false })}
              className="btn-primary"
            >
              {mode === 'pre'
                ? result.level === 'amber'
                  ? 'Iniciar en modo adaptado (-30%)'
                  : 'Comenzar sesión ahora'
                : 'Guardar y finalizar sesión'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
