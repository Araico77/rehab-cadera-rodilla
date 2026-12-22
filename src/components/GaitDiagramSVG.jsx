import React from 'react';

/**
 * Diagramas técnicos SVG exclusivos para la sección de Reeducación de la Marcha.
 */
export default function GaitDiagramSVG({ phase = 'axis', label = 'Diagrama biomecánico de marcha' }) {
  return (
    <div className="relative h-36 overflow-hidden rounded-xl border border-slate-700/70 bg-[#0F172A]">
      <svg viewBox="0 0 260 144" className="h-full w-full" role="img" aria-label={label}>
        <title>{label}</title>
        <defs>
          <pattern id={`gait-grid-${phase}`} width="18" height="18" patternUnits="userSpaceOnUse">
            <path d="M 18 0 L 0 0 0 18" fill="none" stroke="#1E293B" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="260" height="144" fill="#0F172A" />
        <rect width="260" height="144" fill={`url(#gait-grid-${phase})`} />
        <line x1="20" y1="126" x2="240" y2="126" stroke="#475569" strokeWidth="3.5" strokeLinecap="round" />

        {phase === 'axis' && (
          <g>
            {/* Línea de plomada vertical */}
            <line x1="120" y1="10" x2="120" y2="126" stroke="#10B981" strokeWidth="2" strokeDasharray="4 4" />
            {/* Mirada al horizonte */}
            <path d="M 132 30 L 210 30" stroke="#3B82F6" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M 202 25 L 212 30 L 202 35" stroke="#3B82F6" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            <circle cx="120" cy="30" r="10" fill="#10B981" opacity="0.25" stroke="#10B981" strokeWidth="3" />
            <path d="M 120 42 L 120 82 L 106 124 M 120 82 L 136 124" stroke="#F8FAFC" strokeWidth="5.5" strokeLinecap="round" fill="none" />
            <text x="152" y="23" fill="#93C5FD" fontSize="9" fontWeight="600">Mirada al horizonte</text>
          </g>
        )}

        {phase === 'short-step' && (
          <g>
            <circle cx="116" cy="32" r="9.5" fill="#10B981" opacity="0.25" stroke="#10B981" strokeWidth="3" />
            <path d="M 116 42 L 118 80 L 96 124 M 118 80 L 140 124" stroke="#F8FAFC" strokeWidth="5.5" strokeLinecap="round" fill="none" />
            {/* Cota de paso corto */}
            <line x1="96" y1="134" x2="140" y2="134" stroke="#10B981" strokeWidth="2.5" />
            <text x="160" y="96" fill="#6EE7B7" fontSize="10" fontWeight="700">-10% zancada</text>
            <text x="160" y="110" fill="#94A3B8" fontSize="9">Menor impacto</text>
          </g>
        )}

        {phase === 'heel-toe' && (
          <g>
            {/* Pie realizando rocker talón-punta */}
            <path d="M 60 108 L 96 122 L 148 118 L 154 110" stroke="#F8FAFC" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <circle cx="96" cy="122" r="5" fill="#10B981" />
            <circle cx="148" cy="118" r="5" fill="#3B82F6" />
            <path d="M 78 90 Q 124 68 176 92" stroke="#3B82F6" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M 168 85 L 178 93 L 166 96" stroke="#3B82F6" strokeWidth="3" fill="none" strokeLinecap="round" />
            <text x="58" y="138" fill="#6EE7B7" fontSize="9" fontWeight="600">1. Talón</text>
            <text x="112" y="138" fill="#CBD5E1" fontSize="9">2. Planta</text>
            <text x="160" y="138" fill="#93C5FD" fontSize="9" fontWeight="600">3. Dedo gordo</text>
          </g>
        )}

        {phase === 'ankle-motor' && (
          <g>
            {/* Pierna baja + vectores tibial y gemelo */}
            <path d="M 118 26 L 118 112 L 166 118" stroke="#F8FAFC" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            {/* Tibial anterior */}
            <path d="M 134 94 L 134 46" stroke="#3B82F6" strokeWidth="3" strokeLinecap="round" />
            <path d="M 129 54 L 134 44 L 139 54" stroke="#3B82F6" strokeWidth="3" fill="none" />
            <text x="144" y="62" fill="#93C5FD" fontSize="9.5" fontWeight="600">Tibial anterior</text>
            {/* Gemelos */}
            <path d="M 100 48 L 100 96" stroke="#10B981" strokeWidth="3" strokeLinecap="round" />
            <path d="M 95 88 L 100 98 L 105 88" stroke="#10B981" strokeWidth="3" fill="none" />
            <text x="34" y="76" fill="#6EE7B7" fontSize="9.5" fontWeight="600">Gemelos</text>
          </g>
        )}

        {phase === 'pelvic-level' && (
          <g>
            {/* Vista frontal pelvis nivelada */}
            <line x1="78" y1="68" x2="182" y2="68" stroke="#10B981" strokeWidth="2.5" strokeDasharray="5 3" />
            <circle cx="130" cy="28" r="9.5" fill="#10B981" opacity="0.25" stroke="#10B981" strokeWidth="3" />
            <path d="M 130 40 L 130 68" stroke="#F8FAFC" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M 106 68 L 154 68" stroke="#10B981" strokeWidth="6" strokeLinecap="round" />
            <path d="M 114 68 L 114 124" stroke="#F8FAFC" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M 146 68 L 148 102" stroke="#94A3B8" strokeWidth="5" strokeLinecap="round" />
            <circle cx="106" cy="68" r="5" fill="#3B82F6" />
            <circle cx="154" cy="68" r="5" fill="#3B82F6" />
            <text x="166" y="62" fill="#6EE7B7" fontSize="9" fontWeight="600">Pelvis horizontal</text>
          </g>
        )}
      </svg>
    </div>
  );
}
