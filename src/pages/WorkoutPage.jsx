import React, { useState } from 'react';
import { ArrowLeft, Clock, Info, Play, Sparkles } from 'lucide-react';
import { useAppState } from '../hooks/useAppState.js';
import { PLAN_BY_DAY } from '../data/plan.js';
import { EXERCISES_BY_ID } from '../data/exercises.js';
import WorkoutPlayer from '../components/WorkoutPlayer.jsx';
import ExerciseDiagramSVG from '../components/ExerciseDiagramSVG.jsx';

/**
 * Página del Entrenador en Vivo.
 * Permite revisar la lista de ejercicios de la sesión elegida o arrancar directamente el reproductor.
 */
export default function WorkoutPage({
  customSession,
  onClearCustomSession,
  onNavigate,
  onOpenExercise
}) {
  const { state } = useAppState();
  const [playerActive, setPlayerActive] = useState(Boolean(customSession?.autoStart));

  const fallbackPlan = PLAN_BY_DAY[state.currentDay] || PLAN_BY_DAY[1];

  const activeSession = customSession
    ? customSession
    : {
        title: `Día ${fallbackPlan.dia} · ${fallbackPlan.titulo}`,
        subtitle: fallbackPlan.enfoque,
        dayNumber: fallbackPlan.dia,
        phase: fallbackPlan.fase,
        duracionMin: fallbackPlan.duracionMin,
        xpReward: fallbackPlan.xpRecompensa,
        isGaitRoutine: false,
        exercises: fallbackPlan.ejerciciosIds.map((id) => EXERCISES_BY_ID[id]).filter(Boolean)
      };

  if (playerActive) {
    return (
      <WorkoutPlayer
        sessionTitle={activeSession.title}
        dayNumber={activeSession.dayNumber}
        phase={activeSession.phase}
        xpReward={activeSession.xpReward}
        exercises={activeSession.exercises}
        isGaitRoutine={activeSession.isGaitRoutine}
        onExit={() => {
          setPlayerActive(false);
          if (onClearCustomSession) onClearCustomSession();
        }}
        onCompleteNavigate={() => {
          setPlayerActive(false);
          if (onClearCustomSession) onClearCustomSession();
          onNavigate('progress');
        }}
      />
    );
  }

  return (
    <div className="space-y-5">
      <div className="glass-panel p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" /> Preparación de sesión · Fase {activeSession.phase}
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold">{activeSession.title}</h1>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">{activeSession.subtitle}</p>
          </div>

          {customSession && onClearCustomSession && (
            <button
              type="button"
              onClick={onClearCustomSession}
              className="btn-secondary text-xs"
            >
              <ArrowLeft className="h-4 w-4" /> Volver a sesión de hoy
            </button>
          )}
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <Clock className="h-4 w-4 text-blue-500" /> ~{activeSession.duracionMin} min
          </span>
          <span>{activeSession.exercises.length} ejercicios</span>
          <span className="text-emerald-600 dark:text-emerald-400">+{activeSession.xpReward} XP</span>
        </div>

        <div className="mt-5">
          <button
            type="button"
            onClick={() => setPlayerActive(true)}
            className="btn-primary w-full py-4 text-base sm:w-auto"
          >
            <Play className="h-5 w-5 fill-current" />
            Empezar con Check-in EVA y Entrenador en Vivo
          </button>
        </div>
      </div>

      {/* Tarjetas de ejercicios de la sesión */}
      <div className="grid gap-4 sm:grid-cols-2">
        {activeSession.exercises.map((ex, idx) => (
          <div key={ex.id} className="glass-card flex flex-col justify-between p-4">
            <div>
              <ExerciseDiagramSVG
                poseKey={ex.poseBase}
                flecha={ex.pasos[1]?.flecha || 'up'}
                material={ex.material}
                alt={ex.nombre}
                compact
              />
              <div className="mt-3 flex items-center justify-between gap-2 text-xs">
                <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-bold text-emerald-600 dark:text-emerald-300">
                  #{idx + 1} · {ex.material}
                </span>
                <span className="font-semibold text-slate-500 dark:text-slate-400">
                  {ex.series} × {ex.modoTiempo ? `${ex.tiempoSegundos} s` : `${ex.repeticiones} reps`}
                </span>
              </div>
              <h2 className="mt-2 font-display text-base font-bold">{ex.nombre}</h2>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">{ex.tempo.etiqueta}</p>
            </div>

            <div className="mt-3 flex justify-end">
              <button
                type="button"
                onClick={() => onOpenExercise(ex)}
                className="inline-flex items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-500/10 dark:text-blue-400"
              >
                <Info className="h-4 w-4" /> Ver pasos y adaptaciones
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
