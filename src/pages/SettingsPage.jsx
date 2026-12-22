import React, { useRef, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Moon,
  RotateCcw,
  Settings,
  Sun,
  Upload,
  User,
  Volume2
} from 'lucide-react';
import { useAppState } from '../hooks/useAppState.js';
import { testAudioProfile } from '../lib/audio.js';
import { speakSpanish } from '../lib/speech.js';
import ClinicalDisclaimer from '../components/ClinicalDisclaimer.jsx';

export default function SettingsPage() {
  const { state, updatePreferences, exportJson, importJson, resetAll } = useAppState();
  const { preferences, profile } = state;
  const fileInputRef = useRef(null);
  const [feedback, setFeedback] = useState(null);
  const [confirmReset, setConfirmReset] = useState(false);

  const handleDownloadBackup = () => {
    const json = exportJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rehabpro180-ruben-araico-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({ type: 'ok', text: 'Copia de seguridad JSON descargada correctamente.' });
  };

  const handleImportFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const result = importJson(String(reader.result || ''));
      if (result.ok) {
        setFeedback({ type: 'ok', text: 'Progreso importado y restaurado con éxito.' });
      } else {
        setFeedback({ type: 'err', text: result.error });
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          <Settings className="h-4 w-4" /> Preferencias y respaldo offline
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">Ajustes y Respaldo JSON</h1>
      </div>

      {/* Perfil */}
      <section className="glass-card flex flex-wrap items-center justify-between gap-4 p-5">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-500 to-blue-500 text-white">
            <User className="h-6 w-6" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold">{profile.name}</h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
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
          <h2 className="flex items-center gap-2 font-display text-lg font-bold">
            <Volume2 className="h-5 w-5 text-emerald-500" /> Audio (Web Audio API) y Voz (es-ES)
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
                  ? 'border-emerald-500 bg-emerald-500/15'
                  : 'border-slate-200/80 bg-slate-50 dark:border-slate-700/70 dark:bg-slate-800/50'
              }`}
            >
              <p className="font-display text-sm font-bold">{opt.title}</p>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{opt.desc}</p>
            </button>
          ))}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="settings-volume" className="block text-xs font-semibold">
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
              className="mt-2 w-full accent-emerald-500"
            />
          </div>

          <div className="space-y-2">
            <label className="flex cursor-pointer items-center gap-2.5 text-sm font-semibold">
              <input
                type="checkbox"
                checked={preferences.voiceEnabled}
                onChange={(e) => updatePreferences({ voiceEnabled: e.target.checked })}
                className="h-4 w-4 accent-emerald-500"
              />
              Activar voz guía en español (ejercicios y cambios de lado)
            </label>

            <div>
              <label htmlFor="bilateral-order" className="block text-xs font-semibold text-slate-500">
                Orden automático en ejercicios bilaterales
              </label>
              <select
                id="bilateral-order"
                value={preferences.bilateralOrder}
                onChange={(e) => updatePreferences({ bilateralOrder: e.target.value })}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold dark:border-slate-700 dark:bg-slate-900"
              >
                <option value="right-first">Pierna derecha → 5 s → Pierna izquierda</option>
                <option value="healthy-first">Lado sano primero: Pierna izquierda → 5 s → Pierna derecha</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Exportar e Importar JSON */}
      <section className="glass-card space-y-4 p-5">
        <div>
          <h2 className="font-display text-lg font-bold">Exportar e importar progreso (JSON)</h2>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Todos tus datos se guardan localmente en tu dispositivo (100% privado y offline). Descarga copias
            periódicas para cambiar de móvil o navegador sin perder tu historial de 180 días.
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={handleDownloadBackup} className="btn-primary text-sm">
            <Download className="h-4 w-4" /> Exportar progreso (.json)
          </button>

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="btn-secondary text-sm"
          >
            <Upload className="h-4 w-4" /> Importar copia (.json)
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json,.json"
            onChange={handleImportFile}
            className="hidden"
          />
        </div>

        {feedback && (
          <div
            role="status"
            className={`flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold ${
              feedback.type === 'ok'
                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300'
                : 'bg-red-500/15 text-red-700 dark:text-red-300'
            }`}
          >
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            {feedback.text}
          </div>
        )}

        {/* Reinicio seguro */}
        <div className="border-t border-slate-200/70 pt-4 dark:border-slate-800">
          {!confirmReset ? (
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:underline dark:text-red-400"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Reiniciar todo el progreso desde el Día 1
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3 rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-xs">
              <span className="font-semibold text-red-700 dark:text-red-200">
                ¿Seguro? Se borrarán los días completados y registros EVA locales.
              </span>
              <button
                type="button"
                onClick={() => {
                  resetAll();
                  setConfirmReset(false);
                  setFeedback({ type: 'ok', text: 'Progreso reiniciado al Día 1.' });
                }}
                className="rounded-lg bg-red-600 px-3 py-1.5 font-bold text-white"
              >
                Sí, reiniciar
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="rounded-lg bg-slate-200 px-3 py-1.5 font-bold text-slate-800 dark:bg-slate-800 dark:text-slate-200"
              >
                Cancelar
              </button>
            </div>
          )}
        </div>
      </section>

      <ClinicalDisclaimer />
    </div>
  );
}
