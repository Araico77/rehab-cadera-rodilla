import React, { useMemo } from 'react';
import {
  AlertTriangle,
  BatteryCharging,
  CheckCircle2,
  Dumbbell,
  Play,
  ShieldCheck,
  Zap
} from 'lucide-react';
import { useAppState } from '../hooks/useAppState.js';
import { getPhaseForDay } from '../data/plan.js';
import { evaluateWeeklyProgression } from '../lib/progression.js';
import { generateSmartWeeklyPlan } from '../lib/planner.js';

/**
 * Panel "Balance Muscular y Rotación Inteligente" (ACSM 2026).
 * Muestra volumen semanal por los 9 grupos musculares, avisa en ámbar si algún grupo queda < 2 sesiones,
 * destaca el 40–50 % de prioridad en cadera/rodilla derechas, semana de descarga cada 4 semanas y
 * permite iniciar cualquiera de las 5 sesiones A–E directamente en el Entrenador en Vivo.
 */
export default function MuscleBalancePanel({ onLaunchWeeklySession }) {
  const { state } = useAppState();
  const currentWeek = Math.max(1, Math.ceil(state.currentDay / 7));
  const currentPhase = getPhaseForDay(state.currentDay);
  const progression = evaluateWeeklyProgression(state.evaLogs);

  const plan = useMemo(
    () =>
      generateSmartWeeklyPlan({
        weekNumber: currentWeek,
        phase: currentPhase,
        weeklyAvgEva: progression.weeklyAvgEva
      }),
    [currentWeek, currentPhase, progression.weeklyAvgEva]
  );

  return (
    <section className="glass-panel space-y-5 p-5 sm:p-6">
      {/* Cabecera */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
            <Dumbbell className="h-4 w-4" /> Rotación inteligente ACSM (sin atrofia · 48 h entre grupos)
          </p>
          <h2 className="mt-1 font-display text-xl font-extrabold text-slate-950 dark:text-white sm:text-2xl">
            Balance Muscular · Semana {plan.weekNumber}
          </h2>
          <p className="mt-0.5 text-xs font-medium text-slate-700 dark:text-slate-300">
            Todos los grupos principales ≥ 2 días/semana (RPE 6–8) asegurando prioridad en cadera y rodilla derechas.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 text-xs font-bold">
          <span className="inline-flex items-center gap-1 rounded-xl border border-emerald-700/40 bg-emerald-50 px-3 py-1.5 text-emerald-950 dark:bg-emerald-500/15 dark:text-emerald-300">
            <ShieldCheck className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
            Prioridad cadera/rodilla der.: {plan.rightPriorityPct}%
          </span>

          {plan.isDeload && (
            <span className="inline-flex items-center gap-1 rounded-xl border border-amber-600/50 bg-amber-50 px-3 py-1.5 text-amber-950 dark:bg-amber-500/20 dark:text-amber-300">
              <BatteryCharging className="h-4 w-4 text-amber-700" />
              Semana de descarga (-30 % volumen)
            </span>
          )}

          {plan.allowLightPower && (
            <span className="inline-flex items-center gap-1 rounded-xl border border-blue-700/40 bg-blue-50 px-3 py-1.5 text-blue-950 dark:bg-blue-500/15 dark:text-blue-300">
              <Zap className="h-4 w-4 text-blue-700" />
              Potencia ligera habilitada (EVA ≤ 3)
            </span>
          )}
        </div>
      </div>

      {/* Rejilla de Balance Muscular de los 9 grupos */}
      <div className="grid gap-2.5 sm:grid-cols-3">
        {plan.balanceList.map((g) => (
          <div
            key={g.id}
            className={`rounded-2xl border p-3 text-xs ${
              g.belowTarget
                ? 'border-amber-600/60 bg-amber-50 text-amber-950 dark:border-amber-500/50 dark:bg-amber-500/15 dark:text-amber-200'
                : 'border-slate-300 bg-slate-50 text-slate-900 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100'
            }`}
          >
            <div className="flex items-center justify-between gap-1">
              <span className="font-display text-sm font-extrabold">{g.short}</span>
              {g.belowTarget ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-amber-200 px-2 py-0.5 text-[10px] font-extrabold text-amber-950">
                  <AlertTriangle className="h-3 w-3" /> &lt; 2 días
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" /> {g.sessionsCount} días/sem
                </span>
              )}
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
              <div
                className={`h-full rounded-full ${
                  g.belowTarget ? 'bg-amber-500' : g.priority ? 'bg-emerald-600' : 'bg-blue-600'
                }`}
                style={{ width: `${Math.min(100, Math.round((g.weeklySets / 10) * 100))}%` }}
              />
            </div>
            <div className="mt-1.5 flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300">
              <span>{g.weeklySets} series/sem</span>
              <span>Meta: 6–10 series</span>
            </div>
          </div>
        ))}
      </div>

      {/* Regla unilateral y recuperación */}
      <div className="rounded-2xl border border-blue-700/25 bg-blue-50 px-4 py-3 text-xs font-semibold text-blue-950 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-200">
        <strong>Regla unilateral inteligente:</strong> comienza cada ejercicio unilateral por el lado sano (izquierdo).{' '}
        {plan.extraRightControlSet
          ? 'Con tu EVA actual ≤ 3, el lado derecho añade +1 serie extra de control motor.'
          : 'Con EVA > 3 o semana de descarga, mantén volumen simétrico sin serie extra.'}
      </div>

      {/* Patrón semanal A–E clicable */}
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
        {plan.sessions.map((session) => (
          <article
            key={session.code}
            className="flex flex-col justify-between rounded-2xl border border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/70"
          >
            <div>
              <div className="flex items-center justify-between text-xs font-extrabold">
                <span className="rounded-lg bg-emerald-700 px-2.5 py-0.5 text-white dark:bg-emerald-500 dark:text-slate-950">
                  {session.diaLabel}
                </span>
                <span className="text-slate-600 dark:text-slate-400">
                  {session.exercises.length} ej. · ~{session.duracionMin} min
                </span>
              </div>
              <h3 className="mt-2 font-display text-base font-extrabold text-slate-950 dark:text-white">
                {session.titulo}
              </h3>
              <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">{session.foco}</p>
              <p className="mt-1.5 text-[11px] font-bold text-blue-800 dark:text-blue-400">{session.rpe}</p>
            </div>

            {onLaunchWeeklySession && (
              <button
                type="button"
                onClick={() => onLaunchWeeklySession(session, plan.phase)}
                className="btn-secondary mt-3 w-full !border-emerald-700 !bg-emerald-50 !py-2 text-xs !text-emerald-950 hover:!bg-emerald-100 dark:!border-emerald-500/50 dark:!bg-emerald-500/15 dark:!text-emerald-200"
              >
                <Play className="h-3.5 w-3.5 fill-current" /> Entrenar {session.diaLabel}
              </button>
            )}
          </article>
        ))}

        {/* Tarjeta Descanso Activo */}
        <article className="flex flex-col justify-between rounded-2xl border border-slate-300 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/50">
          <div>
            <span className="rounded-lg bg-slate-800 px-2.5 py-0.5 text-xs font-extrabold text-white">
              Descanso Activo (Sáb / Dom)
            </span>
            <h3 className="mt-2 font-display text-base font-extrabold text-slate-950 dark:text-white">
              Actividad aeróbica de bajo impacto
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-4 text-xs text-slate-700 dark:text-slate-300">
              {plan.activeRecovery.map((opt, idx) => (
                <li key={idx}>{opt}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
