import React, { useState } from 'react';
import { AlertTriangle, ChevronDown, ChevronUp, ShieldAlert } from 'lucide-react';
import { CLINICAL_WARNING_TEXT } from '../lib/progression.js';

export default function ClinicalDisclaimer({ compact = false }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <aside
      role="note"
      aria-label="Aviso clínico de seguridad"
      className={`rounded-2xl border border-amber-600/40 bg-amber-50 text-slate-950 dark:border-amber-500/35 dark:bg-amber-500/10 dark:text-amber-100 ${
        compact ? 'px-3.5 py-2.5 text-xs' : 'p-4 text-sm'
      }`}
    >
      <div className="flex items-start gap-3">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
        <div className="flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-bold leading-snug text-amber-950 dark:text-amber-200">
              Aviso clínico obligatorio · Seguridad articular
            </p>
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-1 rounded-lg px-2 py-1 text-xs font-bold text-amber-900 hover:bg-amber-200/70 dark:text-amber-300 dark:hover:bg-amber-500/15"
              aria-expanded={expanded}
            >
              {expanded ? 'Ocultar señales' : 'Señales de parada'}
              {expanded ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
            </button>
          </div>
          <p className="mt-1 leading-relaxed opacity-90">{CLINICAL_WARNING_TEXT}</p>

          {expanded && (
            <div className="mt-3 grid gap-2 rounded-xl border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-900 dark:text-red-100 sm:grid-cols-2">
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                <span><strong>Para de inmediato</strong> ante dolor agudo/punzante o pinzamiento inguinal anterior.</span>
              </div>
              <div className="flex items-start gap-2">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-500" />
                <span><strong>Consulta a un profesional</strong> ante bloqueo, fallo articular, inflamación visible o dolor nocturno.</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}
