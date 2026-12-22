import React, { useEffect, useState } from 'react';
import {
  Activity,
  BookMarked,
  BookOpen,
  BookOpenCheck,
  CalendarDays,
  DatabaseBackup,
  Download,
  Flame,
  Footprints,
  Home,
  Moon,
  PlayCircle,
  Settings,
  Sparkles,
  Sun,
  Timer,
  Trophy
} from 'lucide-react';
import { useAppState } from '../hooks/useAppState.js';
import { useInstallPrompt } from '../hooks/useInstallPrompt.js';
import { getPhaseForDay, TOTAL_DAYS } from '../data/plan.js';
import { FASES_INFO } from '../data/exercises.js';
import { getLevelInfo, POSTURAL_CUES } from '../lib/progression.js';
import BackupProgressCard from './BackupProgressCard.jsx';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Inicio', icon: Home },
  { id: 'session20', label: '20 Min', icon: Timer },
  { id: 'workout', label: 'Entrenar', icon: PlayCircle },
  { id: 'calendar', label: '180 Días', icon: CalendarDays },
  { id: 'library', label: 'Ejercicios', icon: BookOpen },
  { id: 'anatomy', label: 'Anatomía', icon: BookOpenCheck },
  { id: 'gait', label: 'Marcha', icon: Footprints },
  { id: 'progress', label: 'Progreso', icon: Activity },
  { id: 'evidence', label: 'Fuentes', icon: BookMarked }
];

export default function Layout({ activeTab, onNavigate, children }) {
  const { state, updatePreferences } = useAppState();
  const { canInstall, isInstalled, promptInstall } = useInstallPrompt();
  const [cueIndex, setCueIndex] = useState(0);
  const [installFeedback, setInstallFeedback] = useState('');
  const [backupModalOpen, setBackupModalOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setCueIndex((i) => (i + 1) % POSTURAL_CUES.length);
    }, 9000);
    return () => clearInterval(timer);
  }, []);

  const currentPhase = getPhaseForDay(state.currentDay);
  const phaseInfo = FASES_INFO[currentPhase];
  const levelInfo = getLevelInfo(state.totalXp);
  const completedCount = Object.keys(state.completedDays).length;
  const globalPct = Math.round((completedCount / TOTAL_DAYS) * 100);

  const handleInstallClick = async () => {
    if (canInstall) {
      await promptInstall();
      return;
    }
    setInstallFeedback(
      'Para instalar offline: abre el menú del navegador y elige "Añadir a pantalla de inicio" o "Instalar aplicación".'
    );
    setTimeout(() => setInstallFeedback(''), 6000);
  };

  return (
    <div className="min-h-screen bg-white text-slate-950 dark:bg-[#0F172A] dark:text-slate-100">
      {/* Fondo ambiental muy sutil solo visible en modo oscuro */}
      <div className="pointer-events-none fixed inset-0 hidden overflow-hidden dark:block" aria-hidden="true">
        <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="absolute -right-24 top-36 h-96 w-96 rounded-full bg-blue-500/15 blur-3xl" />
      </div>

      <div className="relative flex min-h-screen">
        {/* Navegación lateral (escritorio) */}
        <aside
          aria-label="Navegación principal"
          className="hidden w-64 shrink-0 flex-col border-r border-slate-300 bg-white p-5 dark:border-slate-800 dark:bg-[#0F172A] lg:flex"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-700 to-blue-700 text-white shadow-glow-emerald dark:from-emerald-500 dark:to-blue-500">
              <Activity className="h-6 w-6" />
            </div>
            <div>
              <p className="font-display text-xl font-extrabold tracking-tight text-slate-950 dark:text-white">
                RehabPro 180
              </p>
              <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">Rubén Araico</p>
            </div>
          </div>

          <nav className="mt-7 flex-1 space-y-1.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-3 text-left text-base font-bold transition ${
                    isActive
                      ? 'bg-emerald-700 text-white shadow-sm dark:bg-emerald-500/20 dark:text-emerald-300 dark:ring-1 dark:ring-emerald-500/40'
                      : 'text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70'
                  }`}
                >
                  <Icon className={`h-5 w-5 ${isActive ? 'text-white dark:text-emerald-400' : 'text-slate-700 dark:text-slate-300'}`} />
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Tarjeta Nivel + Ajustes */}
          <div className="mt-4 space-y-3">
            <div className="rounded-2xl border border-slate-300 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-[#1E293B]/80">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="inline-flex items-center gap-1 text-emerald-800 dark:text-emerald-400">
                  <Trophy className="h-3.5 w-3.5" /> Nivel {levelInfo.level}
                </span>
                <span className="text-slate-700 dark:text-slate-300">{state.totalXp} XP</span>
              </div>
              <p className="mt-1 truncate text-xs font-bold text-slate-900 dark:text-slate-200">
                {levelInfo.title}
              </p>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-blue-600"
                  style={{ width: `${levelInfo.progressPct}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('settings')}
              className={`flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-bold transition ${
                activeTab === 'settings'
                  ? 'bg-slate-900 text-white dark:bg-slate-700'
                  : 'text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800/70'
              }`}
            >
              <Settings className="h-4 w-4" />
              Ajustes y Respaldo
            </button>
          </div>
        </aside>

        {/* Columna principal */}
        <div className="flex min-w-0 flex-1 flex-col pb-24 lg:pb-8">
          {/* Barra superior global de estado y motivación */}
          <header className="sticky top-0 z-30 border-b border-slate-300 bg-white/95 px-3 py-3 backdrop-blur-md dark:border-slate-800 dark:bg-[#0F172A]/95 sm:px-6">
            <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2.5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="font-display text-base font-extrabold text-emerald-800 dark:text-emerald-400 sm:text-lg">
                    Día {state.currentDay} de {TOTAL_DAYS}
                  </span>
                  <span className="text-slate-500">·</span>
                  <span className="truncate text-sm font-bold text-slate-900 dark:text-slate-100 sm:text-base">
                    {phaseInfo.nombre}
                  </span>
                </div>
                <div className="mt-1 flex items-center gap-2">
                  <div className="h-2 w-32 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800 sm:w-52">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-emerald-600 to-blue-600 transition-all duration-500"
                      style={{ width: `${Math.max(2, globalPct)}%` }}
                    />
                  </div>
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                    {completedCount}/180 ({globalPct}%)
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:gap-2">
                {/* Racha */}
                <div
                  className="inline-flex items-center gap-1 rounded-xl border border-amber-600/40 bg-amber-50 px-2.5 py-1.5 text-xs font-bold text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/15 dark:text-amber-300"
                  title="Racha actual de días seguidos"
                >
                  <Flame className="h-4 w-4 text-amber-600 dark:text-amber-400" />
                  <span>{state.streak.current} d</span>
                </div>

                {/* Botón rápido Copia de seguridad JSON */}
                <button
                  type="button"
                  onClick={() => setBackupModalOpen(true)}
                  aria-label="Abrir copia de seguridad y recuperación JSON"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-blue-700 bg-blue-50 px-2.5 py-1.5 text-xs font-bold text-blue-950 transition hover:bg-blue-100 dark:border-blue-500/40 dark:bg-blue-500/15 dark:text-blue-200"
                >
                  <DatabaseBackup className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Copia JSON</span>
                  <span className="sm:hidden">JSON</span>
                </button>

                {/* Botón Instalar app (PWA) */}
                {!isInstalled && (
                  <button
                    type="button"
                    onClick={handleInstallClick}
                    className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-700 bg-emerald-50 px-2.5 py-1.5 text-xs font-bold text-emerald-900 transition hover:bg-emerald-100 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-300"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Instalar app</span>
                    <span className="sm:hidden">Instalar</span>
                  </button>
                )}

                {/* Tema claro / oscuro */}
                <button
                  type="button"
                  onClick={() =>
                    updatePreferences({
                      theme: state.preferences.theme === 'dark' ? 'light' : 'dark',
                      themeVersion: 2
                    })
                  }
                  aria-label={
                    state.preferences.theme === 'dark' ? 'Cambiar a fondo blanco' : 'Cambiar a modo oscuro'
                  }
                  className="rounded-xl border border-slate-300 bg-white p-2 text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                >
                  {state.preferences.theme === 'dark' ? (
                    <Sun className="h-4 w-4 text-amber-400" />
                  ) : (
                    <Moon className="h-4 w-4 text-slate-800" />
                  )}
                </button>

                {/* Acceso rápido a ajustes en móvil */}
                <button
                  type="button"
                  onClick={() => onNavigate('settings')}
                  aria-label="Abrir ajustes y respaldo"
                  className="rounded-xl border border-slate-300 bg-white p-2 text-slate-900 transition hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 lg:hidden"
                >
                  <Settings className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Frase postural rotativa */}
            <div className="mx-auto mt-2.5 flex max-w-6xl items-center gap-2 rounded-xl border border-emerald-700/20 bg-emerald-50 px-3 py-1.5 text-xs text-slate-900 dark:border-emerald-500/20 dark:bg-emerald-500/10 dark:text-slate-200">
              <Sparkles className="h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" aria-hidden="true" />
              <p className="truncate font-semibold" aria-live="polite">
                {POSTURAL_CUES[cueIndex]}
              </p>
            </div>

            {installFeedback && (
              <div className="mx-auto mt-2 max-w-6xl rounded-xl border border-blue-700/30 bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-950 dark:border-blue-500/30 dark:bg-blue-500/10 dark:text-blue-200">
                {installFeedback}
              </div>
            )}
          </header>

          {/* Contenido principal */}
          <main className="mx-auto w-full max-w-6xl flex-1 px-3.5 py-5 sm:px-6 sm:py-7">
            {children}
          </main>
        </div>
      </div>

      {/* Modal rápido de Copia de Seguridad y Recuperación JSON */}
      {backupModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Copia de seguridad y recuperación JSON"
        >
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto">
            <BackupProgressCard onClose={() => setBackupModalOpen(false)} />
          </div>
        </div>
      )}

      {/* Navegación inferior estilo app en móvil (scroll horizontal fluido para 8 secciones) */}
      <nav
        aria-label="Navegación móvil"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-300 bg-white px-1 pb-[env(safe-area-inset-bottom)] pt-1.5 shadow-[0_-4px_16px_rgba(15,23,42,0.06)] dark:border-slate-800 dark:bg-[#0F172A]/95 lg:hidden"
      >
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-1 overflow-x-auto px-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`flex min-h-[54px] min-w-[58px] flex-1 flex-col items-center justify-center rounded-xl px-1 py-1 text-[11px] font-bold leading-tight transition ${
                  isActive
                    ? 'bg-emerald-700 text-white dark:bg-emerald-500/20 dark:text-emerald-300'
                    : 'text-slate-800 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
                }`}
              >
                <Icon className={`h-5 w-5 ${isActive ? 'text-white dark:text-emerald-400' : 'text-slate-700 dark:text-slate-300'}`} />
                <span className="mt-0.5 whitespace-nowrap">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
