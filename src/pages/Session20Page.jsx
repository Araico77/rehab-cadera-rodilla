import React, { useMemo, useState } from 'react';
import {
  Clock,
  Dumbbell,
  Info,
  Play,
  RefreshCw,
  Shuffle,
  SlidersHorizontal,
  Sparkles,
  Timer
} from 'lucide-react';
import { useAppState } from '../hooks/useAppState.js';
import { getPhaseForDay } from '../data/plan.js';
import { MATERIALES, TOTAL_EXERCISES } from '../data/exercises.js';
import {
  estimateExerciseSeconds,
  generateStructured20MinSession,
  SESSION_20_GOALS,
  swapExerciseIn20MinSession
} from '../lib/sessionGenerator.js';
import ExerciseDiagramSVG from '../components/ExerciseDiagramSVG.jsx';

function formatMinSec(sec) {
  const m = Math.floor(sec / 60);
  const s = sec % 60;
  return `${m}:${String(s).padStart(2, '0')}`;
}

const BLOCK_STYLES = {
  emerald: 'border-emerald-700/35 bg-emerald-50 text-emerald-950 dark:border-emerald-500/35 dark:bg-emerald-500/10 dark:text-emerald-200',
  blue: 'border-blue-700/35 bg-blue-50 text-blue-950 dark:border-blue-500/35 dark:bg-blue-500/10 dark:text-blue-200',
  amber: 'border-amber-700/35 bg-amber-50 text-amber-950 dark:border-amber-500/35 dark:bg-amber-500/10 dark:text-amber-200'
};

const BAR_COLORS = {
  movilidad: 'bg-emerald-400',
  activacion: 'bg-blue-500',
  fuerza: 'bg-emerald-600',
  calma: 'bg-amber-400'
};

export default function Session20Page({ onLaunch20MinSession, onOpenExercise }) {
  const { state } = useAppState();
  const autoPhase = getPhaseForDay(state.currentDay);

  const [goalId, setGoalId] = useState('equilibrada');
  const [phaseChoice, setPhaseChoice] = useState('auto'); // 'auto' | '1' | '2' | '3'
  const [source, setSource] = useState('all'); // 'all' | 'ruben-pack' | 'favorites'
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [seed, setSeed] = useState(1);

  const effectivePhase = phaseChoice === 'auto' ? autoPhase : Number(phaseChoice);

  const baseGenerated = useMemo(
    () =>
      generateStructured20MinSession({
        goalId,
        phase: effectivePhase,
        materials: selectedMaterials,
        source,
        favorites: state.favorites,
        seed
      }),
    [goalId, effectivePhase, selectedMaterials, source, state.favorites, seed]
  );

  const [sessionOverride, setSessionOverride] = useState(null);
  const activeSession =
    sessionOverride && sessionOverride.id === baseGenerated.id ? sessionOverride : baseGenerated;

  const toggleMaterial = (matId) => {
    setSessionOverride(null);
    setSelectedMaterials((prev) =>
      prev.includes(matId) ? prev.filter((m) => m !== matId) : [...prev, matId]
    );
  };

  const handleRegenerate = () => {
    setSessionOverride(null);
    setSeed((s) => s + 1);
  };

  const handleSwapExercise = (exId) => {
    const next = swapExerciseIn20MinSession(activeSession, exId, {
      materials: selectedMaterials,
      source
    });
    setSessionOverride(next);
  };

  return (
    <div className="space-y-6">
      {/* Cabecera */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
            <Timer className="h-4 w-4" /> Generador inteligente · 4 bloques fisioterapéuticos
          </p>
          <h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
            Sesiones Estructuradas de 20 Minutos
          </h1>
          <p className="mt-1 max-w-3xl text-sm text-slate-600 dark:text-slate-300">
            Crea al instante una rutina equilibrada de ~20 minutos (Movilidad → Activación → Fuerza → Vuelta a la calma)
            usando el catálogo completo de {TOTAL_EXERCISES} ejercicios con dibujos anatómicos explicativos.
          </p>
        </div>

        <button type="button" onClick={handleRegenerate} className="btn-secondary text-sm">
          <Shuffle className="h-4 w-4 text-emerald-500" />
          Generar nueva combinación
        </button>
      </div>

      {/* Panel de configuración rápida */}
      <section className="glass-card space-y-4 p-4 sm:p-5">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
          <SlidersHorizontal className="h-4 w-4 text-blue-500" /> Personaliza tu sesión de 20 minutos
        </div>

        {/* Selector de objetivo */}
        <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
          {SESSION_20_GOALS.map((g) => {
            const active = goalId === g.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => {
                  setGoalId(g.id);
                  setSessionOverride(null);
                }}
                className={`rounded-2xl border p-3 text-left transition ${
                  active
                    ? 'border-emerald-500 bg-emerald-500/15 ring-1 ring-emerald-500/40'
                    : 'border-slate-200/80 bg-slate-50/80 hover:border-slate-400 dark:border-slate-700/70 dark:bg-slate-800/50'
                }`}
              >
                <p className="font-display text-sm font-bold">{g.shortLabel}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-slate-600 dark:text-slate-400">
                  {g.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Fase y origen */}
        <div className="grid gap-3 sm:grid-cols-2">
          <div>
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">Nivel / Fase clínica</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {[
                { id: 'auto', label: `Auto (Fase ${autoPhase})` },
                { id: '1', label: 'Fase 1 · Alivio' },
                { id: '2', label: 'Fase 2 · Fuerza' },
                { id: '3', label: 'Fase 3 · Potencia' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setPhaseChoice(opt.id);
                    setSessionOverride(null);
                  }}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    phaseChoice === opt.id
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-200/70 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">Catálogo de ejercicios</p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: `Todos (${TOTAL_EXERCISES})` },
                { id: 'ruben-pack', label: 'Pack Rubén (783)' },
                { id: 'favorites', label: `Favoritos (${state.favorites.length})` }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setSource(opt.id);
                    setSessionOverride(null);
                  }}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    source === opt.id
                      ? 'bg-blue-500 text-white'
                      : 'bg-slate-200/70 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Filtro rápido de material disponible */}
        <div>
          <div className="flex items-center justify-between">
            <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
              Material disponible hoy {selectedMaterials.length === 0 ? '(Todo el material)' : `(${selectedMaterials.length} seleccionados)`}
            </p>
            {selectedMaterials.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  setSelectedMaterials([]);
                  setSessionOverride(null);
                }}
                className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400"
              >
                Usar todo
              </button>
            )}
          </div>
          <div className="mt-2 flex flex-wrap gap-1.5">
            {MATERIALES.map((m) => {
              const active = selectedMaterials.includes(m.id);
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => toggleMaterial(m.id)}
                  className={`rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition ${
                    active
                      ? 'border-emerald-500 bg-emerald-500/20 text-emerald-700 dark:text-emerald-300'
                      : 'border-slate-300/80 bg-white text-slate-700 hover:border-slate-400 dark:border-slate-700 dark:bg-slate-900/60 dark:text-slate-300'
                  }`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Resumen temporal y barra segmentada de 20 minutos */}
      <section className="glass-panel p-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/20 px-3 py-1 text-emerald-700 dark:text-emerald-300">
                <Clock className="h-3.5 w-3.5" /> Duración total: {formatMinSec(activeSession.totalSeconds)} min
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/15 px-3 py-1 text-blue-700 dark:text-blue-300">
                <Dumbbell className="h-3.5 w-3.5" /> {activeSession.exercises.length} ejercicios · Fase {activeSession.phase}
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-3 py-1 text-amber-700 dark:text-amber-300">
                <Sparkles className="h-3.5 w-3.5" /> +{activeSession.xpReward} XP
              </span>
            </div>
            <h2 className="mt-2 font-display text-xl font-bold">{activeSession.title}</h2>
            <p className="mt-0.5 text-xs text-slate-600 dark:text-slate-300">{activeSession.subtitle}</p>
          </div>

          <button
            type="button"
            onClick={() => onLaunch20MinSession(activeSession)}
            className="btn-primary w-full py-3.5 text-base sm:w-auto"
          >
            <Play className="h-5 w-5 fill-current" />
            Iniciar sesión de 20 min
          </button>
        </div>

        {/* Barra proporcional de los 4 bloques */}
        <div className="mt-4">
          <div className="flex h-3 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
            {activeSession.blocks.map((block) => {
              const pct = Math.max(8, Math.round((block.durationSec / Math.max(1, activeSession.totalSeconds)) * 100));
              return (
                <div
                  key={block.id}
                  style={{ width: `${pct}%` }}
                  className={`${BAR_COLORS[block.id] || 'bg-emerald-500'} border-r border-slate-900/20 last:border-r-0`}
                  title={`${block.titulo}: ${formatMinSec(block.durationSec)}`}
                />
              );
            })}
          </div>
          <div className="mt-2 grid grid-cols-2 gap-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300 sm:grid-cols-4">
            {activeSession.blocks.map((b, i) => (
              <span key={b.id} className="inline-flex items-center gap-1.5">
                <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${BAR_COLORS[b.id]}`} />
                <span className="truncate">
                  B{i + 1}: {formatMinSec(b.durationSec)}
                </span>
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Desglose visual de los 4 bloques con dibujos anatómicos claros */}
      <div className="space-y-5">
        {activeSession.blocks.map((block) => (
          <section key={block.id} className="space-y-3">
            <div className={`flex flex-wrap items-center justify-between gap-2 rounded-2xl border px-4 py-3 ${BLOCK_STYLES[block.color]}`}>
              <div>
                <h3 className="font-display text-base font-bold">{block.titulo}</h3>
                <p className="text-xs opacity-90">{block.objetivo}</p>
              </div>
              <span className="rounded-xl bg-white/60 px-3 py-1 font-mono text-xs font-bold text-slate-900 dark:bg-slate-900/60 dark:text-white">
                {formatMinSec(block.durationSec)} min
              </span>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {block.exercises.map((ex) => {
                const exSec = estimateExerciseSeconds(ex);
                return (
                  <article key={ex.id} className="glass-card flex flex-col justify-between p-4">
                    <div>
                      <ExerciseDiagramSVG
                        poseKey={ex.poseBase}
                        flecha={ex.pasos[1]?.flecha || 'up'}
                        material={ex.materialDetalle || ex.material}
                        alt={ex.nombre}
                      />

                      <div className="mt-3 flex flex-wrap items-center justify-between gap-1.5 text-[11px] font-bold">
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-emerald-700 dark:text-emerald-300">
                          {ex.series} × {ex.tiempoSegundos} s {ex.bilateral ? '· c/lado' : ''}
                        </span>
                        <span className="font-mono text-slate-500 dark:text-slate-400">
                          ~{formatMinSec(exSec)}
                        </span>
                      </div>

                      <h4 className="mt-2 font-display text-sm font-bold leading-snug">{ex.nombre}</h4>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                        {ex.materialDetalle || ex.material} · {ex.tempo.etiqueta}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-slate-200/70 pt-3 dark:border-slate-700/70">
                      <button
                        type="button"
                        onClick={() => onOpenExercise(ex)}
                        className="inline-flex items-center gap-1 text-xs font-bold text-blue-600 hover:underline dark:text-blue-400"
                      >
                        <Info className="h-3.5 w-3.5" /> Ficha y pasos
                      </button>

                      <button
                        type="button"
                        onClick={() => handleSwapExercise(ex.id)}
                        className="inline-flex items-center gap-1 rounded-xl border border-slate-300 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                        title="Cambiar este ejercicio por otra alternativa similar"
                      >
                        <RefreshCw className="h-3.5 w-3.5" /> Cambiar
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
