import React from 'react';
import { AlertCircle, CheckCircle2, Clock, Footprints, Play, Sparkles } from 'lucide-react';
import { GAIT_CYCLE_PHASES, GAIT_MINI_ROUTINES, GAIT_PILLARS } from '../data/gait.js';
import { EXERCISES_BY_ID } from '../data/exercises.js';
import GaitDiagramSVG from '../components/GaitDiagramSVG.jsx';

export default function GaitPage({ onStartGaitRoutine, onOpenExercise }) {
  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
          <Footprints className="h-4 w-4" /> Biomecánica aplicada al caminar
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
          Reeducación de la Marcha
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
          Caminar bien es la mejor fisioterapia diaria: optimiza el eje de cabeza, acorta ligeramente el paso,
          rueda talón-punta y fortalece tibial anterior, gemelos y glúteo medio para descargar cadera y rodilla derechas.
        </p>
      </div>

      {/* Ciclo de la marcha en 4 fases */}
      <section className="glass-card p-5">
        <h2 className="font-display text-base font-bold">Las 4 fases del ciclo de marcha eficiente</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {GAIT_CYCLE_PHASES.map((phase) => (
            <div
              key={phase.id}
              className="rounded-2xl border border-slate-200/80 bg-slate-50 p-3.5 dark:border-slate-700/70 dark:bg-slate-800/60"
            >
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-emerald-600 dark:text-emerald-300">
                  Fase {phase.paso}
                </span>
                <span className="font-mono text-blue-600 dark:text-blue-400">{phase.porcentaje}</span>
              </div>
              <h3 className="mt-2 font-display text-sm font-bold">{phase.nombre}</h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">{phase.foco}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Los 5 pilares con diagramas SVG técnicos */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-bold">Pilares posturales y técnicos</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {GAIT_PILLARS.map((pillar) => (
            <article key={pillar.id} className="glass-card flex flex-col justify-between p-5">
              <div>
                <GaitDiagramSVG phase={pillar.svgPhase} label={pillar.titulo} />
                <h3 className="mt-3 font-display text-base font-bold">{pillar.titulo}</h3>
                <p className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                  {pillar.subtitulo}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                  {pillar.resumen}
                </p>

                <ul className="mt-3 space-y-1.5 text-xs text-slate-700 dark:text-slate-200">
                  {pillar.claves.map((c, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-500/30 bg-amber-500/10 p-2.5 text-[11px] text-amber-800 dark:text-amber-200">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-500" />
                <span>{pillar.senalAlerta}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4 Mini-rutinas guiadas reproducibles en el Workout Player */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-emerald-500" />
          <h2 className="font-display text-lg font-bold">Mini-rutinas guiadas de marcha</h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {GAIT_MINI_ROUTINES.map((routine) => {
            const routineExercises = routine.ejerciciosIds
              .map((id) => EXERCISES_BY_ID[id])
              .filter(Boolean);

            return (
              <div key={routine.id} className="glass-panel flex flex-col justify-between p-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                    <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 text-blue-600 dark:text-blue-300">
                      {routine.nivel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                      <Clock className="h-3.5 w-3.5" /> {routine.duracionMin} min
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-base font-bold">{routine.titulo}</h3>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{routine.objetivo}</p>

                  <div className="mt-3 space-y-1.5">
                    {routineExercises.map((ex, i) => (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => onOpenExercise(ex)}
                        className="flex w-full items-center justify-between rounded-xl bg-slate-100/80 px-3 py-2 text-left text-xs transition hover:bg-slate-200/80 dark:bg-slate-800/60 dark:hover:bg-slate-700/70"
                      >
                        <span className="truncate font-semibold">
                          {i + 1}. {ex.nombreCorto}
                        </span>
                        <span className="ml-2 shrink-0 text-[11px] text-emerald-600 dark:text-emerald-400">
                          {ex.series}×{ex.modoTiempo ? `${ex.tiempoSegundos}s` : ex.repeticiones}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onStartGaitRoutine(routine)}
                  className="btn-primary mt-4 w-full"
                >
                  <Play className="h-4 w-4 fill-current" />
                  Iniciar mini-rutina en vivo
                </button>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
