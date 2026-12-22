import React, { useState } from 'react';
import { GLOSSARY_ITEMS } from '../data/glossary.js';

/**
 * Modelo anatómico masculino interactivo (vista frontal y posterior) de un hombre adulto de 50 años.
 * Permite tocar cualquier músculo, hueso o articulación para abrir su ficha clínica.
 */
export default function BodyMap({
  selectedId = null,
  activeRegion = 'all',
  activeType = 'all',
  onSelectItem
}) {
  const [view, setView] = useState('frontal'); // 'frontal' | 'posterior'

  const visibleItems = GLOSSARY_ITEMS.filter((item) => {
    const hasCoord = view === 'frontal' ? Boolean(item.coordenadas?.frontal) : Boolean(item.coordenadas?.posterior);
    if (!hasCoord) return false;
    if (activeRegion !== 'all' && item.region !== activeRegion) return false;
    if (activeType !== 'all' && item.tipo !== activeType) return false;
    return true;
  });

  const dotFill = (item, isSelected) => {
    if (isSelected) return '#059669';
    if (item.tipo === 'musculo') return '#10B981';
    if (item.tipo === 'articulacion') return '#2563EB';
    return '#D97706';
  };

  return (
    <div className="glass-card p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h2 className="font-display text-base font-extrabold text-slate-950 dark:text-white">
            Mapa Anatómico Interactivo
          </h2>
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            Toca un punto para abrir la ficha · Foco en cadera y rodilla derechas
          </p>
        </div>

        <div className="inline-flex rounded-xl border border-slate-300 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
          {[
            { id: 'frontal', label: 'Vista frontal' },
            { id: 'posterior', label: 'Vista posterior' }
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setView(tab.id)}
              className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                view === tab.id
                  ? 'bg-emerald-700 text-white shadow-sm dark:bg-emerald-500 dark:text-slate-950'
                  : 'text-slate-700 hover:text-slate-950 dark:text-slate-300'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Figura humana masculina realista estilizada tipo atlas anatómico */}
      <div className="relative mx-auto mt-3 max-w-[300px] overflow-hidden rounded-2xl border border-slate-300 bg-gradient-to-b from-slate-50 to-white dark:border-slate-700 dark:from-slate-900 dark:to-slate-950">
        <svg
          viewBox="0 0 200 330"
          className="h-auto w-full"
          role="img"
          aria-label={`Modelo anatómico interactivo masculino en vista ${view}`}
        >
          <defs>
            <linearGradient id="bodySkin" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#E2E8F0" />
              <stop offset="50%" stopColor="#F1F5F9" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
            <linearGradient id="shirtAtlas" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#334155" />
              <stop offset="100%" stopColor="#1E293B" />
            </linearGradient>
            <linearGradient id="shortsAtlas" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#0F172A" />
              <stop offset="100%" stopColor="#334155" />
            </linearGradient>
          </defs>

          {/* Cuadrícula clínica sutil */}
          <line x1="100" y1="10" x2="100" y2="320" stroke="#CBD5E1" strokeWidth="0.9" strokeDasharray="4 4" opacity="0.7" />

          {/* Cabeza y cuello con proporciones adultas */}
          <ellipse cx="100" cy="30" rx="14" ry="17" fill="url(#bodySkin)" stroke="#475569" strokeWidth="1.4" />
          {/* Cabello corto 50 años */}
          <path d="M 86 27 C 86 12 114 12 114 27 C 110 18 90 18 86 27 Z" fill="#475569" />
          <rect x="94" y="45" width="12" height="10" rx="3" fill="url(#bodySkin)" stroke="#475569" strokeWidth="1.2" />

          {/* Brazos anatómicos */}
          <path
            d="M 70 60 C 58 64 53 84 51 112 L 47 148 C 46 154 53 156 56 150 L 63 116 L 68 88"
            fill="url(#bodySkin)"
            stroke="#475569"
            strokeWidth="1.4"
          />
          <path
            d="M 130 60 C 142 64 147 84 149 112 L 153 148 C 154 154 147 156 144 150 L 137 116 L 132 88"
            fill="url(#bodySkin)"
            stroke="#475569"
            strokeWidth="1.4"
          />

          {/* Camiseta deportiva ajustada neutra */}
          <path
            d="M 70 58 C 82 52 118 52 130 58 L 138 78 L 126 84 L 123 136 C 110 140 90 140 77 136 L 74 84 L 62 78 Z"
            fill="url(#shirtAtlas)"
            stroke="#0F172A"
            strokeWidth="1.4"
          />
          {/* Detalle esmeralda en hombros */}
          <path d="M 72 59 L 86 55 M 128 59 L 114 55" stroke="#10B981" strokeWidth="2.5" strokeLinecap="round" />

          {/* Mallas deportivas cortas */}
          <path
            d="M 77 135 L 123 135 L 127 178 L 103 180 L 100 162 L 97 180 L 73 178 Z"
            fill="url(#shortsAtlas)"
            stroke="#0F172A"
            strokeWidth="1.3"
          />

          {/* Pierna izquierda (izquierda del usuario = derecha en vista frontal, pero aquí marcamos lado derecho en x > 100 para claridad visual consistente) */}
          <path
            d="M 74 178 C 72 204 75 218 78 228 C 74 248 76 274 80 296 L 74 308 C 74 313 92 313 93 306 L 91 294 C 95 270 96 246 93 228 C 96 216 98 200 97 179 Z"
            fill="url(#bodySkin)"
            stroke="#475569"
            strokeWidth="1.4"
          />
          {/* Pierna derecha (en foco del programa) */}
          <path
            d="M 103 179 C 102 200 104 216 107 228 C 104 246 105 270 109 294 L 107 306 C 108 313 126 313 126 308 L 120 296 C 124 274 126 248 122 228 C 125 218 128 204 126 178 Z"
            fill="url(#bodySkin)"
            stroke="#0F172A"
            strokeWidth="1.6"
          />

          {/* Líneas musculares sutiles */}
          <path d="M 111 184 Q 116 202 114 218" fill="none" stroke="#94A3B8" strokeWidth="1" />
          <path d="M 110 236 Q 115 256 114 282" fill="none" stroke="#94A3B8" strokeWidth="1" />

          {/* Aros luminosos en cadera derecha y rodilla derecha */}
          <circle cx="115" cy="155" r="14" fill="#10B981" opacity="0.14" stroke="#10B981" strokeWidth="1.8" strokeDasharray="3 2" />
          <circle cx="114" cy="224" r="12" fill="#3B82F6" opacity="0.14" stroke="#3B82F6" strokeWidth="1.8" strokeDasharray="3 2" />

          {/* Etiqueta lado derecho */}
          <text x="158" y="158" fontSize="8.5" fontWeight="700" fill="#047857">Cadera der.</text>
          <text x="155" y="227" fontSize="8.5" fontWeight="700" fill="#1D4ED8">Rodilla der.</text>

          {/* Puntos interactivos del glosario */}
          {visibleItems.map((item) => {
            const pt = view === 'frontal' ? item.coordenadas.frontal : item.coordenadas.posterior;
            const isSelected = selectedId === item.id;
            return (
              <g
                key={item.id}
                transform={`translate(${pt.x}, ${pt.y})`}
                onClick={() => onSelectItem && onSelectItem(item.id)}
                role="button"
                tabIndex={0}
                aria-label={`${item.nombreComun} (${item.tipo})`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectItem && onSelectItem(item.id);
                  }
                }}
                className="cursor-pointer outline-none"
              >
                {isSelected && <circle r="10" fill="#10B981" opacity="0.3" />}
                <circle
                  r={isSelected ? '6.2' : '4.5'}
                  fill={dotFill(item, isSelected)}
                  stroke="#FFFFFF"
                  strokeWidth="1.6"
                />
                <title>{`${item.nombreComun} · ${item.nombreLatino}`}</title>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Leyenda del mapa */}
      <div className="mt-3 flex flex-wrap items-center justify-center gap-3 text-[11px] font-bold text-slate-700 dark:text-slate-300">
        <span className="inline-flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" /> Músculos
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-600" /> Huesos
        </span>
        <span className="inline-flex items-center gap-1">
          <span className="h-2.5 w-2.5 rounded-full bg-blue-600" /> Articulaciones / Ligamentos
        </span>
      </div>
    </div>
  );
}
