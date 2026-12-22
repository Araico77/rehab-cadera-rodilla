import React, { useState } from 'react';
import {
  CheckCircle2,
  Moon,
  RotateCcw,
  Settings,
  Sun,
  User,
  Volume2
} from 'lucide-react';
import { useAppState } from '../hooks/useAppState.js';
import { testAudioProfile } from '../lib/audio.js';
import { speakSpanish } from '../lib/speech.js';
import ClinicalDisclaimer from '../components/ClinicalDisclaimer.jsx';
import BackupProgressCard from '../components/BackupProgressCard.jsx';

export default function SettingsPage() {
  const { state, updatePreferences, resetAll } = useAppState();
  const { preferences, profile } = state;
  const [feedback, setFeedback] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-800 dark:text-blue-400">
          <Settings className="h-4 w-4" /> Preferencias y respaldo offline
        </p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-slate-950 dark:text-white sm:text-3xl">
          Ajustes y Copia de Seguridad
        </h1>
      </div>

      {/* Copia de seguridad y recuperación JSON destacada arriba */}
      <BackupProgressCard />

      {/* Perfil y tema */}
      <section className="glass-card flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-700 to-blue-700 text-white dark:from-emerald-500 dark:to-blue-500">
            <User className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-slate-950 dark:text-white">{profile.name}</h2>
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-400">
              GitHub: {profile.githubUser} · {profile.age} años · Foco: {profile.targetSide}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => updatePreferences({ theme: 'light', themeVersion: 2 })}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold ${
              preferences.theme === 'light'
                ? 'bg-emerald-700 text-white'
                : 'border border-slate-300 text-slate-800 dark:border-slate-700 dark:text-slate-200'
            }`}
          >
            <Sun className="h-4 w-4" /> Fondo blanco
          </button>
          <button
            type="button"
            onClick={() => updatePreferences({ theme: 'dark', themeVersion: 2 })}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold ${
              preferences.theme === 'dark'
                ? 'bg-emerald-500 text-slate-950'
                : 'border border-slate-300 text-slate-800 dark:border-slate-700 dark:text-slate-200'
            }`}
          >
            <Moon className="h-4 w-4" /> Modo oscuro
          </button>
        </div>
      </section>

      {/* Audio y Voz */}
      <section className="glass-card space-y-4 p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="flex items-center gap-2 font-display text-lg font-bold text-slate-950 dark:text-white">
            <Volume2 className="h-5 w-5 text-emerald-700 dark:text-emerald-400" /> Audio (Web Audio API) y Voz (es-ES)
          </h2>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() =>
                testAudioProfile(preferences.soundProfile === 'mute' ? 'gym' : preferences.soundProfile, preferences.volume)
              }
              className="btn-secondary !py-1.5 text-xs"
            >
              Probar sonido
            </button>
            <button
              type="button"
              onClick={() =>
                speakSpanish('Hola Rubén, el asistente de voz en español está listo para tu sesión.', {
                  enabled: true,
                  volume: preferences.volume,
                  rate: preferences.voiceRate
                })
              }
              className="btn-secondary !py-1.5 text-xs"
            >
              Probar voz
            </button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-3">
          {[
            { id: 'gym', title: 'Clásico gimnasio', desc: 'Pitidos 3-2-1 nítidos y chicharra electrónica.' },
            { id: 'boxing', title: 'Campana de boxeo', desc: 'Campana metálica sintetizada de inicio y fin.' },
            { id: 'mute', title: 'Silenciar', desc: 'Sin efectos sonoros (mantiene señales visuales).' }
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => updatePreferences({ soundProfile: opt.id })}
              className={`rounded-2xl border p-3.5 text-left transition ${
                preferences.soundProfile === opt.id
                  ? 'border-emerald-700 bg-emerald-50 dark:border-emerald-500 dark:bg-emerald-500/15'
                  : 'border-slate-300 bg-white dark:border-slate-700/70 dark:bg-slate-800/50'
              }`}
            >
              <p className="font-display text-sm font-bold text-slate-950 dark:text-white">{opt.title}</p>
              <p className="mt-1 text-xs text-slate-700 dark:text-slate-400">{opt.desc}</p>
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="settings-volume" className="block text-xs font-bold text-slate-900 dark:text-slate-200">
              Volumen maestro ({Math.round(preferences.volume * 100)}%)
            </label>
            <input
              id="settings-volume"
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={preferences.volume}
              onChange={(e) => updatePreferences({ volume: Number(e.target.value) })}
              className="mt-2 w-full accent-emerald-700 dark:accent-emerald-500"
            />
          </div>

          <div className="space-y-2">
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-bold text-slate-900 dark:text-slate-100">
              <input
                type="checkbox"
                checked={preferences.voiceEnabled}
                onChange={(e) => updatePreferences({ voiceEnabled: e.target.checked })}
                className="h-4 w-4 accent-emerald-700 dark:accent-emerald-500"
              />
              Activar voz guía en español (ejercicios y cambios de lado)
            </label>

            <div>
              <label htmlFor="bilateral-order" className="block text-xs font-bold text-slate-700 dark:text-slate-400">
                Orden automático en ejercicios bilaterales
              </label>
              <select
                id="bilateral-order"
                value={preferences.bilateralOrder}
                onChange={(e) => updatePreferences({ bilateralOrder: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <option value="right-first">Pierna derecha → 5 s → Pierna izquierda</option>
                <option value="healthy-first">Lado sano primero: Pierna izquierda → 5 s → Pierna derecha</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Reinicio seguro */}
      <section className="glass-card p-5">
        <h2 className="font-display text-base font-bold text-slate-950 dark:text-white">Zona de reinicio</h2>
        <p className="mt-1 text-xs text-slate-700 dark:text-slate-400">
          Antes de reiniciar, descarga una copia de seguridad en JSON arriba para no perder tus datos.
        </p>

        <div className="mt-3">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-red-700 hover:underline dark:text-red-400"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reiniciar todo el progreso desde el Día 1
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3 rounded-xl border border-red-600/40 bg-red-50 p-3 text-xs dark:bg-red-500/10">
              <span className="font-bold text-red-900 dark:text-red-200">
                ¿Seguro? Se borrarán los días completados y registros EVA locales.
              </span>
              <button
                type="button"
                onClick={() => {
                  resetAll();
                  setConfirmReset(false);
                  setFeedback({ type: 'ok', text: 'Progreso reiniciado al Día 1.' });
                }}
                className="rounded-lg bg-red-700 px-3 py-1.5 font-bold text-white"
              >
                Sí, reiniciar
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>

        {feedback && (
          <div
            role="status"
            className="mt-3 flex items-center gap-2 rounded-xl border border-emerald-700/35 bg-emerald-50 px-3.5 py-2 text-xs font-bold text-emerald-950 dark:bg-emerald-500/15 dark:text-emerald-200"
          >
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700" />
            {feedback.text}
          </div>
        )}
      </section>

      <ClinicalDisclaimer />
    </div>
  );
}
