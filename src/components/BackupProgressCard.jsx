import React, { useRef, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  ClipboardCopy,
  DatabaseBackup,
  Download,
  FileJson,
  RotateCcw,
  ShieldCheck,
  Upload,
  X
} from 'lucide-react';
import { useAppState } from '../hooks/useAppState.js';

function formatBackupDate(isoString) {
  if (!isoString) return null;
  try {
    return new Intl.DateTimeFormat('es-ES', {
      dateStyle: 'medium',
      timeStyle: 'short'
    }).format(new Date(isoString));
  } catch {
    return isoString;
  }
}

/**
 * Componente completo de Copia de Seguridad y Recuperación de Progreso en JSON.
 * - Descarga archivo .json con fecha
 * - Copia JSON al portapapeles (útil en móvil)
 * - Recupera desde archivo .json o pegando texto JSON
 * - Previsualiza el contenido antes de sobrescribir
 * - Guarda instantánea previa automática con botón "Deshacer restauración"
 */
export default function BackupProgressCard({ onClose = null, compact = false }) {
  const { state, exportJson, previewBackup, importJson, undoLastRestore, hasRestoreSnapshot } = useAppState();
  const fileInputRef = useRef(null);

  const [pasteMode, setPasteMode] = useState(false);
  const [pastedJson, setPastedJson] = useState('');
  const [pendingRestore, setPendingRestore] = useState(null); // { rawText, preview }
  const [feedback, setFeedback] = useState(null);
  const [canUndo, setCanUndo] = useState(() => hasRestoreSnapshot());

  const completedCount = Object.keys(state.completedDays || {}).length;
  const lastBackupLabel = formatBackupDate(state.lastBackupAt);

  const handleDownloadJson = () => {
    const json = exportJson();
    const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const stamp = new Date().toISOString().slice(0, 10);
    const a = document.createElement('a');
    a.href = url;
    a.download = `rehabpro180-copia-seguridad-${stamp}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setFeedback({
      type: 'ok',
      text: `Copia de seguridad descargada: rehabpro180-copia-seguridad-${stamp}.json`
    });
  };

  const handleCopyJson = async () => {
    try {
      const json = exportJson();
      await navigator.clipboard.writeText(json);
      setFeedback({
        type: 'ok',
        text: 'Copia JSON copiada al portapapeles. Puedes pegarla en Notas, Drive o correo.'
      });
    } catch {
      setFeedback({
        type: 'err',
        text: 'No se pudo acceder al portapapeles. Usa el botón "Descargar copia (.json)".'
      });
    }
  };

  const handleValidateCandidate = (rawText) => {
    const res = previewBackup(rawText);
    if (!res.ok) {
      setPendingRestore(null);
      setFeedback({ type: 'err', text: res.error });
      return;
    }
    setFeedback(null);
    setPendingRestore({ rawText, preview: res });
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      handleValidateCandidate(String(reader.result || ''));
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleConfirmRestore = () => {
    if (!pendingRestore) return;
    const res = importJson(pendingRestore.rawText);
    if (res.ok) {
      setPendingRestore(null);
      setPastedJson('');
      setPasteMode(false);
      setCanUndo(true);
      setFeedback({
        type: 'ok',
        text: `¡Progreso recuperado! Restaurado Día ${res.summary.currentDay} de 180 (${res.summary.completedDaysCount} días completados y ${res.summary.evaLogsCount} registros EVA).`
      });
    } else {
      setFeedback({ type: 'err', text: res.error });
    }
  };

  const handleUndoRestore = () => {
    const res = undoLastRestore();
    if (res.ok) {
      setCanUndo(false);
      setFeedback({
        type: 'ok',
        text: 'Restauración deshecha: has vuelto exactamente al progreso anterior.'
      });
    }
  };

  return (
    <section className={`glass-panel relative ${compact ? 'p-4' : 'p-5 sm:p-6'}`}>
      {onClose && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Cerrar copia de seguridad"
          className="absolute right-4 top-4 rounded-xl p-2 text-slate-700 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <X className="h-5 w-5" />
        </button>
      )}

      <div className="flex items-start gap-3 pr-8">
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-700 to-blue-700 text-white shadow-glow-emerald dark:from-emerald-500 dark:to-blue-500">
          <DatabaseBackup className="h-6 w-6" />
        </div>
        <div>
          <h2 className="font-display text-lg font-extrabold text-slate-950 dark:text-white sm:text-xl">
            Copia de Seguridad y Recuperación (JSON)
          </h2>
          <p className="mt-0.5 text-xs font-medium text-slate-700 dark:text-slate-300 sm:text-sm">
            Guarda tu progreso completo en un archivo <code>.json</code> y recupéralo cuando cambies de dispositivo o navegador.
          </p>
        </div>
      </div>

      {/* Estado actual que se guarda en la copia */}
      <div className="mt-4 grid grid-cols-2 gap-2.5 rounded-2xl border border-slate-300 bg-slate-50 p-3.5 text-xs dark:border-slate-700 dark:bg-slate-800/60 sm:grid-cols-4">
        <div>
          <p className="font-semibold text-slate-600 dark:text-slate-400">Día actual</p>
          <p className="font-display text-base font-extrabold text-slate-950 dark:text-white">
            Día {state.currentDay}/180
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-600 dark:text-slate-400">Completados</p>
          <p className="font-display text-base font-extrabold text-emerald-800 dark:text-emerald-400">
            {completedCount} días
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-600 dark:text-slate-400">Registros EVA</p>
          <p className="font-display text-base font-extrabold text-blue-800 dark:text-blue-400">
            {state.evaLogs.length}
          </p>
        </div>
        <div>
          <p className="font-semibold text-slate-600 dark:text-slate-400">Última copia</p>
          <p className="truncate font-bold text-slate-900 dark:text-slate-200">
            {lastBackupLabel || 'Sin realizar'}
          </p>
        </div>
      </div>

      {/* Botones principales de Descarga y Recuperación */}
      <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
        <button
          type="button"
          onClick={handleDownloadJson}
          className="btn-primary min-h-[48px] w-full text-sm"
        >
          <Download className="h-4 w-4" />
          Descargar copia (.json)
        </button>

        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          className="btn-secondary min-h-[48px] w-full !border-blue-700 !bg-blue-50 text-sm !text-blue-950 hover:!bg-blue-100 dark:!border-blue-500/50 dark:!bg-blue-500/15 dark:!text-blue-200"
        >
          <Upload className="h-4 w-4" />
          Recuperar desde archivo
        </button>

        <button
          type="button"
          onClick={handleCopyJson}
          className="btn-secondary min-h-[48px] w-full text-sm"
        >
          <ClipboardCopy className="h-4 w-4" />
          Copiar JSON
        </button>

        <input
          ref={fileInputRef}
          type="file"
          accept="application/json,.json"
          onChange={handleFileChange}
          className="hidden"
        />
      </div>

      {/* Opción alternativa: pegar texto JSON manualmente */}
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
        <button
          type="button"
          onClick={() => setPasteMode((v) => !v)}
          className="inline-flex items-center gap-1.5 font-bold text-blue-800 hover:underline dark:text-blue-400"
        >
          <FileJson className="h-4 w-4" />
          {pasteMode ? 'Ocultar pegado manual' : '¿Copiaste el texto JSON? Pégalo aquí para recuperar'}
        </button>

        {canUndo && (
          <button
            type="button"
            onClick={handleUndoRestore}
            className="inline-flex items-center gap-1 rounded-lg border border-amber-600/40 bg-amber-50 px-2.5 py-1 font-bold text-amber-950 hover:bg-amber-100 dark:bg-amber-500/15 dark:text-amber-300"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Deshacer última restauración
          </button>
        )}
      </div>

      {pasteMode && (
        <div className="mt-3 space-y-2 rounded-2xl border border-slate-300 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-900/60">
          <label htmlFor="paste-backup-json" className="block text-xs font-bold text-slate-800 dark:text-slate-200">
            Pega aquí el contenido completo de tu copia JSON:
          </label>
          <textarea
            id="paste-backup-json"
            rows={4}
            value={pastedJson}
            onChange={(e) => setPastedJson(e.target.value)}
            placeholder='{"app": "RehabPro 180", "data": { ... }}'
            className="w-full rounded-xl border border-slate-300 bg-white p-2.5 font-mono text-xs text-slate-950 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
          <button
            type="button"
            disabled={!pastedJson.trim()}
            onClick={() => handleValidateCandidate(pastedJson)}
            className="btn-secondary !py-2 text-xs disabled:opacity-40"
          >
            Verificar copia pegada
          </button>
        </div>
      )}

      {/* Previsualización y confirmación antes de sobrescribir */}
      {pendingRestore && (
        <div className="mt-4 rounded-2xl border-2 border-blue-700 bg-blue-50 p-4 dark:border-blue-500 dark:bg-blue-500/15">
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-blue-800 dark:text-blue-400" />
            <div className="flex-1 text-xs">
              <p className="font-display text-sm font-extrabold text-blue-950 dark:text-blue-200">
                Copia de seguridad verificada · ¿Deseas recuperar este progreso?
              </p>
              <ul className="mt-2 grid gap-1 text-slate-900 dark:text-slate-100 sm:grid-cols-2">
                <li>
                  <strong>Perfil:</strong> {pendingRestore.preview.summary.user}
                </li>
                <li>
                  <strong>Fecha de copia:</strong>{' '}
                  {formatBackupDate(pendingRestore.preview.exportedAt) || 'No indicada'}
                </li>
                <li>
                  <strong>Progreso:</strong> Día {pendingRestore.preview.summary.currentDay} de 180 (
                  {pendingRestore.preview.summary.completedDaysCount} días completados)
                </li>
                <li>
                  <strong>Datos:</strong> {pendingRestore.preview.summary.evaLogsCount} EVA ·{' '}
                  {pendingRestore.preview.summary.totalXp} XP · {pendingRestore.preview.summary.favoritesCount}{' '}
                  favoritos
                </li>
              </ul>
              <p className="mt-2 text-[11px] font-semibold text-slate-700 dark:text-slate-300">
                Guardaremos automáticamente una instantánea de tu estado actual por si necesitas deshacer.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleConfirmRestore}
                  className="btn-primary !py-2 text-xs"
                >
                  <CheckCircle2 className="h-4 w-4" />
                  Sí, recuperar este progreso
                </button>
                <button
                  type="button"
                  onClick={() => setPendingRestore(null)}
                  className="btn-secondary !py-2 text-xs"
                >
                  Cancelar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mensaje de estado */}
      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className={`mt-4 flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-bold ${
            feedback.type === 'ok'
              ? 'border-emerald-700/35 bg-emerald-50 text-emerald-950 dark:border-emerald-500/40 dark:bg-emerald-500/15 dark:text-emerald-200'
              : 'border-red-700/40 bg-red-50 text-red-950 dark:border-red-500/40 dark:bg-red-500/15 dark:text-red-200'
          }`}
        >
          {feedback.type === 'ok' ? (
            <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-700 dark:text-emerald-400" />
          ) : (
            <AlertTriangle className="h-4 w-4 shrink-0 text-red-700 dark:text-red-400" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}
    </section>
  );
}
