import React, { useState } from 'react';
import { TEAM_BY_ID } from '../data/team.js';

/**
 * Avatar ilustrado semirrealista de Rubén Araico y del equipo profesional sanitario.
 * Soporta poses variadas (saludando, demostrando, señalando, celebrando) con fallback limpio.
 */
export default function ProfessionalAvatar({
  memberId = 'ruben-araico',
  pose = 'saludando',
  size = 'md', // 'sm' | 'md' | 'lg'
  className = ''
}) {
  const [imgError, setImgError] = useState(false);
  const member = TEAM_BY_ID[memberId] || TEAM_BY_ID['ruben-araico'];
  const poseData = member.poses[pose] || Object.values(member.poses)[0];

  const sizeClasses = {
    sm: 'h-11 w-11',
    md: 'h-16 w-16',
    lg: 'h-24 w-24'
  };

  const baseUrl = import.meta.env.BASE_URL || './';
  const imgSrc = `${baseUrl}${poseData.imagen}`;

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-2xl border-2 border-emerald-600/40 bg-gradient-to-br from-emerald-50 via-white to-blue-50 shadow-sm dark:border-emerald-500/40 dark:from-slate-800 dark:to-slate-900 ${
        sizeClasses[size] || sizeClasses.md
      } ${className}`}
    >
      {!imgError ? (
        <img
          src={imgSrc}
          alt={poseData.alt}
          loading="lazy"
          onError={() => setImgError(true)}
          className="h-full w-full object-cover object-top"
        />
      ) : (
        <svg viewBox="0 0 80 80" className="h-full w-full" role="img" aria-label={poseData.alt}>
          <rect width="80" height="80" fill="#F0FDF4" />
          <circle cx="40" cy="28" r="14" fill="#CBD5E1" stroke="#0F172A" strokeWidth="2" />
          <path d="M 16 74 C 18 52 62 52 64 74" fill="#1E293B" />
          <path d="M 28 54 L 40 62 L 52 54" fill="none" stroke="#10B981" strokeWidth="3" />
        </svg>
      )}
    </div>
  );
}

/**
 * Burbuja motivadora o consejo clínico con el avatar del profesional.
 */
export function CoachBubble({
  memberId = 'ruben-araico',
  pose = 'saludando',
  title = '',
  message = '',
  compact = false
}) {
  const member = TEAM_BY_ID[memberId] || TEAM_BY_ID['ruben-araico'];
  const poseData = member.poses[pose] || Object.values(member.poses)[0];

  return (
    <div
      className={`flex items-start gap-3.5 rounded-2xl border border-emerald-700/25 bg-gradient-to-r from-emerald-50/90 via-white to-blue-50/70 dark:border-emerald-500/30 dark:from-slate-800/90 dark:via-slate-900/90 dark:to-slate-800/80 ${
        compact ? 'p-3' : 'p-4'
      }`}
    >
      <ProfessionalAvatar memberId={memberId} pose={pose} size={compact ? 'sm' : 'md'} />
      <div className="min-w-0 flex-1">
        <p className="text-xs font-extrabold uppercase tracking-wide text-emerald-800 dark:text-emerald-400">
          {title || `${member.nombre} te recomienda`}
        </p>
        <p className="mt-1 text-sm font-semibold leading-snug text-slate-900 dark:text-slate-100">
          “{message || poseData.frase}”
        </p>
        <p className="mt-1 text-[11px] font-semibold text-slate-600 dark:text-slate-400">
          {member.rol}
        </p>
      </div>
    </div>
  );
}
