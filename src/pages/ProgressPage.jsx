import React from 'react';
import { Activity, Award, CheckCircle2, Flame, Lock, TrendingUp, Trophy } from 'lucide-react';
import { useAppState } from '../hooks/useAppState.js';
import { PLAN_180, TOTAL_DAYS } from '../data/plan.js';
import { computeBadges, evaluateWeeklyProgression, getLevelInfo } from '../lib/progression.js';
import EvaChart from '../components/EvaChart.jsx';
import BackupProgressCard from '../components/BackupProgressCard.jsx';
import MuscleBalancePanel from '../components/MuscleBalancePanel.jsx';

export default function ProgressPage({ onLaunchWeeklySession }) {
  const { state } = useAppState();
  const completedIds = Object.keys(state.completedDays).map(Number);
  const completedCount = completedIds.length;
  const levelInfo = getLevelInfo(state.totalXp);
  const badges = computeBadges(state);
  const progression = evaluateWeeklyProgression(state.evaLogs);

  const phaseCompliance = [1, 2, 3].map((fase) => {
    const phaseDays = PLAN_180.filter((d) => d.fase === fase);
    const doneInPhase = phaseDays.filter((d) => Boolean(state.completedDays[d.dia])).length;
    const pct = Math.round((doneInPhase / phaseDays.length) * 100);
    return { fase, done: doneInPhase, total: phaseDays.length, pct };
  });

  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          <Activity className="h-4 w-4" /> Analítica clínica y motivación
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">Tu Evolución · Rubén Araico</h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Seguimiento de dolor EVA en cadera y rodilla derecha, cumplimiento de los 180 días e insignias desbloqueadas.
        </p>
      </div>

      {/* KPIs principales */}
      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="glass-card p-4">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Cumplimiento</p>
          <p className="mt-1 font-display text-2xl font-bold text-emerald-500">
            {Math.round((completedCount / TOTAL_DAYS) * 100)}%
          </p>
          <p className="text-[11px] text-slate-500">{completedCount} de 180 días</p>
        </div>

        <div className="glass-card p-4">
          <p className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <Flame className="h-3.5 w-3.5 text-amber-500" /> Racha actual / mejor
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-amber-500">
            {state.streak.current} <span className="text-sm text-slate-400">/ {state.streak.best} d</span>
          </p>
          <p className="text-[11px] text-slate-500">Días consecutivos</p>
        </div>

        <div className="glass-card p-4">
          <p className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <Trophy className="h-3.5 w-3.5 text-blue-500" /> Nivel y XP
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-blue-500">Nv. {levelInfo.level}</p>
          <p className="truncate text-[11px] text-slate-500">{state.totalXp} XP · {levelInfo.title}</p>
        </div>

        <div className="glass-card p-4">
          <p className="flex items-center gap-1 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <TrendingUp className="h-3.5 w-3.5 text-emerald-500" /> EVA medio semanal
          </p>
          <p className="mt-1 font-display text-2xl font-bold">
            {progression.weeklyAvgEva !== null ? `${progression.weeklyAvgEva}/10` : '—'}
          </p>
          <p className="truncate text-[11px] text-slate-500">
            {progression.status === 'advance' ? 'Apto para progresar' : 'Control activo'}
          </p>
        </div>
      </section>

      {/* Balance Muscular y Rotación Inteligente ACSM */}
      <MuscleBalancePanel onLaunchWeeklySession={onLaunchWeeklySession} />

      {/* Copia de seguridad y recuperación en JSON */}
      <BackupProgressCard />

      {/* Gráfica EVA */}
      <section className="glass-panel p-5">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold">Curva de dolor EVA (Cadera y Rodilla derechas)</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Regla clínica: progresar de fase/nivel únicamente con media semanal EVA ≤ 3.
            </p>
          </div>
          <span className="rounded-xl bg-emerald-500/15 px-3 py-1 text-xs font-bold text-emerald-700 dark:text-emerald-300">
            {progression.title}
          </span>
        </div>
        <EvaChart evaLogs={state.evaLogs} />
      </section>

      {/* Cumplimiento por fase */}
      <section className="glass-card p-5">
        <h2 className="font-display text-lg font-bold">Cumplimiento por fase del programa</h2>
        <div className="mt-4 space-y-4">
          {phaseCompliance.map((p) => (
            <div key={p.fase}>
              <div className="flex items-center justify-between text-xs font-semibold">
                <span>
                  Fase {p.fase} ·{' '}
                  {p.fase === 1
                    ? 'Alivio y Activación (Meses 1–2)'
                    : p.fase === 2
                      ? 'Estabilidad y Fuerza Base (Meses 3–4)'
                      : 'Potencia Funcional y Marcha (Meses 5–6)'}
                </span>
                <span className="font-mono text-emerald-600 dark:text-emerald-400">
                  {p.done}/{p.total} días ({p.pct}%)
                </span>
              </div>
              <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-blue-500 transition-all duration-500"
                  style={{ width: `${p.pct}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Insignias */}
      <section className="glass-card p-5">
        <div className="flex items-center gap-2">
          <Award className="h-5 w-5 text-amber-500" />
          <h2 className="font-display text-lg font-bold">Insignias y logros</h2>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {badges.map((b) => (
            <div
              key={b.id}
              className={`rounded-2xl border p-4 transition ${
                b.unlocked
                  ? 'border-emerald-500/40 bg-emerald-500/10'
                  : 'border-slate-200/80 bg-slate-100/60 opacity-65 dark:border-slate-800 dark:bg-slate-900/50'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-sm font-bold">{b.name}</span>
                {b.unlocked ? (
                  <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                ) : (
                  <Lock className="h-4 w-4 text-slate-400" />
                )}
              </div>
              <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300">{b.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Historial reciente de registros EVA */}
      {state.evaLogs.length > 0 && (
        <section className="glass-card overflow-x-auto p-5">
          <h2 className="font-display text-lg font-bold">Historial reciente de check-in EVA</h2>
          <table className="mt-3 w-full min-w-[500px] text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-700">
                <th className="py-2 pr-3">Fecha</th>
                <th className="py-2 pr-3">Día</th>
                <th className="py-2 pr-3">Cadera (Pre → Post)</th>
                <th className="py-2 pr-3">Rodilla (Pre → Post)</th>
                <th className="py-2">Estado</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200/60 dark:divide-slate-800">
              {[...state.evaLogs]
                .reverse()
                .slice(0, 12)
                .map((log) => (
                  <tr key={log.id}>
                    <td className="py-2.5 pr-3 font-mono">{log.date}</td>
                    <td className="py-2.5 pr-3 font-semibold">
                      {log.isGaitRoutine ? 'Marcha' : `Día ${log.day}`}
                    </td>
                    <td className="py-2.5 pr-3">
                      {log.preHip} → <strong>{log.postHip}</strong> / 10
                    </td>
                    <td className="py-2.5 pr-3">
                      {log.preKnee} → <strong>{log.postKnee}</strong> / 10
                    </td>
                    <td className="py-2.5 font-semibold text-emerald-600 dark:text-emerald-400">
                      {log.recommendation}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </section>
      )}
    </div>
  );
}
