import React from 'react';
import { GLOSSARY_BY_ID } from '../data/glossary.js';

/**
 * Chip interactivo que enlaza un músculo, hueso o articulación de un ejercicio
 * directamente con su ficha del Glosario de Anatomía.
 */
export default function MuscleChip({
  id,
  role = 'default', // 'agonista' | 'estabilizador' | 'default'
  showLatin = false,
  onSelect
}) {
  const item = GLOSSARY_BY_ID[id];
  if (!item) return null;

  const roleStyles = {
    agonista:
      'border-emerald-700/50 bg-emerald-50 text-emerald-950 hover:bg-emerald-100 dark:border-emerald-500/50 dark:bg-emerald-500/20 dark:text-emerald-200',
    estabilizador:
      'border-blue-700/50 bg-blue-50 text-blue-950 hover:bg-blue-100 dark:border-blue-500/50 dark:bg-blue-500/20 dark:text-blue-200',
    default:
      'border-slate-300 bg-slate-100 text-slate-900 hover:bg-slate-200 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200'
  };

  const dotColors = {
    agonista: 'bg-emerald-600',
    estabilizador: 'bg-blue-600',
    default: item.tipo === 'hueso' ? 'bg-amber-600' : 'bg-slate-600'
  };

  return (
    <button
      type="button"
      onClick={() => onSelect && onSelect(item.id)}
      title={`Abrir ficha anatómica: ${item.nombreComun} (${item.nombreLatino})`}
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-bold transition active:scale-95 ${
        roleStyles[role] || roleStyles.default
      }`}
    >
      <span className={`h-2 w-2 shrink-0 rounded-full ${dotColors[role] || dotColors.default}`} aria-hidden="true" />
      <span>{item.nombreComun}</span>
      {showLatin && (
        <span className="font-normal italic opacity-75">({item.nombreLatino})</span>
      )}
    </button>
  );
}
