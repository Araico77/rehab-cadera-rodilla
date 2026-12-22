import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  Image as ImageIcon,
  Layers,
  ShieldAlert,
  XCircle
} from 'lucide-react';
import MuscleChip from './MuscleChip.jsx';

/**
 * Componente ExerciseFigure (Sección 9 · Atlas Anatómico Realista de Hombre de 50 años).
 *
 * Incluye:
 * 1. Posición inicial (Paso 1) y Posición final (Paso 2) mostradas lado a lado.
 * 2. Cambio de plano Vista lateral / Vista frontal cuando el movimiento lo requiere.
 * 3. Capa anatómica activable "Ver músculos y huesos":
 *    - Agonistas en verde (#10B981), estabilizadores en azul (#3B82F6),
 *    - Huesos esquemáticos (pelvis, fémur, rótula, tibia),
 *    - Cadera y rodilla derechas marcadas con aro luminoso.
 * 4. Flechas de dirección, ángulos de referencia (p. ej. 90°, 45°, 30°) y etiquetas de paso.
 * 5. Comparativa Correcta (✓ verde) vs Compensación Incorrecta (✕ roja).
 * 6. Carga progresiva (lazy loading) de fotografía WebP real en public/img/ejercicio-ID-paso-N.webp
 *    con marcador "Imagen pendiente" y aviso de revisión profesional para imágenes IA.
 */

function SculptedBodyDefs() {
  return (
    <defs>
      <linearGradient id="atlasSkin" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#E2C7B0" />
        <stop offset="100%" stopColor="#C8A589" />
      </linearGradient>
      <linearGradient id="atlasSkinBack" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#B8977D" />
        <stop offset="100%" stopColor="#9A7A62" />
      </linearGradient>
      <linearGradient id="atlasShirt" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#334155" />
        <stop offset="100%" stopColor="#1E293B" />
      </linearGradient>
      <linearGradient id="atlasShorts" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#1E293B" />
        <stop offset="100%" stopColor="#0F172A" />
      </linearGradient>
      <linearGradient id="atlasCanvas" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#F8FAFC" />
        <stop offset="100%" stopColor="#F1F5F9" />
      </linearGradient>
      <filter id="glowRing" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="2.5" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
}

/** Dibuja una cabeza realista de hombre adulto ~50 años */
function AtlasHead({ cx, cy, look = 'right' }) {
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx="11.5" ry="13" fill="url(#atlasSkin)" stroke="#334155" strokeWidth="1.2" />
      {/* Cabello entrecano corto */}
      <path
        d={
          look === 'left'
            ? `M ${cx - 8} ${cy - 8} C ${cx - 4} ${cy - 16} ${cx + 12} ${cy - 14} ${cx + 11} ${cy - 1} C ${cx + 5} ${cy - 7} ${cx - 3} ${cy - 8} ${cx - 8} ${cy - 8} Z`
            : look === 'up'
              ? `M ${cx - 11} ${cy + 2} C ${cx - 12} ${cy - 11} ${cx - 2} ${cy - 14} ${cx + 6} ${cy - 11} C ${cx - 3} ${cy - 6} ${cx - 6} ${cy} ${cx - 11} ${cy + 2} Z`
              : `M ${cx - 11} ${cy - 1} C ${cx - 12} ${cy - 14} ${cx + 4} ${cy - 16} ${cx + 8} ${cy - 8} C ${cx + 3} ${cy - 8} ${cx - 5} ${cy - 7} ${cx - 11} ${cy - 1} Z`
        }
        fill="#475569"
      />
      {/* Perfil facial sutil */}
      <circle
        cx={look === 'left' ? cx - 4 : look === 'up' ? cx + 3 : cx + 4}
        cy={look === 'up' ? cy - 4 : cy - 1}
        r="1.2"
        fill="#0F172A"
      />
    </g>
  );
}

/** Segmento anatómico con grosor muscular realista (no palito) */
function MuscleSegment({ x1, y1, x2, y2, w1 = 14, w2 = 10, fill = 'url(#atlasSkin)', stroke = '#334155' }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = (-dy / len);
  const ny = (dx / len);

  const p1x = x1 + nx * (w1 / 2);
  const p1y = y1 + ny * (w1 / 2);
  const p2x = x2 + nx * (w2 / 2);
  const p2y = y2 + ny * (w2 / 2);
  const p3x = x2 - nx * (w2 / 2);
  const p3y = y2 - ny * (w2 / 2);
  const p4x = x1 - nx * (w1 / 2);
  const p4y = y1 - ny * (w1 / 2);

  return (
    <path
      d={`M ${p1x} ${p1y} L ${p2x} ${p2y} A ${w2 / 2} ${w2 / 2} 0 1 1 ${p3x} ${p3y} L ${p4x} ${p4y} A ${w1 / 2} ${w1 / 2} 0 1 1 ${p1x} ${p1y} Z`}
      fill={fill}
      stroke={stroke}
      strokeWidth="1.2"
      strokeLinejoin="round"
    />
  );
}

/** Zapatilla deportiva realista */
function AtlasShoe({ x, y, angle = 0, muted = false }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${angle})`}>
      <path
        d="M -6 -4 L 11 -3 C 16 -2 18 2 16 5 L -6 5 C -9 5 -9 -4 -6 -4 Z"
        fill={muted ? '#64748B' : '#1E293B'}
        stroke="#0F172A"
        strokeWidth="1.1"
      />
      <line x1="-6" y1="3.5" x2="15" y2="3.5" stroke={muted ? '#CBD5E1' : '#10B981'} strokeWidth="2" />
    </g>
  );
}

/** Capa anatómica activable: huesos + agonista verde + estabilizador azul + aros luminosos cadera/rodilla */
function AnatomyOverlay({ hip, knee, ankle, pelvisBone, agonistaPos, estabilizadorPos }) {
  return (
    <g>
      {/* Esqueleto esquemático blanco-marfil */}
      {pelvisBone && (
        <ellipse
          cx={pelvisBone.x}
          cy={pelvisBone.y}
          rx="11"
          ry="8"
          fill="#FFFBEB"
          fillOpacity="0.82"
          stroke="#92400E"
          strokeWidth="1.5"
        />
      )}
      {hip && knee && (
        <line
          x1={hip.x}
          y1={hip.y}
          x2={knee.x}
          y2={knee.y}
          stroke="#FEF3C7"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      )}
      {knee && ankle && (
        <line
          x1={knee.x}
          y1={knee.y}
          x2={ankle.x}
          y2={ankle.y}
          stroke="#FEF3C7"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
      )}
      {/* Rótula */}
      {knee && <circle cx={knee.x + 3} cy={knee.y - 2} r="4" fill="#FFFBEB" stroke="#92400E" strokeWidth="1.2" />}

      {/* Músculo agonista activo (#10B981) */}
      {agonistaPos && (
        <g transform={`translate(${agonistaPos.x},${agonistaPos.y}) rotate(${agonistaPos.r || 0})`}>
          <ellipse cx="0" cy="0" rx={agonistaPos.rx || 14} ry={agonistaPos.ry || 7} fill="#10B981" opacity="0.6" stroke="#047857" strokeWidth="1.5" />
          <line x1="-8" y1="0" x2="8" y2="0" stroke="#ECFDF5" strokeWidth="1" strokeDasharray="2 2" />
        </g>
      )}

      {/* Músculo estabilizador (#3B82F6) */}
      {estabilizadorPos && (
        <g transform={`translate(${estabilizadorPos.x},${estabilizadorPos.y}) rotate(${estabilizadorPos.r || 0})`}>
          <ellipse cx="0" cy="0" rx={estabilizadorPos.rx || 12} ry={estabilizadorPos.ry || 6} fill="#3B82F6" opacity="0.55" stroke="#1D4ED8" strokeWidth="1.5" />
        </g>
      )}

      {/* Aros luminosos en cadera derecha y rodilla derecha */}
      {hip && (
        <g filter="url(#glowRing)">
          <circle cx={hip.x} cy={hip.y} r="10.5" fill="none" stroke="#10B981" strokeWidth="2.4" />
          <circle cx={hip.x} cy={hip.y} r="3.5" fill="#10B981" />
        </g>
      )}
      {knee && (
        <g filter="url(#glowRing)">
          <circle cx={knee.x} cy={knee.y} r="9.5" fill="none" stroke="#3B82F6" strokeWidth="2.4" />
          <circle cx={knee.x} cy={knee.y} r="3.2" fill="#3B82F6" />
        </g>
      )}
    </g>
  );
}

/** Renderizador de escena realista según poseBase + estado (start | end | frontal | incorrect) */
function AtlasSceneSVG({
  poseKey,
  material = '',
  phaseMode = 'end', // 'start' | 'end' | 'frontal' | 'incorrect'
  showAnatomy = false,
  angleLabel = ''
}) {
  const m = material.toLowerCase();
  const hasBand = m.includes('goma') || m.includes('banda') || m.includes('miniband');
  const hasTrx = m.includes('trx');
  const hasBall = m.includes('pelota') || m.includes('cacahuete');

  // Vista Frontal realista (para plano frontal o comparativa correcta/valgo)
  if (phaseMode === 'frontal' || phaseMode === 'incorrect') {
    const isErr = phaseMode === 'incorrect';
    const kneeRightX = isErr ? 114 : 126; // En error: rodilla derecha colapsa hacia dentro (valgo)
    const pelvisTiltY = isErr ? 6 : 0; // En error: pelvis caída (Trendelenburg)

    return (
      <svg viewBox="0 0 240 165" className="h-full w-full">
        <SculptedBodyDefs />
        <rect width="240" height="165" fill="url(#atlasCanvas)" />
        <rect x="18" y="148" width="204" height="6" rx="3" fill="#CBD5E1" />
        {/* Línea horizontal pélvica */}
        <line x1="68" y1="84" x2="172" y2={84 + pelvisTiltY} stroke={isErr ? '#DC2626' : '#059669'} strokeWidth="2" strokeDasharray="4 3" />

        {/* Cabeza frontal */}
        <AtlasHead cx={116} cy={28} look="right" />
        {/* Torso camiseta */}
        <path d="M 96 44 L 136 44 L 132 82 L 100 82 Z" fill="url(#atlasShirt)" stroke="#0F172A" strokeWidth="1.2" />
        {/* Brazos */}
        <MuscleSegment x1={96} y1={48} x2={84} y2={82} w1={10} w2={8} />
        <MuscleSegment x1={136} y1={48} x2={148} y2={82} w1={10} w2={8} />
        {/* Mallas */}
        <path d={`M 99 80 L 133 ${80 + pelvisTiltY} L 136 102 L 96 102 Z`} fill="url(#atlasShorts)" />

        {/* Pierna izquierda */}
        <MuscleSegment x1={106} y1={96} x2={104} y2={122} w1={14} w2={11} fill="url(#atlasSkinBack)" />
        <MuscleSegment x1={104} y1={122} x2={104} y2={145} w1={10} w2={8} fill="url(#atlasSkinBack)" />
        <AtlasShoe x={101} y={145} muted />

        {/* Pierna derecha (en foco: alineada o con valgo si incorrect) */}
        <MuscleSegment x1={126} y1={96 + pelvisTiltY} x2={kneeRightX} y2={122} w1={15} w2={11} />
        <MuscleSegment x1={kneeRightX} y1={122} x2={126} y2={145} w1={11} w2={8} />
        <AtlasShoe x={124} y={145} />

        {/* Línea vertical cadera-rodilla-pie derecho */}
        <line x1="126" y1="90" x2="126" y2="146" stroke={isErr ? '#DC2626' : '#10B981'} strokeWidth="1.8" strokeDasharray="3 3" />
        {hasBand && <line x1="100" y1="118" x2="132" y2="118" stroke="#10B981" strokeWidth="4" />}

        {showAnatomy && (
          <AnatomyOverlay
            pelvisBone={{ x: 116, y: 86 }}
            hip={{ x: 126, y: 94 }}
            knee={{ x: kneeRightX, y: 122 }}
            ankle={{ x: 126, y: 145 }}
            agonistaPos={{ x: 132, y: 92, rx: 10, ry: 7 }}
            estabilizadorPos={{ x: 116, y: 74, rx: 14, ry: 5 }}
          />
        )}

        {isErr ? (
          <g>
            <circle cx="196" cy="30" r="14" fill="#DC2626" />
            <path d="M 190 24 L 202 36 M 202 24 L 190 36" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
            <text x="150" y="122" fontSize="9.5" fontWeight="800" fill="#B91C1C">Valgo / caída</text>
          </g>
        ) : (
          <g>
            <circle cx="196" cy="30" r="14" fill="#059669" />
            <path d="M 189 30 L 194 35 L 203 25" fill="none" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
            <text x="148" y="122" fontSize="9.5" fontWeight="800" fill="#047857">Alineación 2.º dedo</text>
          </g>
        )}
      </svg>
    );
  }

  // Categorías biomecánicas en vista lateral realista (Posición inicial vs Posición final)
  const isEnd = phaseMode === 'end';

  // A) Tumbado boca arriba (supine, puente, SAQ, SLR, figura 4, toalla, TRX curl)
  if (
    poseKey.startsWith('supine') ||
    poseKey.startsWith('glute-bridge') ||
    poseKey === 'figure-four-stretch' ||
    poseKey === 'dead-bug' ||
    poseKey === 'trx-hamstring-curl' ||
    poseKey === 'ball-release-sacrum'
  ) {
    const isBridge = poseKey.startsWith('glute-bridge') || poseKey === 'trx-hamstring-curl';
    const hipY = isBridge && isEnd ? 102 : 134;
    const kneeX = isBridge ? 168 : isEnd ? 148 : 176;
    const kneeY = isBridge ? (isEnd ? 96 : 104) : isEnd ? 84 : 114;
    const ankleX = isBridge ? 186 : isEnd ? 184 : 210;
    const ankleY = isBridge ? 140 : isEnd ? 90 : 140;

    return (
      <svg viewBox="0 0 240 165" className="h-full w-full">
        <SculptedBodyDefs />
        <rect width="240" height="165" fill="url(#atlasCanvas)" />
        {/* Colchoneta deportiva */}
        <rect x="16" y="144" width="208" height="8" rx="4" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1" />

        {hasBall && <circle cx="114" cy="140" r="7" fill="#EAB308" stroke="#713F12" strokeWidth="1.2" />}

        {/* Pierna de fondo */}
        <MuscleSegment x1={118} y1={hipY} x2={162} y2={106} w1={14} w2={11} fill="url(#atlasSkinBack)" />
        <MuscleSegment x1={162} y1={106} x2={182} y2={141} w1={11} w2={8} fill="url(#atlasSkinBack)" />
        <AtlasShoe x={182} y={141} muted />

        {/* Cabeza + Torso con camiseta + Mallas */}
        <AtlasHead cx={44} cy={130} look="up" />
        <MuscleSegment x1={58} y1={135} x2={112} y2={hipY} w1={20} w2={18} fill="url(#atlasShirt)" stroke="#0F172A" />
        <MuscleSegment x1={106} y1={hipY} x2={126} y2={hipY} w1={19} w2={18} fill="url(#atlasShorts)" stroke="#0F172A" />
        {/* Brazo apoyado */}
        <MuscleSegment x1={68} y1={134} x2={104} y2={142} w1={9} w2={7} />

        {/* Pierna activa derecha */}
        <MuscleSegment x1={120} y1={hipY} x2={kneeX} y2={kneeY} w1={15} w2={12} />
        <MuscleSegment x1={kneeX} y1={kneeY} x2={ankleX} y2={ankleY} w1={11} w2={8} />
        <AtlasShoe x={ankleX} y={ankleY} angle={isEnd && !isBridge ? -15 : 0} />

        {hasBand && <line x1={kneeX - 6} y1={kneeY + 4} x2={162} y2={108} stroke="#10B981" strokeWidth="4" />}

        {/* Arco de ángulo y flecha direccional */}
        {isEnd && (
          <>
            <path
              d={isBridge ? 'M 118 134 L 118 76' : 'M 188 124 Q 180 86 154 74'}
              fill="none"
              stroke="#2563EB"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <path
              d={isBridge ? 'M 112 84 L 118 74 L 124 84' : 'M 162 71 L 152 74 L 159 81'}
              fill="none"
              stroke="#2563EB"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {angleLabel && (
              <text x="150" y="34" fontSize="9.5" fontWeight="800" fill="#1D4ED8">
                {angleLabel}
              </text>
            )}
          </>
        )}

        {showAnatomy && (
          <AnatomyOverlay
            pelvisBone={{ x: 118, y: hipY }}
            hip={{ x: 120, y: hipY }}
            knee={{ x: kneeX, y: kneeY }}
            ankle={{ x: ankleX, y: ankleY }}
            agonistaPos={
              isBridge
                ? { x: 114, y: hipY + 4, rx: 14, ry: 8, r: -18 }
                : { x: 136, y: (hipY + kneeY) / 2, rx: 13, ry: 6, r: -45 }
            }
            estabilizadorPos={{ x: 92, y: hipY + 2, rx: 13, ry: 5 }}
          />
        )}
      </svg>
    );
  }

  // B) Decúbito lateral (Concha, Elevación lateral, Plancha lateral, Aductores)
  if (poseKey.startsWith('side')) {
    const isClam = poseKey === 'side-clamshell';
    const hipY = poseKey === 'side-plank' && isEnd ? 110 : 134;
    const kneeX = isClam ? 156 : 168;
    const kneeY = isClam ? (isEnd ? 92 : 122) : isEnd ? 112 : 134;
    const ankleX = isClam ? 182 : 210;
    const ankleY = isClam ? 138 : isEnd ? 92 : 136;

    return (
      <svg viewBox="0 0 240 165" className="h-full w-full">
        <SculptedBodyDefs />
        <rect width="240" height="165" fill="url(#atlasCanvas)" />
        <rect x="16" y="144" width="208" height="8" rx="4" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1" />

        <AtlasHead cx={46} cy={poseKey === 'side-plank' && isEnd ? 94 : 126} look="right" />
        <MuscleSegment
          x1={60}
          y1={poseKey === 'side-plank' && isEnd ? 102 : 132}
          x2={116}
          y2={hipY}
          w1={19}
          w2={18}
          fill="url(#atlasShirt)"
          stroke="#0F172A"
        />
        <MuscleSegment x1={108} y1={hipY} x2={128} y2={hipY} w1={19} w2={18} fill="url(#atlasShorts)" stroke="#0F172A" />

        {/* Pierna inferior */}
        <MuscleSegment x1={122} y1={hipY} x2={156} y2={124} w1={13} w2={10} fill="url(#atlasSkinBack)" />
        <MuscleSegment x1={156} y1={124} x2={182} y2={140} w1={10} w2={8} fill="url(#atlasSkinBack)" />

        {/* Pierna superior activa */}
        <MuscleSegment x1={122} y1={hipY} x2={kneeX} y2={kneeY} w1={15} w2={12} />
        <MuscleSegment x1={kneeX} y1={kneeY} x2={ankleX} y2={ankleY} w1={11} w2={8} />
        <AtlasShoe x={ankleX} y={ankleY} angle={isClam ? 10 : -70} />

        {hasBand && <line x1={kneeX} y1={kneeY} x2={156} y2={124} stroke="#10B981" strokeWidth="4" />}

        {isEnd && (
          <>
            <path d="M 192 126 Q 204 102 192 84" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
            <path d="M 186 92 L 191 82 L 200 89" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
            {angleLabel && (
              <text x="136" y="34" fontSize="9.5" fontWeight="800" fill="#1D4ED8">
                {angleLabel}
              </text>
            )}
          </>
        )}

        {showAnatomy && (
          <AnatomyOverlay
            pelvisBone={{ x: 118, y: hipY }}
            hip={{ x: 122, y: hipY }}
            knee={{ x: kneeX, y: kneeY }}
            ankle={{ x: ankleX, y: ankleY }}
            agonistaPos={{ x: 120, y: hipY - 5, rx: 12, ry: 7 }}
            estabilizadorPos={{ x: 96, y: hipY, rx: 12, ry: 5 }}
          />
        )}
      </svg>
    );
  }

  // C) Sentado en silla o suelo (90/90, extensión rodilla sentado, bombeo)
  if (poseKey.startsWith('seated')) {
    const ext = poseKey === 'seated-knee-ext' || poseKey === 'seated-hamstring';
    const kneeX = 144;
    const kneeY = 100;
    const ankleX = ext && isEnd ? 196 : 150;
    const ankleY = ext && isEnd ? 98 : 142;

    return (
      <svg viewBox="0 0 240 165" className="h-full w-full">
        <SculptedBodyDefs />
        <rect width="240" height="165" fill="url(#atlasCanvas)" />
        <rect x="16" y="148" width="208" height="6" rx="3" fill="#CBD5E1" />
        {/* Silla */}
        <path d="M 68 58 L 68 108 L 116 108 M 74 108 L 74 148 M 112 108 L 112 148" stroke="#64748B" strokeWidth="5.5" strokeLinecap="round" fill="none" />

        <AtlasHead cx={90} cy={42} look="right" />
        <MuscleSegment x1={90} y1={56} x2={92} y2={98} w1={20} w2={19} fill="url(#atlasShirt)" stroke="#0F172A" />
        <MuscleSegment x1={90} y1={98} x2={112} y2={100} w1={19} w2={18} fill="url(#atlasShorts)" stroke="#0F172A" />

        {/* Pierna de fondo */}
        <MuscleSegment x1={106} y1={100} x2={140} y2={102} w1={14} w2={11} fill="url(#atlasSkinBack)" />
        <MuscleSegment x1={140} y1={102} x2={142} y2={143} w1={11} w2={8} fill="url(#atlasSkinBack)" />
        <AtlasShoe x={142} y={143} muted />

        {/* Pierna derecha activa */}
        <MuscleSegment x1={108} y1={100} x2={kneeX} y2={kneeY} w1={15} w2={12} />
        <MuscleSegment x1={kneeX} y1={kneeY} x2={ankleX} y2={ankleY} w1={11} w2={8} />
        <AtlasShoe x={ankleX} y={ankleY} angle={ext && isEnd ? -72 : 0} />

        {hasBand && <line x1="76" y1="142" x2={ankleX - 4} y2={ankleY} stroke="#10B981" strokeWidth="3.5" />}

        {isEnd && (
          <>
            <path d="M 164 138 Q 190 130 202 108" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
            <path d="M 194 113 L 203 106 L 205 117" fill="none" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
            {angleLabel && (
              <text x="136" y="34" fontSize="9.5" fontWeight="800" fill="#1D4ED8">
                {angleLabel}
              </text>
            )}
          </>
        )}

        {showAnatomy && (
          <AnatomyOverlay
            pelvisBone={{ x: 96, y: 98 }}
            hip={{ x: 108, y: 100 }}
            knee={{ x: kneeX, y: kneeY }}
            ankle={{ x: ankleX, y: ankleY }}
            agonistaPos={{ x: 128, y: 96, rx: 15, ry: 7 }}
            estabilizadorPos={{ x: 92, y: 82, rx: 9, ry: 10 }}
          />
        )}
      </svg>
    );
  }

  // D) De pie / TRX / Pared / Escalón / Bisagra / Marcha / Caballero (estándar dinámico realista)
  const isSquatOrWall = poseKey === 'wall-sit' || poseKey === 'trx-squat' || poseKey === 'chair-squat' || poseKey === 'trx-lunge';
  const isHinge = poseKey === 'hip-hinge' || poseKey === 'trx-hinge' || poseKey === 'single-leg-airplane';

  const headX = isHinge && isEnd ? 84 : 114;
  const headY = isHinge && isEnd ? 64 : isSquatOrWall && isEnd ? 46 : 30;
  const hipX = isHinge && isEnd ? 136 : isSquatOrWall && isEnd ? 132 : 114;
  const hipY = isSquatOrWall && isEnd ? 96 : 86;
  const kneeX = isSquatOrWall && isEnd ? 104 : isEnd ? 128 : 116;
  const kneeY = isSquatOrWall && isEnd ? 108 : 116;
  const ankleX = isSquatOrWall && isEnd ? 108 : isEnd ? 136 : 118;
  const ankleY = 144;

  return (
    <svg viewBox="0 0 240 165" className="h-full w-full">
      <SculptedBodyDefs />
      <rect width="240" height="165" fill="url(#atlasCanvas)" />
      <rect x="16" y="148" width="208" height="6" rx="3" fill="#CBD5E1" />

      {hasTrx && (
        <g>
          <circle cx="42" cy="14" r="4.5" fill="#D97706" />
          <line x1="42" y1="18" x2="88" y2="72" stroke="#D97706" strokeWidth="3.2" />
        </g>
      )}
      {poseKey === 'wall-sit' && <rect x="140" y="14" width="14" height="134" rx="2" fill="#94A3B8" />}
      {poseKey === 'step-up' && <rect x="92" y="128" width="46" height="20" rx="4" fill="#78716C" />}

      {/* Pierna de fondo */}
      <MuscleSegment x1={hipX} y1={hipY} x2={hipX - 10} y2={116} w1={14} w2={11} fill="url(#atlasSkinBack)" />
      <MuscleSegment x1={hipX - 10} y1={116} x2={hipX - 14} y2={144} w1={11} w2={8} fill="url(#atlasSkinBack)" />
      <AtlasShoe x={hipX - 14} y={144} muted />

      {/* Cabeza + Torso + Mallas */}
      <AtlasHead cx={headX} cy={headY} look={hasTrx || isSquatOrWall ? 'left' : 'right'} />
      <MuscleSegment x1={headX} y1={headY + 14} x2={hipX} y2={hipY} w1={20} w2={19} fill="url(#atlasShirt)" stroke="#0F172A" />
      <MuscleSegment x1={hipX - 4} y1={hipY - 2} x2={hipX + 4} y2={hipY + 8} w1={20} w2={19} fill="url(#atlasShorts)" stroke="#0F172A" />
      {/* Brazo */}
      <MuscleSegment
        x1={headX + (isHinge && isEnd ? 10 : 0)}
        y1={headY + 22}
        x2={hasTrx ? 88 : headX + 18}
        y2={hasTrx ? 72 : headY + 46}
        w1={9}
        w2={7}
      />

      {/* Pierna derecha activa */}
      <MuscleSegment x1={hipX} y1={hipY} x2={kneeX} y2={kneeY} w1={15} w2={12} />
      <MuscleSegment x1={kneeX} y1={kneeY} x2={ankleX} y2={ankleY} w1={11} w2={8} />
      <AtlasShoe x={ankleX} y={ankleY} angle={hasTrx || isSquatOrWall ? 180 : 0} />

      {hasBand && <line x1={hipX - 12} y1={118} x2={kneeX + 4} y2={118} stroke="#10B981" strokeWidth="4" />}

      {isEnd && (
        <>
          <path
            d={isSquatOrWall ? 'M 170 68 L 170 104' : 'M 164 118 L 198 118'}
            fill="none"
            stroke="#2563EB"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d={isSquatOrWall ? 'M 164 95 L 170 106 L 176 95' : 'M 189 112 L 200 118 L 189 124'}
            fill="none"
            stroke="#2563EB"
            strokeWidth="3"
            strokeLinecap="round"
          />
          {angleLabel && (
            <text x="14" y="24" fontSize="9.5" fontWeight="800" fill="#1D4ED8">
              {angleLabel}
            </text>
          )}
        </>
      )}

      {showAnatomy && (
        <AnatomyOverlay
          pelvisBone={{ x: hipX, y: hipY }}
          hip={{ x: hipX, y: hipY }}
          knee={{ x: kneeX, y: kneeY }}
          ankle={{ x: ankleX, y: ankleY }}
          agonistaPos={{ x: (hipX + kneeX) / 2, y: (hipY + kneeY) / 2, rx: 12, ry: 8, r: -15 }}
          estabilizadorPos={{ x: hipX + 6, y: hipY - 12, rx: 10, ry: 7 }}
        />
      )}
    </svg>
  );
}

export default function ExerciseFigure({
  exercise,
  onSelectMuscle,
  compact = false
}) {
  const [showAnatomy, setShowAnatomy] = useState(false);
  const [viewMode, setViewMode] = useState('dual'); // 'dual' (inicial+final) | 'frontal' | 'compare' (correcta vs incorrecta)
  const [photoLoaded, setPhotoLoaded] = useState(false);
  const [photoFailed, setPhotoFailed] = useState(false);

  if (!exercise) return null;

  const baseUrl = import.meta.env.BASE_URL || './';
  const candidateImgPath = exercise.imagen?.ruta
    ? `${baseUrl}${exercise.imagen.ruta.replace(/^public\//, '')}`
    : null;

  const meta = exercise.atlasMeta || {
    anguloReferencia: 'Rango controlado sin dolor',
    plano: 'ambos',
    errorCompensacion: 'Compensación pélvica o valgo de rodilla derecha',
    tecnicaCorrecta: 'Pelvis estable y rodilla alineada con el 2.º dedo'
  };

  // Vista compacta para tarjetas de listado
  if (compact) {
    return (
      <div className="relative h-36 overflow-hidden rounded-2xl border border-slate-300 bg-slate-50 dark:border-slate-700">
        <AtlasSceneSVG
          poseKey={exercise.poseBase}
          material={exercise.materialDetalle || exercise.material}
          phaseMode="end"
          showAnatomy={false}
          angleLabel={meta.anguloReferencia}
        />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 border-t border-slate-200 bg-white/95 px-2.5 py-1 text-[10px]">
          <span className="truncate font-bold text-slate-900">{meta.anguloReferencia}</span>
          <span className="shrink-0 rounded bg-amber-100 px-1.5 py-0.5 text-[9px] font-bold text-amber-900">
            Atlas SVG
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-3 rounded-2xl border border-slate-300 bg-white p-3.5 shadow-sm dark:border-slate-700 dark:bg-slate-900/70 sm:p-4">
      {/* Barra de controles del Atlas Anatómico */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => setViewMode('dual')}
            className={`rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
              viewMode === 'dual'
                ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-950'
                : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            Inicial → Final
          </button>

          <button
            type="button"
            onClick={() => setViewMode('frontal')}
            className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
              viewMode === 'frontal'
                ? 'bg-blue-700 text-white'
                : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <Eye className="h-3.5 w-3.5" /> Vista frontal
          </button>

          <button
            type="button"
            onClick={() => setViewMode('compare')}
            className={`inline-flex items-center gap-1 rounded-xl px-2.5 py-1.5 text-xs font-bold transition ${
              viewMode === 'compare'
                ? 'bg-amber-600 text-white'
                : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            Correcta ✓ vs Error ✕
          </button>
        </div>

        {/* Botón obligatorio "Ver músculos y huesos" */}
        <button
          type="button"
          onClick={() => setShowAnatomy((v) => !v)}
          aria-pressed={showAnatomy}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold transition ${
            showAnatomy
              ? 'bg-emerald-700 text-white shadow-glow-emerald dark:bg-emerald-500 dark:text-slate-950'
              : 'border border-emerald-700 bg-emerald-50 text-emerald-950 hover:bg-emerald-100 dark:border-emerald-500/50 dark:bg-emerald-500/15 dark:text-emerald-200'
          }`}
        >
          <Layers className="h-3.5 w-3.5" />
          {showAnatomy ? 'Ocultar músculos y huesos' : 'Ver músculos y huesos'}
        </button>
      </div>

      {/* Intento silencioso de fotografía WebP real (Opción A) con lazy loading */}
      {candidateImgPath && !photoFailed && (
        <img
          src={candidateImgPath}
          alt={exercise.imagen?.alt || exercise.nombre}
          loading="lazy"
          onLoad={() => setPhotoLoaded(true)}
          onError={() => setPhotoFailed(true)}
          className={photoLoaded ? 'max-h-64 w-full rounded-xl object-contain bg-slate-50' : 'hidden'}
        />
      )}

      {/* Vistas del Atlas Anatómico (2 paneles lado a lado o frontal) */}
      {!photoLoaded && (
        <div className="relative">
          {/* Insignia "Imagen pendiente" */}
          <span className="absolute right-2 top-2 z-10 inline-flex items-center gap-1 rounded-lg border border-amber-600/40 bg-amber-50/95 px-2 py-0.5 text-[10px] font-bold text-amber-950 shadow-sm">
            <ImageIcon className="h-3 w-3 text-amber-700" />
            Imagen pendiente · Atlas SVG
          </span>

          {viewMode === 'dual' && (
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className="overflow-hidden rounded-xl border border-slate-300 bg-slate-50 dark:border-slate-700">
                <div className="flex items-center justify-between border-b border-slate-200 bg-white px-2.5 py-1 text-[11px] font-extrabold text-slate-900">
                  <span>1 · Posición inicial</span>
                  <span className="text-slate-600">Preparación</span>
                </div>
                <div className="h-40">
                  <AtlasSceneSVG
                    poseKey={exercise.poseBase}
                    material={exercise.materialDetalle || exercise.material}
                    phaseMode="start"
                    showAnatomy={showAnatomy}
                  />
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-emerald-700/40 bg-slate-50 dark:border-emerald-500/40">
                <div className="flex items-center justify-between border-b border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-extrabold text-emerald-950">
                  <span>2 · Posición final</span>
                  <span className="text-emerald-800">{meta.anguloReferencia}</span>
                </div>
                <div className="h-40">
                  <AtlasSceneSVG
                    poseKey={exercise.poseBase}
                    material={exercise.materialDetalle || exercise.material}
                    phaseMode="end"
                    showAnatomy={showAnatomy}
                    angleLabel={meta.anguloReferencia}
                  />
                </div>
              </div>
            </div>
          )}

          {viewMode === 'frontal' && (
            <div className="overflow-hidden rounded-xl border border-blue-700/40 bg-slate-50">
              <div className="flex items-center justify-between border-b border-blue-200 bg-blue-50 px-3 py-1 text-xs font-extrabold text-blue-950">
                <span>Vista frontal · Alineación cadera–rodilla–tobillo</span>
                <span>Lado derecho resaltado</span>
              </div>
              <div className="h-48">
                <AtlasSceneSVG
                  poseKey={exercise.poseBase}
                  material={exercise.materialDetalle || exercise.material}
                  phaseMode="frontal"
                  showAnatomy={showAnatomy}
                />
              </div>
            </div>
          )}

          {viewMode === 'compare' && (
            <div className="grid gap-2.5 sm:grid-cols-2">
              <div className="overflow-hidden rounded-xl border-2 border-red-600/60 bg-red-50/40">
                <div className="flex items-center gap-1.5 border-b border-red-200 bg-red-50 px-2.5 py-1 text-xs font-extrabold text-red-900">
                  <XCircle className="h-4 w-4 text-red-600" /> Incorrecta (Evitar)
                </div>
                <div className="h-40">
                  <AtlasSceneSVG
                    poseKey={exercise.poseBase}
                    material={exercise.materialDetalle || exercise.material}
                    phaseMode="incorrect"
                    showAnatomy={showAnatomy}
                  />
                </div>
                <p className="border-t border-red-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-red-900">
                  ✕ {meta.errorCompensacion}
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border-2 border-emerald-600/60 bg-emerald-50/40">
                <div className="flex items-center gap-1.5 border-b border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-950">
                  <CheckCircle2 className="h-4 w-4 text-emerald-700" /> Correcta (Recomendada)
                </div>
                <div className="h-40">
                  <AtlasSceneSVG
                    poseKey={exercise.poseBase}
                    material={exercise.materialDetalle || exercise.material}
                    phaseMode="frontal"
                    showAnatomy={showAnatomy}
                  />
                </div>
                <p className="border-t border-emerald-200 bg-white px-2.5 py-1.5 text-[11px] font-bold text-emerald-950">
                  ✓ {meta.tecnicaCorrecta}
                </p>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Leyenda anatómica y chips interactivos de músculos y huesos */}
      {showAnatomy && (
        <div className="space-y-2 rounded-xl border border-slate-300 bg-slate-50 p-3 dark:border-slate-700 dark:bg-slate-800/60">
          <div className="flex flex-wrap items-center gap-3 text-[11px] font-bold text-slate-800 dark:text-slate-200">
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" /> Agonistas activos
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full bg-blue-600" /> Estabilizadores
            </span>
            <span className="inline-flex items-center gap-1">
              <span className="h-2.5 w-2.5 rounded-full border-2 border-emerald-600" /> Aro luminoso: cadera y rodilla der.
            </span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(exercise.agonistas || []).map((id) => (
              <MuscleChip key={`ag-${id}`} id={id} role="agonista" onSelect={onSelectMuscle} />
            ))}
            {(exercise.estabilizadores || []).map((id) => (
              <MuscleChip key={`st-${id}`} id={id} role="estabilizador" onSelect={onSelectMuscle} />
            ))}
            {(exercise.musculos || [])
              .filter(
                (id) =>
                  !(exercise.agonistas || []).includes(id) &&
                  !(exercise.estabilizadores || []).includes(id)
              )
              .map((id) => (
                <MuscleChip key={`str-${id}`} id={id} role="default" onSelect={onSelectMuscle} />
              ))}
          </div>
        </div>
      )}

      {/* Nota clínica sobre revisión de imágenes IA y ruta de reemplazo */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px] text-slate-600 dark:text-slate-400">
        <span className="inline-flex items-center gap-1">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-400" />
          Las fotografías generadas con IA deben ser revisadas por un profesional sanitario antes de publicarse.
        </span>
        <span className="font-mono text-[10px]">
          <AlertCircle className="mr-1 inline h-3 w-3" />
          {exercise.imagen?.ruta}
        </span>
      </div>
    </div>
  );
}
