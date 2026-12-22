import React from 'react';

/**
 * Diagramas técnicos SVG de alto contraste sobre lámina clínica blanca
 * exclusivos para la sección de Reeducación de la Marcha.
 */
export default function GaitDiagramSVG({ phase = 'axis', label = 'Diagrama biomecánico de marcha' }) {
  return (
    <div className="relative h-40 overflow-hidden rounded-2xl border border-slate-300 bg-slate-50 dark:border-slate-700">
      <svg viewBox="0 0 260 144" className="h-full w-full" role="img" aria-label={label}>
        <title>{label}</title>
        <defs>
          <pattern id={`gait-grid-${phase}`} width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#E2E8F0" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="260" height="144" fill="#F8FAFC" />
        <rect width="260" height="144" fill={`url(#gait-grid-${phase})`} />
        <line x1="20" y1="126" x2="240" y2="126" stroke="#94A3B8" strokeWidth="3.5" strokeLinecap="round" />

        {phase === 'axis' && (
          <g>
            <line x1="120" y1="10" x2="120" y2="126" stroke="#059669" strokeWidth="2.2" strokeDasharray="4 4" />
            <path d="M 132 30 L 210 30" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M 202 25 L 212 30 L 202 35" stroke="#2563EB" strokeWidth="2.8" fill="none" strokeLinecap="round" />
            <circle cx="120" cy="30" r="10" fill="#0F172A" />
            <path d="M 120 42 L 120 82 L 106 124 M 120 82 L 136 124" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" fill="none" />
            <text x="148" y="22" fill="#1D4ED8" fontSize="10" fontWeight="700">Mirada al horizonte</text>
          </g>
        )}

        {phase === 'short-step' && (
          <g>
            <circle cx="116" cy="32" r="9.5" fill="#0F172A" />
            <path d="M 116 42 L 118 80 L 96 124 M 118 80 L 140 124" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" fill="none" />
            <line x1="96" y1="134" x2="140" y2="134" stroke="#059669" strokeWidth="3" />
            <text x="156" y="94" fill="#047857" fontSize="11" fontWeight="700">-10% zancada</text>
            <text x="156" y="109" fill="#334155" fontSize="10" fontWeight="600">Menor impacto</text>
          </g>
        )}

        {phase === 'heel-toe' && (
          <g>
            <path d="M 60 108 L 96 122 L 148 118 L 154 110" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="96" cy="122" r="5.5" fill="#059669" />
            <circle cx="148" cy="118" r="5.5" fill="#2563EB" />
            <path d="M 78 90 Q 124 66 176 92" stroke="#2563EB" strokeWidth="3.2" fill="none" strokeLinecap="round" />
            <path d="M 168 85 L 178 93 L 166 96" stroke="#2563EB" strokeWidth="3.2" fill="none" strokeLinecap="round" />
            <text x="54" y="138" fill="#047857" fontSize="10" fontWeight="700">1. Talón</text>
            <text x="108" y="138" fill="#1E293B" fontSize="10" fontWeight="700">2. Planta</text>
            <text x="156" y="138" fill="#1D4ED8" fontSize="10" fontWeight="700">3. Dedo gordo</text>
          </g>
        )}

        {phase === 'ankle-motor' && (
          <g>
            <path d="M 118 26 L 118 112 L 166 118" stroke="#0F172A" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <path d="M 134 94 L 134 46" stroke="#2563EB" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 129 54 L 134 44 L 139 54" stroke="#2563EB" strokeWidth="3.2" fill="none" />
            <text x="144" y="62" fill="#1D4ED8" fontSize="10.5" fontWeight="700">Tibial anterior</text>
            <path d="M 100 48 L 100 96" stroke="#059669" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 95 88 L 100 98 L 105 88" stroke="#059669" strokeWidth="3.2" fill="none" />
            <text x="34" y="76" fill="#047857" fontSize="10.5" fontWeight="700">Gemelos</text>
          </g>
        )}

        {phase === 'pelvic-level' && (
          <g>
            <line x1="78" y1="68" x2="182" y2="68" stroke="#059669" strokeWidth="2.8" strokeDasharray="5 3" />
            <circle cx="130" cy="28" r="9.5" fill="#0F172A" />
            <path d="M 130 40 L 130 68" stroke="#1E293B" strokeWidth="6" strokeLinecap="round" />
            <path d="M 106 68 L 154 68" stroke="#059669" strokeWidth="6.5" strokeLinecap="round" />
            <path d="M 114 68 L 114 124" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
            <path d="M 146 68 L 148 102" stroke="#64748B" strokeWidth="5.5" strokeLinecap="round" />
            <circle cx="106" cy="68" r="5" fill="#2563EB" />
            <circle cx="154" cy="68" r="5" fill="#2563EB" />
            <text x="164" y="60" fill="#047857" fontSize="10" fontWeight="700">Pelvis nivelada</text>
          </g>
        )}
      </svg>
    </div>
  );
}
