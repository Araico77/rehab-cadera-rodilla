import React, { useEffect, useState } from 'react';
import { AppStateProvider, useAppState } from './hooks/useAppState.js';
import { PLAN_BY_DAY } from './data/plan.js';
import { EXERCISES_BY_ID } from './data/exercises.js';
import Layout from './components/Layout.jsx';
import ExerciseDetailModal from './components/ExerciseDetailModal.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import Session20Page from './pages/Session20Page.jsx';
import WorkoutPage from './pages/WorkoutPage.jsx';
import CalendarPage from './pages/CalendarPage.jsx';
import LibraryPage from './pages/LibraryPage.jsx';
import GlossaryPage from './pages/GlossaryPage.jsx';
import GaitPage from './pages/GaitPage.jsx';
import ProgressPage from './pages/ProgressPage.jsx';
import EvidencePage from './pages/EvidencePage.jsx';
import SettingsPage from './pages/SettingsPage.jsx';

const VALID_TABS = new Set([
  'dashboard',
  'session20',
  'workout',
  'calendar',
  'library',
  'anatomy',
  'gait',
  'progress',
  'evidence',
  'settings'
]);

function getInitialTabFromHash() {
  const hash = window.location.hash.replace(/^#\/?/, '');
  return VALID_TABS.has(hash) ? hash : 'dashboard';
}

function AppShell() {
  const { state, toggleFavorite } = useAppState();
  const [activeTab, setActiveTab] = useState(() => getInitialTabFromHash());
  const [inspectedExercise, setInspectedExercise] = useState(null);
  const [customSession, setCustomSession] = useState(null);
  const [selectedGlossaryId, setSelectedGlossaryId] = useState(null);

  const handleOpenGlossaryItem = (glossaryId) => {
    setInspectedExercise(null);
    setSelectedGlossaryId(glossaryId);
    navigate('anatomy');
  };

  const navigate = (tab) => {
    const safeTab = VALID_TABS.has(tab) ? tab : 'dashboard';
    setActiveTab(safeTab);
    window.history.replaceState(null, '', `#/${safeTab}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  useEffect(() => {
    const onHashChange = () => {
      setActiveTab(getInitialTabFromHash());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleLaunchDay = (dayNum) => {
    const dayPlan = PLAN_BY_DAY[dayNum] || PLAN_BY_DAY[1];
    setCustomSession({
      title: `Día ${dayPlan.dia} · ${dayPlan.titulo}`,
      subtitle: dayPlan.enfoque,
      dayNumber: dayPlan.dia,
      phase: dayPlan.fase,
      duracionMin: dayPlan.duracionMin,
      xpReward: dayPlan.xpRecompensa,
      isGaitRoutine: false,
      autoStart: false,
      exercises: dayPlan.ejerciciosIds.map((id) => EXERCISES_BY_ID[id]).filter(Boolean)
    });
    navigate('workout');
  };

  const handleLaunch20MinSession = (session20) => {
    setCustomSession({
      title: session20.title,
      subtitle: session20.subtitle,
      dayNumber: null,
      phase: session20.phase,
      duracionMin: session20.totalMinutes,
      xpReward: session20.xpReward,
      isGaitRoutine: session20.goalId === 'marcha',
      autoStart: true,
      exercises: session20.exercises
    });
    navigate('workout');
  };

  const handleLaunchWeeklySession = (session, phase) => {
    setCustomSession({
      title: `${session.diaLabel} · ${session.titulo}`,
      subtitle: `${session.foco} (${session.rpe})`,
      dayNumber: null,
      phase: phase || 1,
      duracionMin: session.duracionMin,
      xpReward: 150,
      isGaitRoutine: false,
      autoStart: false,
      exercises: session.exercises
    });
    navigate('workout');
  };

  const handleStartGaitRoutine = (routine) => {
    setCustomSession({
      title: routine.titulo,
      subtitle: routine.objetivo,
      dayNumber: null,
      phase: 1,
      duracionMin: routine.duracionMin,
      xpReward: 70,
      isGaitRoutine: true,
      autoStart: true,
      exercises: routine.ejerciciosIds.map((id) => EXERCISES_BY_ID[id]).filter(Boolean)
    });
    navigate('workout');
  };

  const handleStartSingleExercise = (exercise) => {
    setInspectedExercise(null);
    setCustomSession({
      title: `Práctica enfocada · ${exercise.nombreCorto}`,
      subtitle: exercise.objetivo,
      dayNumber: null,
      phase: exercise.fase,
      duracionMin: 5,
      xpReward: 40,
      isGaitRoutine: exercise.zona === 'marcha',
      autoStart: true,
      exercises: [exercise]
    });
    navigate('workout');
  };

  return (
    <Layout activeTab={activeTab} onNavigate={navigate}>
      {activeTab === 'dashboard' && (
        <DashboardPage
          onNavigate={navigate}
          onLaunchDay={handleLaunchDay}
          onOpenExercise={setInspectedExercise}
        />
      )}

      {activeTab === 'session20' && (
        <Session20Page
          onLaunch20MinSession={handleLaunch20MinSession}
          onOpenExercise={setInspectedExercise}
        />
      )}

      {activeTab === 'workout' && (
        <WorkoutPage
          customSession={customSession}
          onClearCustomSession={() => setCustomSession(null)}
          onNavigate={navigate}
          onOpenExercise={setInspectedExercise}
          onSelectMuscle={handleOpenGlossaryItem}
        />
      )}

      {activeTab === 'calendar' && (
        <CalendarPage
          onLaunchDay={handleLaunchDay}
          onOpenExercise={setInspectedExercise}
        />
      )}

      {activeTab === 'library' && (
        <LibraryPage
          onOpenExercise={setInspectedExercise}
          onStartSingleExercise={handleStartSingleExercise}
        />
      )}

      {activeTab === 'anatomy' && (
        <GlossaryPage
          initialSelectedId={selectedGlossaryId}
          onOpenExercise={setInspectedExercise}
        />
      )}

      {activeTab === 'gait' && (
        <GaitPage
          onStartGaitRoutine={handleStartGaitRoutine}
          onOpenExercise={setInspectedExercise}
          onSelectMuscle={handleOpenGlossaryItem}
        />
      )}

      {activeTab === 'progress' && (
        <ProgressPage onLaunchWeeklySession={handleLaunchWeeklySession} />
      )}

      {activeTab === 'evidence' && <EvidencePage />}

      {activeTab === 'settings' && <SettingsPage />}

      {inspectedExercise && (
        <ExerciseDetailModal
          exercise={inspectedExercise}
          isFavorite={state.favorites.includes(inspectedExercise.id)}
          onToggleFavorite={toggleFavorite}
          onStartSingle={handleStartSingleExercise}
          onSelectMuscle={handleOpenGlossaryItem}
          onClose={() => setInspectedExercise(null)}
        />
      )}
    </Layout>
  );
}

export default function App() {
  return (
    <AppStateProvider>
      <AppShell />
    </AppStateProvider>
  );
}
