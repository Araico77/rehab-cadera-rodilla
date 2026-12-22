import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Info,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  Plus,
  RotateCcw,
  ShieldCheck,
  Smartphone,
  Volume2,
  VolumeX
} from 'lucide-react';
import { useAppState } from '../hooks/useAppState.js';
import { useWakeLock } from '../hooks/useWakeLock.js';
import ExerciseFigure from './ExerciseFigure.jsx';
import { CoachBubble } from './ProfessionalAvatar.jsx';
import EvaCheckInModal from './EvaCheckInModal.jsx';
import ConfettiBurst from './ConfettiBurst.jsx';
import ExerciseDetailModal from './ExerciseDetailModal.jsx';
import {
  playCountdownBeep,
  playEndCue,
  playSessionCompleteFanfare,
  playSideSwitchCue,
  playStartCue,
  testAudioProfile
} from '../lib/audio.js';
import { speakSpanish, stopSpeaking } from '../lib/speech.js';
import { FINISH_MESSAGES, START_MESSAGES } from '../lib/progression.js';

function formatClock(totalSeconds) {
  const safe = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

/**
 * Indicador visual de tempo y respiración animado sincronizado con el tempo del ejercicio.
 */
function TempoBreathingPacer({ tempo, isRunning, stage }) {
  const prefersReducedMotion = useReducedMotion();
  const [tick, setTick] = useState(0);

  const up = Math.max(1, Number(tempo?.subir) || 2);
  const hold = Math.max(1, Math.min(8, Number(tempo?.mantener) || 2));
  const down = Math.max(1, Number(tempo?.bajar) || 3);
  const cycle = up + hold + down;

  useEffect(() => {
    if (!isRunning || stage !== 'work') return undefined;
    const id = setInterval(() => setTick((t) => (t + 1) % cycle), 1000);
    return () => clearInterval(id);
  }, [isRunning, stage, cycle]);

  let phaseLabel = 'Respira suave';
  let breathCue = 'Inhala nasal';
  let scale = 1;

  if (stage === 'transition') {
    phaseLabel = 'Cambio de lado (5 s)';
    breathCue = 'Coloca tu postura';
    scale = 1.04;
  } else if (stage === 'rest') {
    phaseLabel = 'Descanso activo';
    breathCue = 'Inhala 4 s · Exhala 6 s';
    scale = 0.94;
  } else if (tick < up) {
    phaseLabel = `Subir / Activar (${up - tick}s)`;
    breathCue = 'Exhala suave en esfuerzo';
    scale = 1.14;
  } else if (tick < up + hold) {
    phaseLabel = `Mantener (${up + hold - tick}s)`;
    breathCue = 'Control estable sin bloquear';
    scale = 1.18;
  } else {
    phaseLabel = `Bajar / Controlar (${cycle - tick}s)`;
    breathCue = 'Inhala lento';
    scale = 0.92;
  }

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-slate-100/80 px-3.5 py-2.5 dark:border-slate-700/70 dark:bg-slate-800/70">
      <motion.div
        animate={prefersReducedMotion ? {} : { scale }}
        transition={{ duration: 0.75, ease: 'easeInOut' }}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-emerald-500 to-blue-500 text-xs font-bold text-white shadow-glow-emerald"
        aria-hidden="true"
      >
        {stage === 'work' ? `${tick + 1}s` : stage === 'transition' ? '5s' : 'ZZ'}
      </motion.div>
      <div className="min-w-0">
        <p className="truncate text-xs font-bold text-slate-900 dark:text-white">{phaseLabel}</p>
        <p className="truncate text-[11px] text-slate-600 dark:text-slate-300">{breathCue}</p>
      </div>
    </div>
  );
}

export default function WorkoutPlayer({
  sessionTitle,
  dayNumber = null,
  phase = 1,
  xpReward = 120,
  exercises = [],
  isGaitRoutine = false,
  onSelectMuscle,
  onExit,
  onCompleteNavigate
}) {
  const { state, updatePreferences, logSessionCompletion, recordStandAloneEva, toggleFavorite } = useAppState();
  const { soundProfile, volume, voiceEnabled, voiceRate, bilateralOrder } = state.preferences;

  const [preModalOpen, setPreModalOpen] = useState(true);
  const [postModalOpen, setPostModalOpen] = useState(false);
  const [preEva, setPreEva] = useState({ hip: 2, knee: 2, notes: '' });
  const [adaptiveMode, setAdaptiveMode] = useState(false);
  const [restDayNotice, setRestDayNotice] = useState(false);

  const [exIndex, setExIndex] = useState(0);
  const [setIndex, setSetIndex] = useState(1);
  // stage: 'work' | 'transition' (5s cambio de lado) | 'rest' | 'done'
  const [stage, setStage] = useState('work');
  const [sideTurn, setSideTurn] = useState(1); // 1 = primer lado, 2 = segundo lado
  const [secondsLeft, setSecondsLeft] = useState(exercises[0]?.tiempoSegundos || 40);
  const [sessionElapsed, setSessionElapsed] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [detailModalOpen, setDetailModalOpen] = useState(false);
  const [summaryData, setSummaryData] = useState(null);

  const containerRef = useRef(null);
  const currentExercise = exercises[exIndex] || exercises[0];
  const wakeLock = useWakeLock(isRunning && stage !== 'done');

  const sideLabels = useMemo(() => {
    if (bilateralOrder === 'healthy-first') {
      return { 1: 'Pierna izquierda (lado sano)', 2: 'Pierna derecha (control fino)' };
    }
    return { 1: 'Pierna derecha', 2: 'Pierna izquierda' };
  }, [bilateralOrder]);

  const startMotivation = useMemo(
    () => START_MESSAGES[(dayNumber || 1) % START_MESSAGES.length],
    [dayNumber]
  );

  const getWorkDuration = useCallback(
    (ex) => {
      const base = ex?.tiempoSegundos || 40;
      return adaptiveMode ? Math.max(20, Math.round(base * 0.75)) : base;
    },
    [adaptiveMode]
  );

  const announce = useCallback(
    (msg) => {
      if (voiceEnabled) {
        speakSpanish(msg, { enabled: true, volume, rate: voiceRate });
      }
    },
    [voiceEnabled, volume, voiceRate]
  );

  const loadExercise = useCallback(
    (targetIdx, autoRun = true) => {
      const ex = exercises[targetIdx];
      if (!ex) return;
      setExIndex(targetIdx);
      setSetIndex(1);
      setSideTurn(1);
      setStage('work');
      setSecondsLeft(getWorkDuration(ex));
      setIsRunning(autoRun);
      if (autoRun) {
        playStartCue(soundProfile, volume);
        const sideText = ex.bilateral ? `. Comenzamos con ${sideLabels[1]}` : '';
        announce(`Ejercicio ${targetIdx + 1}: ${ex.nombreCorto}${sideText}`);
      }
    },
    [exercises, getWorkDuration, soundProfile, volume, sideLabels, announce]
  );

  // Avance automático cuando el temporizador llega a 0
  const advancePhase = useCallback(() => {
    if (!currentExercise) return;

    if (stage === 'work') {
      if (currentExercise.bilateral && sideTurn === 1) {
        setStage('transition');
        setSecondsLeft(5);
        playSideSwitchCue(soundProfile, volume);
        announce(`Cambio de lado en cinco segundos. Prepara ${sideLabels[2]}.`);
        return;
      }

      // Fin de la serie actual
      const totalSets = adaptiveMode ? Math.max(1, currentExercise.series - 1) : currentExercise.series;
      if (setIndex < totalSets) {
        setStage('rest');
        setSecondsLeft(currentExercise.descansoSegundos || 30);
        playEndCue(soundProfile, volume);
        announce(`Descansa ${currentExercise.descansoSegundos || 30} segundos.`);
        return;
      }

      // Fin del ejercicio actual
      if (exIndex < exercises.length - 1) {
        setStage('rest');
        setSecondsLeft(Math.max(25, currentExercise.descansoSegundos || 30));
        setSetIndex(totalSets + 1); // Marca que tras el descanso pasa al siguiente ejercicio
        playEndCue(soundProfile, volume);
        announce(`Ejercicio completado. Descansa y prepara ${exercises[exIndex + 1].nombreCorto}.`);
        return;
      }

      // Fin total de la sesión
      setIsRunning(false);
      setStage('done');
      playSessionCompleteFanfare(soundProfile, volume);
      announce('¡Enhorabuena Rubén! Sesión completada. Registra tu nivel EVA final.');
      setPostModalOpen(true);
      return;
    }

    if (stage === 'transition') {
      setSideTurn(2);
      setStage('work');
      setSecondsLeft(getWorkDuration(currentExercise));
      playStartCue(soundProfile, volume);
      announce(`Adelante con ${sideLabels[2]}.`);
      return;
    }

    if (stage === 'rest') {
      const totalSets = adaptiveMode ? Math.max(1, currentExercise.series - 1) : currentExercise.series;
      if (setIndex > totalSets) {
        loadExercise(exIndex + 1, true);
      } else {
        setSetIndex((s) => s + 1);
        setSideTurn(1);
        setStage('work');
        setSecondsLeft(getWorkDuration(currentExercise));
        playStartCue(soundProfile, volume);
        const sideText = currentExercise.bilateral ? `, ${sideLabels[1]}` : '';
        announce(`Serie ${setIndex + 1}${sideText}.`);
      }
    }
  }, [
    currentExercise,
    stage,
    sideTurn,
    setIndex,
    exIndex,
    exercises,
    adaptiveMode,
    soundProfile,
    volume,
    sideLabels,
    announce,
    getWorkDuration,
    loadExercise
  ]);

  // Cronómetro principal y cuenta atrás
  useEffect(() => {
    if (!isRunning || stage === 'done') return undefined;

    const timer = setInterval(() => {
      setSessionElapsed((e) => e + 1);
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          advancePhase();
          return 0;
        }
        const next = prev - 1;
        if (next === 3 || next === 2 || next === 1) {
          playCountdownBeep(next, soundProfile, volume);
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isRunning, stage, advancePhase, soundProfile, volume]);

  // Limpiar voz al desmontar
  useEffect(() => () => stopSpeaking(), []);

  // Control de pantalla completa
  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement && containerRef.current) {
        await containerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch {
      // Navegadores móviles iOS pueden no soportar Fullscreen API
    }
  };

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  const handlePreEvaConfirm = ({ hip, knee, notes, evaResult, restToday }) => {
    setPreEva({ hip, knee, notes });
    setPreModalOpen(false);

    if (restToday) {
      recordStandAloneEva({ day: dayNumber, phase, hip, knee, notes });
      setRestDayNotice(true);
      return;
    }

    const isAmber = evaResult.level === 'amber';
    setAdaptiveMode(isAmber);
    const initialDur = isAmber
      ? Math.max(20, Math.round((currentExercise?.tiempoSegundos || 40) * 0.75))
      : currentExercise?.tiempoSegundos || 40;
    setSecondsLeft(initialDur);
    setIsRunning(true);
    playStartCue(soundProfile, volume);
    const sideText = currentExercise?.bilateral ? `. Comenzamos con ${sideLabels[1]}` : '';
    announce(
      `Hola Rubén, empezamos ${sessionTitle}. Ejercicio 1: ${currentExercise?.nombreCorto}${sideText}.`
    );
  };

  const handlePostEvaConfirm = ({ hip, knee, notes }) => {
    setPostModalOpen(false);
    logSessionCompletion({
      day: dayNumber,
      phase,
      xpEarned: xpReward,
      durationSec: sessionElapsed,
      preEva,
      postEva: { hip, knee },
      notes,
      isGaitRoutine
    });

    const msg = FINISH_MESSAGES[(dayNumber || 1) % FINISH_MESSAGES.length];
    setSummaryData({
      xpEarned: xpReward,
      durationSec: sessionElapsed,
      preEva,
      postEva: { hip, knee },
      message: msg
    });
  };

  const totalSets = currentExercise
    ? adaptiveMode
      ? Math.max(1, currentExercise.series - 1)
      : currentExercise.series
    : 2;

  const activeStepIdx = stage === 'work' ? Math.min(currentExercise.pasos.length - 1, Math.floor((sessionElapsed % 12) / 4)) : 0;
  const activeStep = currentExercise?.pasos?.[activeStepIdx] || currentExercise?.pasos?.[0];

  // Vista si el usuario descansó hoy por EVA >= 6
  if (restDayNotice) {
    return (
      <div className="glass-panel mx-auto max-w-xl p-6 text-center">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-500/15 text-red-500">
          <AlertTriangle className="h-8 w-8" />
        </div>
        <h2 className="mt-4 font-display text-2xl font-bold">Decisión inteligente: hoy toca descansar</h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Hemos registrado tu EVA (Cadera {preEva.hip}/10 · Rodilla {preEva.knee}/10). Ante dolor ≥ 6/10,
          proteger la articulación evita recaídas. Si existe inflamación, bloqueo, pinzamiento agudo o dolor
          nocturno, consulta con tu profesional sanitario.
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <button type="button" onClick={onExit} className="btn-primary">
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  // Vista de resumen final tras completar sesión y EVA post
  if (summaryData) {
    return (
      <>
        <ConfettiBurst active />
        <div className="glass-panel mx-auto max-w-xl p-6 text-center sm:p-8">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-emerald-600 to-blue-600 text-white shadow-glow-emerald">
            <Award className="h-9 w-9" />
          </div>
          <h2 className="mt-4 font-display text-2xl font-bold sm:text-3xl">¡Sesión completada!</h2>
          <div className="mt-4 text-left">
            <CoachBubble
              memberId="ruben-araico"
              pose="celebrando"
              title="¡Logro desbloqueado, Rubén!"
              message={summaryData.message}
              compact
            />
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border border-emerald-500/30 bg-emerald-500/10 p-3">
              <p className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-300">XP ganados</p>
              <p className="mt-1 font-display text-xl font-bold text-emerald-600 dark:text-emerald-400">
                +{summaryData.xpEarned}
              </p>
            </div>
            <div className="rounded-2xl border border-blue-500/30 bg-blue-500/10 p-3">
              <p className="text-[11px] font-semibold text-blue-600 dark:text-blue-300">Duración</p>
              <p className="mt-1 font-display text-xl font-bold text-blue-600 dark:text-blue-400">
                {formatClock(summaryData.durationSec)}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-slate-100/80 p-3 dark:border-slate-700 dark:bg-slate-800/70">
              <p className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">EVA Post</p>
              <p className="mt-1 font-display text-xl font-bold">
                {summaryData.postEva.hip} / {summaryData.postEva.knee}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <button type="button" onClick={onCompleteNavigate || onExit} className="btn-primary">
              <CheckCircle2 className="h-5 w-5" />
              Ver mi progreso
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <div
      ref={containerRef}
      className={`space-y-4 ${isFullscreen ? 'min-h-screen overflow-y-auto bg-white p-4 dark:bg-[#0F172A] sm:p-6' : ''}`}
    >
      {/* Modal EVA Pre-Sesión */}
      {preModalOpen && (
        <EvaCheckInModal
          mode="pre"
          initialHip={preEva.hip}
          initialKnee={preEva.knee}
          onConfirm={handlePreEvaConfirm}
          onCancel={onExit}
        />
      )}

      {/* Modal EVA Post-Sesión */}
      {postModalOpen && (
        <EvaCheckInModal
          mode="post"
          initialHip={preEva.hip}
          initialKnee={preEva.knee}
          onConfirm={handlePostEvaConfirm}
          allowContinueOnRed
        />
      )}

      {/* Modal ficha técnica del ejercicio actual */}
      {detailModalOpen && (
        <ExerciseDetailModal
          exercise={currentExercise}
          isFavorite={state.favorites.includes(currentExercise.id)}
          onToggleFavorite={toggleFavorite}
          onSelectMuscle={(id) => {
            setDetailModalOpen(false);
            if (onSelectMuscle) onSelectMuscle(id);
          }}
          onClose={() => setDetailModalOpen(false)}
        />
      )}

      {/* Cabecera de sesión en vivo */}
      <div className="glass-card flex flex-wrap items-center justify-between gap-3 p-4">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
            <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-emerald-600 dark:text-emerald-400">
              Ejercicio {exIndex + 1} de {exercises.length}
            </span>
            {currentExercise.bloqueTitulo && (
              <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 text-blue-600 dark:text-blue-300">
                {currentExercise.bloqueTitulo}
              </span>
            )}
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-200/80 px-2.5 py-0.5 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              <Clock className="h-3.5 w-3.5 text-blue-500" />
              Total {formatClock(sessionElapsed)}
            </span>
            {wakeLock.isLocked && (
              <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/15 px-2 py-0.5 text-blue-600 dark:text-blue-300">
                <Smartphone className="h-3 w-3" /> Pantalla activa
              </span>
            )}
          </div>
          <h1 className="mt-1 truncate font-display text-lg font-bold sm:text-xl">{sessionTitle}</h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">{startMotivation}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Salir de pantalla completa' : 'Activar pantalla completa'}
            className="btn-secondary !px-3 !py-2 text-xs"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
            <span className="hidden sm:inline">{isFullscreen ? 'Salir' : 'Pantalla completa'}</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsRunning(false);
              stopSpeaking();
              setPostModalOpen(true);
            }}
            className="btn-secondary !border-emerald-500/40 !px-3 !py-2 text-xs text-emerald-700 dark:text-emerald-300"
          >
            Finalizar
          </button>
        </div>
      </div>

      {/* Aviso modo adaptado si EVA Pre fue 4-5 */}
      {adaptiveMode && (
        <div className="flex items-start gap-2.5 rounded-2xl border border-amber-500/40 bg-amber-500/15 px-4 py-3 text-xs text-amber-900 dark:text-amber-200">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
          <div>
            <strong>Modo Adaptado activo (EVA 4–5):</strong> Series y tiempos ajustados (-25% a -30%).
            Usa la regresión sugerida: <em>{currentExercise.regresion}</em>.
          </div>
        </div>
      )}

      {/* Cuerpo principal del reproductor */}
      <div className="grid gap-4 lg:grid-cols-12">
        {/* Panel izquierdo: Temporizador gigante + Controles táctiles grandes */}
        <div className="glass-panel flex flex-col justify-between p-5 lg:col-span-7">
          <div>
            {/* Estado de serie / lado bilateral */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-xl px-3 py-1 text-xs font-bold uppercase tracking-wide ${
                    stage === 'work'
                      ? 'bg-emerald-500/20 text-emerald-600 dark:text-emerald-300'
                      : stage === 'transition'
                        ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300'
                        : 'bg-blue-500/20 text-blue-700 dark:text-blue-300'
                  }`}
                >
                  {stage === 'work'
                    ? `Serie ${Math.min(setIndex, totalSets)} de ${totalSets}`
                    : stage === 'transition'
                      ? 'Transición bilateral · 5 s'
                      : 'Descanso'}
                </span>

                {currentExercise.bilateral && (
                  <span className="rounded-xl border border-blue-500/35 bg-blue-500/15 px-3 py-1 text-xs font-bold text-blue-700 dark:text-blue-300">
                    {stage === 'transition' ? `Siguiente: ${sideLabels[2]}` : sideLabels[sideTurn]}
                  </span>
                )}
              </div>

              <button
                type="button"
                onClick={() => setDetailModalOpen(true)}
                className="inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-semibold text-blue-600 hover:bg-blue-500/10 dark:text-blue-400"
              >
                <Info className="h-4 w-4" /> Ficha técnica
              </button>
            </div>

            {/* Nombre ejercicio */}
            <h2 className="mt-3 font-display text-xl font-bold leading-snug sm:text-2xl">
              {currentExercise.nombre}
            </h2>
            <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-400">
              {currentExercise.material} ·{' '}
              {currentExercise.modoTiempo
                ? `${getWorkDuration(currentExercise)} s por serie`
                : `${currentExercise.repeticiones} repeticiones · ${currentExercise.tempo.etiqueta}`}
            </p>

            {/* Temporizador central grande */}
            <div className="my-5 flex flex-col items-center justify-center rounded-3xl border border-slate-200/80 bg-slate-900/95 px-4 py-6 text-white shadow-inner dark:border-slate-700/80">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                {stage === 'work'
                  ? currentExercise.bilateral
                    ? sideLabels[sideTurn]
                    : 'Tiempo de serie'
                  : stage === 'transition'
                    ? `Cambia a ${sideLabels[2]}`
                    : 'Recuperación controlada'}
              </p>
              <div
                className={`mt-1 font-display text-6xl font-bold tabular-nums tracking-tight sm:text-7xl ${
                  secondsLeft <= 3 && isRunning
                    ? 'text-amber-400'
                    : stage === 'rest'
                      ? 'text-blue-400'
                      : 'text-emerald-400'
                }`}
                aria-live="off"
              >
                {formatClock(secondsLeft)}
              </div>

              {/* Barra bilateral visual */}
              {currentExercise.bilateral && (
                <div className="mt-3 flex items-center gap-2 text-xs">
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-semibold ${
                      sideTurn === 1 && stage === 'work'
                        ? 'bg-emerald-500 text-slate-950'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    1. {sideLabels[1]}
                  </span>
                  <span className="text-slate-500">→ 5s →</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-semibold ${
                      sideTurn === 2 && stage === 'work'
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    2. {sideLabels[2]}
                  </span>
                </div>
              )}
            </div>

            {/* Indicador visual de tempo y respiración */}
            <TempoBreathingPacer tempo={currentExercise.tempo} isRunning={isRunning} stage={stage} />
          </div>

          {/* Botonera grande optimizada para móvil en el suelo o TRX */}
          <div className="mt-5 space-y-3">
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => setSecondsLeft((s) => s + 15)}
                className="flex min-h-[58px] items-center justify-center gap-1.5 rounded-2xl border border-slate-300 bg-slate-100 text-base font-bold text-slate-800 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <Plus className="h-5 w-5 text-emerald-500" /> 15 s
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsRunning((r) => {
                    const next = !r;
                    if (next) playStartCue(soundProfile, volume);
                    return next;
                  });
                }}
                className="flex min-h-[58px] items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-blue-500 text-base font-bold text-white shadow-glow-emerald active:scale-95"
              >
                {isRunning ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6 fill-current" />}
                {isRunning ? 'Pausar' : 'Reanudar'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setStage('work');
                  setSideTurn(1);
                  setSecondsLeft(getWorkDuration(currentExercise));
                }}
                className="flex min-h-[58px] items-center justify-center gap-1.5 rounded-2xl border border-slate-300 bg-slate-100 text-base font-bold text-slate-800 active:scale-95 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              >
                <RotateCcw className="h-5 w-5 text-blue-500" /> Reiniciar
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={exIndex === 0}
                onClick={() => loadExercise(exIndex - 1, true)}
                className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white font-semibold text-slate-800 disabled:opacity-40 dark:border-slate-700 dark:bg-slate-900/70 dark:text-slate-100"
              >
                <ChevronLeft className="h-5 w-5" /> Anterior
              </button>
              <button
                type="button"
                onClick={() => {
                  if (exIndex < exercises.length - 1) {
                    loadExercise(exIndex + 1, true);
                  } else {
                    setIsRunning(false);
                    setStage('done');
                    setPostModalOpen(true);
                  }
                }}
                className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl border border-emerald-500/40 bg-emerald-500/15 font-semibold text-emerald-700 dark:text-emerald-300"
              >
                {exIndex < exercises.length - 1 ? 'Siguiente' : 'Terminar sesión'}
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Panel derecho: Diagrama SVG, Pasos, Seguridad y Controles de Audio/Voz */}
        <div className="space-y-4 lg:col-span-5">
          {/* Atlas Anatómico Realista + pasos activos */}
          <div className="space-y-3">
            <ExerciseFigure
              exercise={currentExercise}
              onSelectMuscle={onSelectMuscle}
            />
            <div className="glass-card p-3.5 space-y-2">
              {currentExercise.pasos.map((p, idx) => (
                <div
                  key={p.numero}
                  className={`rounded-xl px-3 py-2 text-xs transition ${
                    idx === activeStepIdx
                      ? 'border border-emerald-700/40 bg-emerald-50 font-semibold text-slate-950 dark:border-emerald-500/40 dark:bg-emerald-500/10 dark:text-white'
                      : 'bg-slate-50 text-slate-700 dark:bg-slate-800/50 dark:text-slate-300'
                  }`}
                >
                  <span className="font-extrabold text-emerald-800 dark:text-emerald-400">
                    {p.numero}. {p.titulo}:
                  </span>{' '}
                  {p.descripcion}
                </div>
              ))}
            </div>
          </div>

          {/* Adaptaciones clínicas rápidas */}
          <div className="glass-card p-4 text-xs">
            <p className="flex items-center gap-1.5 font-bold text-blue-600 dark:text-blue-400">
              <ShieldCheck className="h-4 w-4" /> Claves seguras de ejecución
            </p>
            <p className="mt-1.5 text-slate-700 dark:text-slate-300">
              {currentExercise.compensacionesYAdaptaciones[0]}
            </p>
            <p className="mt-1.5 text-red-600 dark:text-red-400">
              <strong>Para si notas:</strong> {currentExercise.senalesParada}
            </p>
          </div>

          {/* Controles de Audio Web Audio API + Voz es-ES */}
          <div className="glass-card p-4 text-xs">
            <div className="flex items-center justify-between gap-2">
              <p className="flex items-center gap-1.5 font-bold">
                {soundProfile === 'mute' ? (
                  <VolumeX className="h-4 w-4 text-slate-400" />
                ) : (
                  <Volume2 className="h-4 w-4 text-emerald-500" />
                )}
                Audio y Voz (es-ES)
              </p>
              <button
                type="button"
                onClick={() => testAudioProfile(soundProfile === 'mute' ? 'gym' : soundProfile, volume)}
                className="rounded-lg bg-slate-200 px-2.5 py-1 font-semibold text-slate-800 hover:bg-slate-300 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
              >
                Probar sonido
              </button>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-1.5">
              {[
                { id: 'gym', label: 'Clásico gym' },
                { id: 'boxing', label: 'Campana boxeo' },
                { id: 'mute', label: 'Silenciar' }
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => updatePreferences({ soundProfile: opt.id })}
                  className={`rounded-xl px-2 py-2 font-semibold transition ${
                    soundProfile === opt.id
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="mt-3 flex items-center gap-3">
              <label htmlFor="player-vol" className="shrink-0 font-semibold text-slate-500">
                Volumen
              </label>
              <input
                id="player-vol"
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={volume}
                onChange={(e) => updatePreferences({ volume: Number(e.target.value) })}
                className="w-full accent-emerald-500"
              />
              <span className="w-9 text-right font-mono">{Math.round(volume * 100)}%</span>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-3 dark:border-slate-700/70">
              <label className="inline-flex cursor-pointer items-center gap-2 font-semibold">
                <input
                  type="checkbox"
                  checked={voiceEnabled}
                  onChange={(e) => updatePreferences({ voiceEnabled: e.target.checked })}
                  className="h-4 w-4 accent-emerald-500"
                />
                Voz guía en español
              </label>

              <button
                type="button"
                onClick={() =>
                  updatePreferences({
                    bilateralOrder: bilateralOrder === 'right-first' ? 'healthy-first' : 'right-first'
                  })
                }
                className="rounded-lg border border-slate-300 px-2 py-1 text-[11px] font-semibold dark:border-slate-700"
              >
                Orden: {bilateralOrder === 'right-first' ? 'Der → Izq' : 'Izq (sana) → Der'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
