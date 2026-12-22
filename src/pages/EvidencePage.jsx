import React from 'react';
import { BookMarked, CalendarCheck, ExternalLink, ShieldAlert, Sparkles } from 'lucide-react';
import {
  EVIDENCE_CONSULTED_DATE,
  EVIDENCE_DISCLAIMER,
  EVIDENCE_SOURCES
} from '../data/evidence.js';
import { TOTAL_EXERCISES } from '../data/exercises.js';
import { TOTAL_GLOSSARY_ITEMS } from '../data/glossary.js';

export default function EvidencePage() {
  return (
    <div className="space-y-6">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
          <BookMarked className="h-4 w-4" /> Fisioterapia basada en la evidencia científica
        </p>
        <h1 className="mt-1 font-display text-2xl font-extrabold text-slate-950 dark:text-white sm:text-3xl">
          Evidencia y Fuentes Clínicas
        </h1>
        <p className="mt-1 max-w-3xl text-sm text-slate-700 dark:text-slate-300">
          Los {TOTAL_EXERCISES} ejercicios, las {TOTAL_GLOSSARY_ITEMS} fichas de anatomía, la rotación semanal ACSM y el protocolo de marcha
          están respaldados por guías clínicas internacionales y bibliografía de biomecánica.
        </p>
      </div>

      {/* Descargo obligatorio */}
      <aside className="rounded-2xl border-2 border-amber-600/50 bg-amber-50 p-4 text-sm dark:bg-amber-500/10">
        <div className="flex items-start gap-3">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" />
          <div>
            <p className="font-display font-extrabold text-amber-950 dark:text-amber-200">
              Descargo clínico y uso responsable
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-900 dark:text-amber-100">
              {EVIDENCE_DISCLAIMER}
            </p>
          </div>
        </div>
      </aside>

      {/* Fecha de última revisión */}
      <div className="glass-card flex flex-wrap items-center justify-between gap-2 p-4 text-xs font-bold text-slate-800 dark:text-slate-200">
        <span className="inline-flex items-center gap-1.5">
          <CalendarCheck className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
          Última fecha de consulta y verificación bibliográfica: <span className="font-mono">{EVIDENCE_CONSULTED_DATE}</span>
        </span>
        <span className="inline-flex items-center gap-1 text-blue-800 dark:text-blue-400">
          <Sparkles className="h-3.5 w-3.5" /> Cada ejercicio cita su fuente en el campo «fuente»
        </span>
      </div>

      {/* Tarjetas de fuentes con enlaces */}
      <div className="grid gap-4 md:grid-cols-2">
        {EVIDENCE_SOURCES.map((src) => (
          <article key={src.id} className="glass-panel flex flex-col justify-between p-5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-300">
                  {src.entidad}
                </span>
                <span className="font-mono text-slate-600 dark:text-slate-400">
                  {src.anio} · Consulta: {src.fechaConsulta}
                </span>
              </div>

              <h2 className="mt-2.5 font-display text-base font-extrabold leading-snug text-slate-950 dark:text-white">
                {src.titulo}
              </h2>

              <p className="mt-2 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                <strong className="text-slate-950 dark:text-white">Cómo se aplica en RehabPro 180:</strong>{' '}
                {src.aplicacionEnApp}
              </p>
            </div>

            <div className="mt-4 border-t border-slate-200 pt-3 dark:border-slate-700">
              <a
                href={src.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-extrabold text-blue-800 hover:underline dark:text-blue-400"
              >
                Consultar fuente oficial <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
