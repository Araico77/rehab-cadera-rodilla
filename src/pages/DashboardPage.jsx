import React, { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Award,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Clock,
  Flame,
  Footprints,
  Play,
  ShieldAlert,
  Sparkles,
  Timer,
  TrendingUp
} from 'lucide-react';
import { useAppState } from '../hooks/useAppState.js';
import { PLAN_BY_DAY, TOTAL_DAYS } from '../data/plan.js';
import { EXERCISES_BY_ID, TOTAL_EXERCISES } from '../data/exercises.js';
import {
  computeBadges,
  evaluateWeeklyProgression,
  getLevelInfo,
  START_MESSAGES
} from '../lib/progression.js';
import ClinicalDisclaimer from '../components/ClinicalDisclaimer.jsx';
import ProgressRing from '../components/ProgressRing.jsx';
import EvaCheckInModal from '../components/EvaCheckInModal.jsx';
import ProfessionalAvatar, { CoachBubble } from '../components/ProfessionalAvatar.jsx';
import { TEAM_MEMBERS } from '../data/team.js';
import { TOTAL_GLOSSARY_ITEMS } from '../data/glossary.js';

export default function DashboardPage({ onNavigate, onLaunchDay, onOpenExercise }) {
  const { state, recordStandAloneEva } = useAppState();
  const [quickEvaOpen, setQuickEvaOpen] = useState(false);
  const [rubenPose, setRubenPose] = useState('saludando');

  const todayPlan = PLAN_BY_DAY[state.currentDay] || PLAN_BY_DAY[1];
  const todayExercises = todayPlan.ejerciciosIds.map((id) => EXERCISES_BY_ID[id]).filter(Boolean);
  const isTodayCompleted = Boolean(state.completedDays[state.currentDay]);

  const completedCount = Object.keys(state.completedDays).length;
  const globalPct = (completedCount / TOTAL_DAYS) * 100;
  const levelInfo = getLevelInfo(state.totalXp);
  const badges = computeBadges(state);
  const unlockedBadgesCount = badges.filter((b) => b.unlocked).length;
  const progression = evaluateWeeklyProgression(state.evaLogs);
  const startMsg = START_MESSAGES[state.currentDay % START_MESSAGES.length];

  const progressionStyle = {
    advance: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300',
    hold: 'border-amber-500/35 bg-amber-500/10 text-amber-800 dark:text-amber-300',
    regress: 'border-red-500/40 bg-red-500/10 text-red-700 dark:text-red-300',
    ready: 'border-blue-500/35 bg-blue-500/10 text-blue-700 dark:text-blue-300'
  };

  return (
    <div className="space-y-6">
      {quickEvaOpen && (
        <EvaCheckInModal
          mode="post"
          allowContinueOnRed
          onConfirm={({ hip, knee, notes }) => {
            recordStandAloneEva({ day: state.currentDay, phase: todayPlan.fase, hip, knee, notes });
            setQuickEvaOpen(false);
          }}
          onCancel={() => setQuickEvaOpen(false)}
        />
      )}

      {/* Saludo con avatar de Rubén y aviso clínico */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <ProfessionalAvatar memberId="ruben-araico" pose="saludando" size="md" />
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
                <Sparkles className="h-3.5 w-3.5" /> Programa personalizado · 6 meses
              </p>
              <h1 className="mt-0.5 font-display text-3xl font-extrabold tracking-tight text-slate-950 dark:text-white sm:text-4xl">
                Hola, {state.profile.name}
              </h1>
              <p className="mt-0.5 max-w-2xl text-sm font-medium text-slate-700 dark:text-slate-300">{startMsg}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setQuickEvaOpen(true)}
            className="btn-secondary text-sm"
          >
            <Activity className="h-4 w-4 text-emerald-500" />
            Check-in EVA rápido
          </button>
        </div>

        <ClinicalDisclaimer compact />
      </section>

      {/* Hero: Sesión de hoy + Anillo global */}
      <section className="grid gap-5 lg:grid-cols-12">
        <div className="glass-panel relative overflow-hidden p-5 sm:p-6 lg:col-span-8">
          <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-gradient-to-br from-emerald-500/20 to-blue-500/20 blur-2xl" />

          <div className="relative flex flex-wrap items-start justify-between gap-3">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-emerald-600 dark:text-emerald-300">
                  Día {todayPlan.dia} · Semana {todayPlan.semana} · Mes {todayPlan.mes}
                </span>
                <span className="rounded-full bg-blue-500/15 px-3 py-1 text-blue-700 dark:text-blue-300">
                  {todayPlan.tipoDia === 'evaluacion'
                    ? 'Evaluación Mensual'
                    : todayPlan.tipoDia === 'descanso-activo'
                      ? 'Descanso Activo'
                      : 'Sesión Principal'}
                </span>
                {isTodayCompleted && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500 px-2.5 py-1 text-slate-950">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Completado
                  </span>
                )}
              </div>
              <h2 className="mt-3 font-display text-xl font-bold sm:text-2xl">{todayPlan.titulo}</h2>
              <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">{todayPlan.enfoque}</p>
            </div>
          </div>

          {/* Métricas de sesión */}
          <div className="mt-4 flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-blue-500" /> ~{todayPlan.duracionMin} min
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Activity className="h-4 w-4 text-emerald-500" /> {todayExercises.length} ejercicios
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Award className="h-4 w-4 text-amber-500" /> +{todayPlan.xpRecompensa} XP
            </span>
          </div>

          {/* Lista rápida de ejercicios de hoy */}
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            {todayExercises.map((ex, idx) => (
              <button
                key={ex.id}
                type="button"
                onClick={() => onOpenExercise(ex)}
                className="flex items-center justify-between gap-2 rounded-xl border border-slate-200/80 bg-slate-50/90 px-3 py-2.5 text-left text-xs transition hover:border-emerald-500/50 dark:border-slate-700/70 dark:bg-slate-800/60"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-slate-900 dark:text-slate-100">
                    {idx + 1}. {ex.nombreCorto}
                  </p>
                  <p className="truncate text-[11px] text-slate-500 dark:text-slate-400">
                    {ex.variante} · {ex.series}×
                    {ex.modoTiempo ? `${ex.tiempoSegundos}s` : `${ex.repeticiones}`}
                  </p>
                </div>
                <ArrowRight className="h-4 w-4 shrink-0 text-slate-400" />
              </button>
            ))}
          </div>

          {/* CTA principal */}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onLaunchDay(todayPlan.dia)}
              className="btn-primary w-full py-3.5 text-base sm:w-auto"
            >
              <Play className="h-5 w-5 fill-current" />
              {isTodayCompleted ? 'Repetir sesión de hoy' : 'Iniciar Entrenador en Vivo'}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('calendar')}
              className="btn-secondary w-full sm:w-auto"
            >
              <CalendarDays className="h-4 w-4" />
              Ver plan de 180 días
            </button>
          </div>
        </div>

        {/* Columna derecha: Progreso global + Regla clínica semanal */}
        <div className="flex flex-col gap-4 lg:col-span-4">
          <div className="glass-card flex items-center gap-4 p-5">
            <ProgressRing
              progress={globalPct}
              size={102}
              strokeWidth={9}
              label={`${completedCount}`}
              sublabel="de 180 días"
            />
            <div className="min-w-0 flex-1 space-y-1.5">
              <p className="font-display text-base font-bold">Nivel {levelInfo.level}</p>
              <p className="truncate text-xs text-slate-500 dark:text-slate-400">{levelInfo.title}</p>
              <div className="flex flex-wrap gap-2 pt-1 text-xs font-bold">
                <span className="inline-flex items-center gap-1 rounded-lg bg-amber-500/15 px-2 py-1 text-amber-600 dark:text-amber-300">
                  <Flame className="h-3.5 w-3.5" /> Racha: {state.streak.current}
                </span>
                <span className="inline-flex items-center gap-1 rounded-lg bg-blue-500/15 px-2 py-1 text-blue-600 dark:text-blue-300">
                  <Award className="h-3.5 w-3.5" /> {unlockedBadgesCount}/{badges.length}
                </span>
              </div>
            </div>
          </div>

          {/* Tarjeta Regla de Progresión Semanal EVA */}
          <div className={`rounded-2xl border p-4 ${progressionStyle[progression.status]}`}>
            <div className="flex items-start gap-2.5">
              {progression.status === 'regress' ? (
                <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" />
              ) : (
                <TrendingUp className="mt-0.5 h-5 w-5 shrink-0" />
              )}
              <div>
                <p className="font-display text-sm font-bold">{progression.title}</p>
                <p className="mt-1 text-xs leading-relaxed opacity-90">{progression.message}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accesos rápidos a módulos */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <button
          type="button"
          onClick={() => onNavigate('session20')}
          className="glass-card group border-emerald-700/50 bg-emerald-50 p-5 text-left transition hover:border-emerald-700 dark:border-emerald-500/40 dark:bg-emerald-500/15"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-700 to-blue-700 text-white shadow-glow-emerald dark:from-emerald-500 dark:to-blue-500">
            <Timer className="h-6 w-6" />
          </div>
          <h3 className="mt-3 font-display text-lg font-extrabold text-emerald-950 dark:text-emerald-300">
            Generar sesión de 20 min
          </h3>
          <p className="mt-1 text-sm text-slate-800 dark:text-slate-300">
            4 bloques estructurados (Movilidad → Activación → Fuerza → Descarga) listos para entrenar ya.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('gait')}
          className="glass-card group p-5 text-left transition hover:border-emerald-700"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-400">
            <Footprints className="h-6 w-6" />
          </div>
          <h3 className="mt-3 font-display text-lg font-bold text-slate-950 group-hover:text-emerald-800 dark:text-white dark:group-hover:text-emerald-400">
            Reeducación de la marcha
          </h3>
          <p className="mt-1 text-sm text-slate-700 dark:text-slate-400">
            Eje de cabeza, pasos cortos, transición talón-punta, tibial anterior y 4 mini-rutinas guiadas.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('library')}
          className="glass-card group p-5 text-left transition hover:border-blue-700"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-400">
            <BookOpen className="h-6 w-6" />
          </div>
          <h3 className="mt-3 font-display text-lg font-bold text-slate-950 group-hover:text-blue-800 dark:text-white dark:group-hover:text-blue-400">
            Biblioteca ({TOTAL_EXERCISES} ejercicios)
          </h3>
          <p className="mt-1 text-sm text-slate-700 dark:text-slate-400">
            Filtra por TRX, gomas/minibands, casa, pelota miofascial, fase, zona y tus favoritos.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('anatomy')}
          className="glass-card group p-5 text-left transition hover:border-blue-700"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-100 text-blue-800 dark:bg-blue-500/15 dark:text-blue-400">
            <BookOpen className="h-6 w-6" />
          </div>
          <h3 className="mt-3 font-display text-lg font-bold text-slate-950 group-hover:text-blue-800 dark:text-white dark:group-hover:text-blue-400">
            Anatomía ({TOTAL_GLOSSARY_ITEMS} fichas)
          </h3>
          <p className="mt-1 text-sm text-slate-700 dark:text-slate-400">
            Mapa corporal interactivo, músculos, huesos, articulaciones, flashcards y mini test clínico.
          </p>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('progress')}
          className="glass-card group p-5 text-left transition hover:border-emerald-700"
        >
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-slate-100 text-emerald-800 dark:bg-emerald-500/15 dark:text-emerald-400">
            <Activity className="h-6 w-6" />
          </div>
          <h3 className="mt-3 font-display text-lg font-bold text-slate-950 group-hover:text-emerald-800 dark:text-white dark:group-hover:text-emerald-400">
            Evolución EVA e Insignias
          </h3>
          <p className="mt-1 text-sm text-slate-700 dark:text-slate-400">
            Visualiza tu curva de dolor en cadera y rodilla derecha, cumplimiento por fase y logros.
          </p>
        </button>
      </section>

      {/* Sección 11 · Equipo Profesional y Avatares de Rubén */}
      <section className="glass-panel space-y-4 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
              Acompañamiento visual y clínico
            </p>
            <h2 className="font-display text-xl font-extrabold text-slate-950 dark:text-white">
              Equipo profesional y tu guía diaria
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['saludando', 'demostrando', 'senalando', 'celebrando'].map((poseKey) => (
              <button
                key={poseKey}
                type="button"
                onClick={() => setRubenPose(poseKey)}
                className={`rounded-xl px-2.5 py-1 text-xs font-bold capitalize transition ${
                  rubenPose === poseKey
                    ? 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950'
                    : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                }`}
              >
                {poseKey}
              </button>
            ))}
          </div>
        </div>

        <CoachBubble
          memberId="ruben-araico"
          pose={rubenPose}
          title={`Rubén te recomienda (${rubenPose})`}
        />

        <div className="grid gap-3 md:grid-cols-3">
          {TEAM_MEMBERS.map((member) => {
            const firstPose = Object.keys(member.poses)[0];
            return (
              <div
                key={member.id}
                className="flex items-start gap-3 rounded-2xl border border-slate-300 bg-slate-50 p-3.5 dark:border-slate-700 dark:bg-slate-800/60"
              >
                <ProfessionalAvatar
                  memberId={member.id}
                  pose={member.id === 'ruben-araico' ? rubenPose : firstPose}
                  size="md"
                />
                <div className="min-w-0">
                  <p className="font-display text-sm font-extrabold text-slate-950 dark:text-white">
                    {member.nombre}
                  </p>
                  <p className="text-[11px] font-bold text-emerald-800 dark:text-emerald-400">
                    {member.rol}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-slate-700 dark:text-slate-300">
                    {member.saludo}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
