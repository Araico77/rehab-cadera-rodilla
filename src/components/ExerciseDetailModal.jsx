import React from 'react';
import {
  AlertTriangle,
  ArrowDownCircle,
  ArrowUpCircle,
  CheckCircle2,
  Clock,
  Dumbbell,
  Heart,
  Play,
  Repeat,
  ShieldCheck,
  X
} from 'lucide-react';
import ExerciseFigure from './ExerciseFigure.jsx';
import MuscleChip from './MuscleChip.jsx';

export default function ExerciseDetailModal({
  exercise,
  isFavorite = false,
  onToggleFavorite,
  onStartSingle,
  onSelectMuscle,
  onClose
}) {
  if (!exercise) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-slate-950/80 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exercise-detail-title"
    >
      <div className="glass-panel max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-b-none p-5 sm:rounded-3xl sm:p-7">
        {/* Cabecera */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-emerald-600 dark:text-emerald-300">
                Fase {exercise.fase} · {exercise.nivel}
              </span>
              <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 text-blue-600 dark:text-blue-300 capitalize">
                {exercise.zona} · {exercise.tipo}
              </span>
              <span className="rounded-full bg-slate-200 px-2.5 py-0.5 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                {exercise.material}
              </span>
              <span className="font-mono text-[11px] text-slate-400">{exercise.id}</span>
            </div>
            <h2 id="exercise-detail-title" className="mt-2 font-display text-xl font-bold sm:text-2xl">
              {exercise.nombre}
            </h2>
          </div>

          <div className="flex items-center gap-1.5">
            {onToggleFavorite && (
              <button
                type="button"
                onClick={() => onToggleFavorite(exercise.id)}
                aria-label={isFavorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
                className={`rounded-xl p-2.5 transition ${
                  isFavorite
                    ? 'bg-rose-500/15 text-rose-500'
                    : 'text-slate-400 hover:bg-slate-200/70 dark:hover:bg-slate-800'
                }`}
              >
                <Heart className={`h-5 w-5 ${isFavorite ? 'fill-current' : ''}`} />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Cerrar ficha de ejercicio"
              className="rounded-xl p-2.5 text-slate-500 hover:bg-slate-200/70 dark:text-slate-400 dark:hover:bg-slate-800"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Parámetros rápidos */}
        <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-xl border border-slate-200/80 bg-slate-100/70 p-3 dark:border-slate-700/70 dark:bg-slate-800/60">
            <p className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <Repeat className="h-3.5 w-3.5 text-emerald-500" /> Prescripción
            </p>
            <p className="mt-1 text-sm font-bold">
              {exercise.series} × {exercise.modoTiempo ? `${exercise.tiempoSegundos} s` : `${exercise.repeticiones} reps`}
            </p>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-slate-100/70 p-3 dark:border-slate-700/70 dark:bg-slate-800/60">
            <p className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <Clock className="h-3.5 w-3.5 text-blue-500" /> Descanso
            </p>
            <p className="mt-1 text-sm font-bold">{exercise.descansoSegundos} s</p>
          </div>
          <div className="col-span-2 rounded-xl border border-slate-200/80 bg-slate-100/70 p-3 dark:border-slate-700/70 dark:bg-slate-800/60">
            <p className="flex items-center gap-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
              <Dumbbell className="h-3.5 w-3.5 text-emerald-500" /> Tempo guía
            </p>
            <p className="mt-1 text-sm font-bold">{exercise.tempo.etiqueta}</p>
          </div>
        </div>

        {/* Objetivo y posición inicial */}
        <div className="mt-4 space-y-2 rounded-2xl border border-slate-200/70 bg-slate-50 p-4 text-sm dark:border-slate-700/60 dark:bg-slate-900/50">
          <p>
            <strong className="text-emerald-600 dark:text-emerald-400">Objetivo clínico:</strong> {exercise.objetivo}
          </p>
          <p>
            <strong className="text-blue-600 dark:text-blue-400">Posición inicial:</strong> {exercise.posicionInicial}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            <strong>Músculos diana:</strong> {exercise.musculosDiana.join(' · ')}
          </p>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            <strong>Bilateralidad:</strong> {exercise.indicacionBilateral}
          </p>
          {exercise.fuente && (
            <p className="text-xs font-semibold text-blue-800 dark:text-blue-400">
              <strong>Fuente clínica:</strong> {exercise.fuente} {exercise.rpeObjetivo ? `· ${exercise.rpeObjetivo}` : ''}
            </p>
          )}
        </div>

        {/* Atlas Anatómico Realista (Posición inicial/final, Vista frontal, Músculos y huesos, Correcta vs Error) */}
        <div className="mt-4">
          <ExerciseFigure exercise={exercise} onSelectMuscle={onSelectMuscle} />
        </div>

        {/* Enlaces cruzados al Glosario de Anatomía */}
        {exercise.musculos && exercise.musculos.length > 0 && (
          <div className="mt-4 rounded-2xl border border-slate-300 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/50">
            <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              Músculos, huesos y articulaciones implicados (toca para abrir ficha anatómica)
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {(exercise.agonistas || []).map((id) => (
                <MuscleChip key={`m-ag-${id}`} id={id} role="agonista" onSelect={onSelectMuscle} />
              ))}
              {(exercise.estabilizadores || []).map((id) => (
                <MuscleChip key={`m-st-${id}`} id={id} role="estabilizador" onSelect={onSelectMuscle} />
              ))}
              {exercise.musculos
                .filter(
                  (id) =>
                    !(exercise.agonistas || []).includes(id) &&
                    !(exercise.estabilizadores || []).includes(id)
                )
                .map((id) => (
                  <MuscleChip key={`m-ot-${id}`} id={id} role="default" onSelect={onSelectMuscle} />
                ))}
            </div>
          </div>
        )}

        {/* Pasos numerados */}
        <div className="mt-5">
          <h3 className="font-display text-base font-bold">Ejecución paso a paso</h3>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {exercise.pasos.map((paso) => (
              <div
                key={paso.numero}
                className="flex flex-col rounded-2xl border border-slate-300 bg-white p-3.5 dark:border-slate-700/70 dark:bg-slate-800/50"
              >
                <div className="flex-1">
                  <p className="text-xs font-extrabold text-emerald-800 dark:text-emerald-400">
                    Paso {paso.numero} · {paso.titulo}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-800 dark:text-slate-300">
                    {paso.descripcion}
                  </p>
                </div>
                <p className="mt-2 truncate font-mono text-[10px] text-slate-500" title={paso.imagenOpcional}>
                  Ruta WebP: {paso.imagenOpcional}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Seguridad: Molestia permitida vs Señales de parada */}
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-xs">
            <p className="flex items-center gap-1.5 font-bold text-emerald-700 dark:text-emerald-300">
              <CheckCircle2 className="h-4 w-4" /> Sensación permitida
            </p>
            <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-200">{exercise.molestiaPermitida}</p>
          </div>
          <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs">
            <p className="flex items-center gap-1.5 font-bold text-red-700 dark:text-red-300">
              <AlertTriangle className="h-4 w-4" /> Señales de parada
            </p>
            <p className="mt-1 leading-relaxed text-slate-700 dark:text-slate-200">{exercise.senalesParada}</p>
          </div>
        </div>

        {/* Compensaciones y errores */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-200/80 bg-slate-100/70 p-3.5 text-xs dark:border-slate-700/70 dark:bg-slate-800/50">
            <p className="flex items-center gap-1.5 font-bold text-blue-600 dark:text-blue-400">
              <ShieldCheck className="h-4 w-4" /> Adaptaciones y compensaciones
            </p>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700 dark:text-slate-300">
              {exercise.compensacionesYAdaptaciones.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-slate-200/80 bg-slate-100/70 p-3.5 text-xs dark:border-slate-700/70 dark:bg-slate-800/50">
            <p className="font-bold text-amber-600 dark:text-amber-400">Errores comunes a evitar</p>
            <ul className="mt-1.5 list-disc space-y-1 pl-4 text-slate-700 dark:text-slate-300">
              {exercise.erroresComunes.map((err, idx) => (
                <li key={idx}>{err}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Regresión y progresión */}
        <div className="mt-4 grid gap-3 sm:grid-cols-2 text-xs">
          <div className="rounded-xl border border-slate-200/80 bg-white/70 p-3 dark:border-slate-700/60 dark:bg-slate-900/50">
            <p className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-200">
              <ArrowDownCircle className="h-4 w-4 text-amber-500" /> Regresión (más fácil)
            </p>
            <p className="mt-1 text-slate-600 dark:text-slate-300">{exercise.regresion}</p>
          </div>
          <div className="rounded-xl border border-slate-200/80 bg-white/70 p-3 dark:border-slate-700/60 dark:bg-slate-900/50">
            <p className="flex items-center gap-1.5 font-bold text-slate-700 dark:text-slate-200">
              <ArrowUpCircle className="h-4 w-4 text-emerald-500" /> Progresión (más difícil)
            </p>
            <p className="mt-1 text-slate-600 dark:text-slate-300">{exercise.progresion}</p>
          </div>
        </div>

        {/* Acción inferior */}
        <div className="mt-6 flex flex-wrap justify-end gap-3">
          <button type="button" onClick={onClose} className="btn-secondary">
            Cerrar
          </button>
          {onStartSingle && (
            <button
              type="button"
              onClick={() => onStartSingle(exercise)}
              className="btn-primary"
            >
              <Play className="h-4 w-4 fill-current" />
              Practicar en Entrenador en Vivo
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
