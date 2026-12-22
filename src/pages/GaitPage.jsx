import React, { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Footprints,
  Pause,
  Play,
  Sparkles,
  Volume2,
  XCircle
} from 'lucide-react';
import {
  GAIT_COMPENSATIONS,
  GAIT_MINI_ROUTINES,
  GAIT_PILLARS,
  GAIT_STAGES
} from '../data/gait.js';
import { EXERCISES_BY_ID } from '../data/exercises.js';
import GaitStageIllustration from '../components/GaitStageIllustration.jsx';
import GaitDiagramSVG from '../components/GaitDiagramSVG.jsx';
import MuscleChip from '../components/MuscleChip.jsx';
import { CoachBubble } from '../components/ProfessionalAvatar.jsx';
import { playCountdownBeep } from '../lib/audio.js';

function stageFromPercent(pct) {
  if (pct <= 2) return GAIT_STAGES[0];
  if (pct <= 12) return GAIT_STAGES[1];
  if (pct <= 31) return GAIT_STAGES[2];
  if (pct <= 50) return GAIT_STAGES[3];
  if (pct <= 60) return GAIT_STAGES[4];
  return GAIT_STAGES[5];
}

export default function GaitPage({ onStartGaitRoutine, onOpenExercise, onSelectMuscle }) {
  const [timelinePct, setTimelinePct] = useState(1);
  const [loopPlaying, setLoopPlaying] = useState(false);
  const [easyMode, setEasyMode] = useState(false);
  const [compMode, setCompMode] = useState(false);
  const [compId, setCompId] = useState('pasos-largos');

  // Metrónomo interactivo de pasos cortos (Web Audio API)
  const [metronomeOn, setMetronomeOn] = useState(false);
  const [cadence, setCadence] = useState(104); // pasos por minuto recomendados para paso corto
  const metronomeRef = useRef(null);

  const activeStage = stageFromPercent(timelinePct);
  const activeComp = GAIT_COMPENSATIONS.find((c) => c.id === compId) || GAIT_COMPENSATIONS[0];
  const stageExercise = EXERCISES_BY_ID[activeStage.ejercicioId];

  // Animación en bucle de 3 segundos (0 -> 100%)
  useEffect(() => {
    if (!loopPlaying) return undefined;
    const id = setInterval(() => {
      setTimelinePct((prev) => (prev >= 100 ? 0 : prev + 2));
    }, 60); // 50 pasos × 60ms = 3.0 segundos por ciclo completo
    return () => clearInterval(id);
  }, [loopPlaying]);

  // Metrónomo acústico de pasos cortos
  useEffect(() => {
    if (!metronomeOn) {
      if (metronomeRef.current) clearInterval(metronomeRef.current);
      return undefined;
    }
    const intervalMs = Math.round(60000 / cadence);
    let stepParity = 0;
    metronomeRef.current = setInterval(() => {
      stepParity = (stepParity + 1) % 2;
      playCountdownBeep(stepParity === 0 ? 1 : 3, 'gym', 0.45);
    }, intervalMs);
    return () => clearInterval(metronomeRef.current);
  }, [metronomeOn, cadence]);

  return (
    <div className="space-y-6">
      {/* Cabecera */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
            <Footprints className="h-4 w-4" /> Ciclo completo: 60 % Apoyo (5 etapas) + 40 % Oscilación
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-slate-950 dark:text-white sm:text-3xl">
            Reeducación de la Marcha
          </h1>
          <p className="mt-1 max-w-3xl text-sm text-slate-700 dark:text-slate-300">
            Desliza la línea de tiempo del paso (0–100 %), observa el cuerpo completo con zoom circular del pie
            descalzo, compara tus compensaciones y entrena con el metrónomo de pasos cortos.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setEasyMode((v) => !v)}
          aria-pressed={easyMode}
          className={`rounded-xl border px-3.5 py-2 text-xs font-extrabold transition ${
            easyMode
              ? 'border-blue-700 bg-blue-700 text-white'
              : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
          }`}
        >
          {easyMode ? '✓ Modo "Explícamelo fácil" activo' : 'Activar "Explícamelo fácil"'}
        </button>
      </div>

      {/* Burbuja del especialista en marcha */}
      <CoachBubble
        memberId="coach-carlos"
        pose="demostrando"
        title="Carlos Méndez · Clave de marcha"
        message="No mires al suelo: usa el deslizador para sentir cada milímetro desde el talón suave hasta el empuje con el dedo gordo."
        compact
      />

      {/* ==================== SIMULADOR INTERACTIVO DE MARCHA (0–100%) ==================== */}
      <section className="glass-panel space-y-5 p-4 sm:p-6">
        {/* Controles superiores: Normal vs Compensación + Bucle 3s */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex rounded-xl border border-slate-300 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setCompMode(false)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                !compMode
                  ? 'bg-emerald-700 text-white'
                  : 'text-slate-800 dark:text-slate-300'
              }`}
            >
              <CheckCircle2 className="h-3.5 w-3.5" /> Pie normal (✔)
            </button>
            <button
              type="button"
              onClick={() => setCompMode(true)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-extrabold transition ${
                compMode
                  ? 'bg-red-600 text-white'
                  : 'text-slate-800 dark:text-slate-300'
              }`}
            >
              <XCircle className="h-3.5 w-3.5" /> Mi compensación (✖)
            </button>
          </div>

          <button
            type="button"
            onClick={() => setLoopPlaying((p) => !p)}
            className="btn-primary !py-2 text-xs"
          >
            {loopPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4 fill-current" />}
            {loopPlaying ? 'Pausar bucle 3 s' : 'Animar ciclo (bucle 3 s)'}
          </button>
        </div>

        {/* Selector de las 5 compensaciones cuando el interruptor está activo */}
        {compMode && (
          <div className="space-y-2.5 rounded-2xl border border-red-600/40 bg-red-50 p-3.5 dark:bg-red-500/10">
            <div className="flex flex-wrap gap-1.5">
              {GAIT_COMPENSATIONS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCompId(c.id)}
                  className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                    compId === c.id
                      ? 'bg-red-700 text-white'
                      : 'border border-red-300 bg-white text-red-950 dark:bg-slate-900 dark:text-red-200'
                  }`}
                >
                  ✖ {c.label}
                </button>
              ))}
            </div>
            <div className="grid gap-2 text-xs sm:grid-cols-2">
              <p className="rounded-xl bg-white p-2.5 font-semibold text-red-950 dark:bg-slate-900 dark:text-red-200">
                <strong>✖ Error:</strong> {activeComp.problema}
              </p>
              <p className="rounded-xl bg-emerald-50 p-2.5 font-semibold text-emerald-950 dark:bg-emerald-500/15 dark:text-emerald-200">
                <strong>✔ Corrección:</strong> {activeComp.correccion}
              </p>
            </div>
          </div>
        )}

        {/* Línea de tiempo deslizante 0–100% */}
        <div className="rounded-2xl border border-slate-300 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-extrabold">
            <label htmlFor="gait-timeline-slider" className="text-slate-950 dark:text-white">
              Línea de tiempo del ciclo: <span className="text-emerald-800 dark:text-emerald-400">{timelinePct} %</span> · {activeStage.faseMacro}
            </label>
            <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-blue-950 dark:bg-blue-500/20 dark:text-blue-200">
              Etapa {activeStage.numero}: {activeStage.nombreSencillo}
            </span>
          </div>
          <input
            id="gait-timeline-slider"
            type="range"
            min="0"
            max="100"
            step="1"
            value={timelinePct}
            onChange={(e) => {
              setLoopPlaying(false);
              setTimelinePct(Number(e.target.value));
            }}
            className="mt-3 h-3 w-full cursor-pointer accent-emerald-700 dark:accent-emerald-500"
          />
          <div className="mt-2 grid grid-cols-6 gap-1 text-center text-[10px] font-bold">
            {GAIT_STAGES.map((st) => (
              <button
                key={st.id}
                type="button"
                onClick={() => {
                  setLoopPlaying(false);
                  setTimelinePct(st.rangoPct[0] === 0 ? 1 : st.rangoPct[0] + 1);
                }}
                className={`rounded-lg px-1 py-1 transition ${
                  activeStage.id === st.id
                    ? 'bg-emerald-700 text-white'
                    : 'bg-white text-slate-700 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-300'
                }`}
              >
                {st.numero}. {st.etiquetaPct}
              </button>
            ))}
          </div>
        </div>

        {/* Ilustración cuerpo completo + Zoom circular del pie + Tarjeta técnica de la etapa */}
        <div className="grid gap-5 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <GaitStageIllustration
              stage={activeStage}
              isCompensation={compMode}
              compensationId={compId}
            />
          </div>

          <div className="flex flex-col justify-between space-y-4 rounded-2xl border border-slate-300 bg-white p-4 dark:border-slate-700 dark:bg-slate-900/70 lg:col-span-5">
            <div className="space-y-3">
              <div>
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-extrabold text-emerald-950">
                  {activeStage.faseMacro} · {activeStage.etiquetaPct}
                </span>
                <h2 className="mt-2 font-display text-xl font-extrabold text-slate-950 dark:text-white">
                  {activeStage.numero}. {activeStage.nombreSencillo}
                </h2>
                <p className="text-xs font-bold text-slate-600 dark:text-slate-400">
                  {activeStage.nombreTecnico}
                </p>
              </div>

              {easyMode ? (
                <div className="rounded-2xl border-2 border-blue-700 bg-blue-50 p-4 text-sm font-bold text-blue-950 dark:bg-blue-500/15 dark:text-blue-100">
                  <p className="text-xs uppercase tracking-wider text-blue-800 dark:text-blue-300">
                    Explícamelo fácil
                  </p>
                  <p className="mt-1.5 text-base leading-snug">“{activeStage.explicameloFacil}”</p>
                </div>
              ) : (
                <div className="space-y-2 text-xs text-slate-800 dark:text-slate-200">
                  <p><strong>Pie:</strong> {activeStage.queHacePie}</p>
                  <p><strong>Tobillo:</strong> {activeStage.tobillo}</p>
                  <p><strong>Rodilla:</strong> {activeStage.rodilla}</p>
                  <p><strong>Cadera:</strong> {activeStage.cadera}</p>
                  <p className="rounded-xl border border-amber-600/35 bg-amber-50 p-2.5 font-semibold text-amber-950 dark:bg-amber-500/10 dark:text-amber-200">
                    <strong>Error frecuente:</strong> {activeStage.errorFrecuente}
                  </p>
                </div>
              )}

              {/* Músculos principales clicables al glosario */}
              <div>
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Músculos activos (toca para ver anatomía)
                </p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {activeStage.musculosIds.map((mId, idx) => (
                    <MuscleChip
                      key={mId}
                      id={mId}
                      role={idx < 2 ? 'agonista' : 'estabilizador'}
                      onSelect={onSelectMuscle}
                    />
                  ))}
                </div>
              </div>
            </div>

            {stageExercise && (
              <button
                type="button"
                onClick={() => onOpenExercise(stageExercise)}
                className="btn-secondary w-full !border-emerald-700 !bg-emerald-50 text-xs !text-emerald-950 hover:!bg-emerald-100"
              >
                <Play className="h-3.5 w-3.5 fill-current" />
                Ejercicio recomendado: {stageExercise.nombreCorto}
              </button>
            )}
          </div>
        </div>

        {/* Metrónomo de cadencia para pasos cortos */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-blue-700/30 bg-blue-50 p-4 dark:bg-blue-500/10">
          <div className="flex items-center gap-3">
            <Volume2 className="h-5 w-5 text-blue-800 dark:text-blue-400" />
            <div>
              <p className="font-display text-sm font-extrabold text-blue-950 dark:text-blue-200">
                Metrónomo de pasos cortos ({cadence} pasos/min)
              </p>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                Igualar el ritmo entre pierna izquierda y derecha elimina la cojera y reduce el impacto.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <input
              type="range"
              min="86"
              max="120"
              step="2"
              value={cadence}
              onChange={(e) => setCadence(Number(e.target.value))}
              aria-label="Cadencia del metrónomo en pasos por minuto"
              className="w-28 accent-blue-700"
            />
            <button
              type="button"
              onClick={() => setMetronomeOn((m) => !m)}
              className={`rounded-xl px-4 py-2 text-xs font-extrabold text-white transition ${
                metronomeOn ? 'bg-red-600' : 'bg-blue-700 hover:bg-blue-800'
              }`}
            >
              {metronomeOn ? 'Detener metrónomo' : 'Activar metrónomo'}
            </button>
          </div>
        </div>
      </section>

      {/* 4 Mini-rutinas por etapa */}
      <section className="space-y-3">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-emerald-700 dark:text-emerald-400" />
          <h2 className="font-display text-lg font-extrabold text-slate-950 dark:text-white">
            Mini-rutinas guiadas por etapa de la marcha
          </h2>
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
                    <span className="rounded-full bg-blue-100 px-2.5 py-0.5 text-blue-950 dark:bg-blue-500/20 dark:text-blue-200">
                      {routine.nivel}
                    </span>
                    <span className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-400">
                      <Clock className="h-3.5 w-3.5" /> {routine.duracionMin} min
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-base font-extrabold text-slate-950 dark:text-white">
                    {routine.titulo}
                  </h3>
                  <p className="mt-1 text-xs text-slate-700 dark:text-slate-300">{routine.objetivo}</p>

                  <div className="mt-3 space-y-1.5">
                    {routineExercises.map((ex, i) => (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => onOpenExercise(ex)}
                        className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-left text-xs font-bold text-slate-900 transition hover:border-emerald-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100"
                      >
                        <span className="truncate">
                          {i + 1}. {ex.nombreCorto}
                        </span>
                        <span className="ml-2 shrink-0 text-[11px] text-emerald-800 dark:text-emerald-400">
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

      {/* Los 5 pilares posturales */}
      <section className="space-y-3">
        <h2 className="font-display text-lg font-extrabold text-slate-950 dark:text-white">
          Pilares posturales al caminar
        </h2>
        <div className="grid gap-4 md:grid-cols-2">
          {GAIT_PILLARS.map((pillar) => (
            <article key={pillar.id} className="glass-card flex flex-col justify-between p-5">
              <div>
                <GaitDiagramSVG phase={pillar.svgPhase} label={pillar.titulo} />
                <h3 className="mt-3 font-display text-base font-extrabold text-slate-950 dark:text-white">
                  {pillar.titulo}
                </h3>
                <p className="text-xs font-bold text-emerald-800 dark:text-emerald-400">
                  {pillar.subtitulo}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                  {pillar.resumen}
                </p>

                <ul className="mt-3 space-y-1.5 text-xs text-slate-800 dark:text-slate-200">
                  {pillar.claves.map((c, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                      <span>{c}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-4 flex items-start gap-2 rounded-xl border border-amber-600/35 bg-amber-50 p-2.5 text-[11px] font-semibold text-amber-950 dark:bg-amber-500/10 dark:text-amber-200">
                <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
                <span>{pillar.senalAlerta}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
