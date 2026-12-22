import React, { useMemo, useState } from 'react';
import { Award, CalendarDays, CheckCircle2, Clock, Play, Sparkles, Star } from 'lucide-react';
import { useAppState } from '../hooks/useAppState.js';
import { PLAN_180 } from '../data/plan.js';
import { EXERCISES_BY_ID, FASES_INFO } from '../data/exercises.js';

export default function CalendarPage({ onLaunchDay, onOpenExercise }) {
  const { state, setCurrentDay } = useAppState();
  const [selectedPhase, setSelectedPhase] = useState(1);
  const [selectedDayNum, setSelectedDayNum] = useState(state.currentDay);

  const phaseDays = useMemo(
    () => PLAN_180.filter((d) => d.fase === selectedPhase),
    [selectedPhase]
  );

  const selectedDay = useMemo(
    () => PLAN_180.find((d) => d.dia === selectedDayNum) || PLAN_180[0],
    [selectedDayNum]
  );

  const selectedExercises = selectedDay.ejerciciosIds
    .map((id) => EXERCISES_BY_ID[id])
    .filter(Boolean);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <CalendarDays className="h-4 w-4" /> Hoja de ruta de 6 meses (180 días)
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">Calendario del Programa</h1>
          <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
            Progresión automática en 3 fases con descansos activos y 6 evaluaciones mensuales.
          </p>
        </div>

        {/* Selector de Fase */}
        <div className="flex flex-wrap gap-2">
          {[1, 2, 3].map((fase) => (
            <button
              key={fase}
              type="button"
              onClick={() => setSelectedPhase(fase)}
              className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                selectedPhase === fase
                  ? 'bg-gradient-to-r from-emerald-500 to-blue-500 text-white shadow-glow-emerald'
                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              Fase {fase} ({fase === 1 ? 'M1–2' : fase === 2 ? 'M3–4' : 'M5–6'})
            </button>
          ))}
        </div>
      </div>

      {/* Descripción de fase seleccionada */}
      <div className="glass-card p-4">
        <p className="font-display text-base font-bold text-emerald-600 dark:text-emerald-400">
          {FASES_INFO[selectedPhase].nombre} · {FASES_INFO[selectedPhase].meses}
        </p>
        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
          {FASES_INFO[selectedPhase].resumen}
        </p>

        {/* Leyenda */}
        <div className="mt-3 flex flex-wrap gap-3 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-emerald-500" /> Completado
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded border-2 border-blue-500 bg-blue-500/20" /> Día actual
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-amber-500/40 ring-1 ring-amber-500" /> Evaluación mensual
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-3 w-3 rounded bg-slate-300 dark:bg-slate-700" /> Descanso activo
          </span>
        </div>
      </div>

      <div className="grid gap-5 lg:grid-cols-12">
        {/* Cuadrícula de los 60 días de la fase */}
        <div className="glass-card p-4 sm:p-5 lg:col-span-7">
          <div className="grid grid-cols-5 gap-2 sm:grid-cols-7 md:grid-cols-10">
            {phaseDays.map((d) => {
              const done = Boolean(state.completedDays[d.dia]);
              const isCurrent = d.dia === state.currentDay;
              const isSelected = d.dia === selectedDayNum;
              const isEval = d.tipoDia === 'evaluacion';
              const isRest = d.tipoDia === 'descanso-activo';

              return (
                <button
                  key={d.dia}
                  type="button"
                  onClick={() => setSelectedDayNum(d.dia)}
                  aria-label={`Día ${d.dia}: ${d.titulo}${done ? ', completado' : ''}`}
                  className={`relative flex aspect-square flex-col items-center justify-center rounded-xl text-xs font-bold transition ${
                    done
                      ? 'bg-emerald-500 text-slate-950 shadow-sm'
                      : isEval
                        ? 'border border-amber-500/60 bg-amber-500/15 text-amber-700 dark:text-amber-300'
                        : isRest
                          ? 'bg-slate-200/80 text-slate-600 dark:bg-slate-800/80 dark:text-slate-400'
                          : 'border border-slate-200 bg-white text-slate-800 hover:border-emerald-500/50 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-200'
                  } ${isCurrent ? 'ring-2 ring-blue-500 ring-offset-2 ring-offset-slate-50 dark:ring-offset-[#0F172A]' : ''} ${
                    isSelected ? 'scale-105 outline outline-2 outline-emerald-400' : ''
                  }`}
                >
                  <span>{d.dia}</span>
                  {done && <CheckCircle2 className="mt-0.5 h-3 w-3" />}
                  {!done && isEval && <Star className="mt-0.5 h-3 w-3 fill-current" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Panel de detalle del día seleccionado */}
        <div className="glass-panel flex flex-col justify-between p-5 lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
              <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-emerald-600 dark:text-emerald-300">
                Día {selectedDay.dia} · Semana {selectedDay.semana} · Mes {selectedDay.mes}
              </span>
              {state.completedDays[selectedDay.dia] && (
                <span className="inline-flex items-center gap-1 text-emerald-500">
                  <CheckCircle2 className="h-4 w-4" /> Completado
                </span>
              )}
            </div>

            <h2 className="mt-3 font-display text-xl font-bold">{selectedDay.titulo}</h2>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              {selectedDay.enfoque}
            </p>

            <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5 text-blue-500" /> ~{selectedDay.duracionMin} min
              </span>
              <span className="inline-flex items-center gap-1">
                <Award className="h-3.5 w-3.5 text-amber-500" /> +{selectedDay.xpRecompensa} XP
              </span>
            </div>

            {/* Criterios en días de evaluación mensual */}
            {selectedDay.criteriosEvaluacion && (
              <div className="mt-4 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-3.5 text-xs">
                <p className="flex items-center gap-1.5 font-bold text-amber-700 dark:text-amber-300">
                  <Sparkles className="h-4 w-4" /> Checklist de evaluación mensual
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-4 text-slate-700 dark:text-slate-200">
                  {selectedDay.criteriosEvaluacion.map((c, i) => (
                    <li key={i}>{c}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Ejercicios del día */}
            <div className="mt-4 space-y-2">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Ejercicios ({selectedExercises.length})
              </p>
              {selectedExercises.map((ex, i) => (
                <button
                  key={ex.id}
                  type="button"
                  onClick={() => onOpenExercise(ex)}
                  className="flex w-full items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50 px-3 py-2 text-left text-xs transition hover:border-emerald-500/40 dark:border-slate-700/70 dark:bg-slate-800/60"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold">
                      {i + 1}. {ex.nombreCorto}
                    </p>
                    <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                      {ex.variante} · {ex.material}
                    </p>
                  </div>
                  <span className="shrink-0 font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
                    {ex.series}×{ex.modoTiempo ? `${ex.tiempoSegundos}s` : ex.repeticiones}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => onLaunchDay(selectedDay.dia)}
              className="btn-primary flex-1"
            >
              <Play className="h-4 w-4 fill-current" />
              Entrenar Día {selectedDay.dia}
            </button>
            {selectedDay.dia !== state.currentDay && (
              <button
                type="button"
                onClick={() => setCurrentDay(selectedDay.dia)}
                className="btn-secondary text-xs"
              >
                Fijar como día actual
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
