import React, { useState } from 'react';
import { CheckCircle2, Image as ImageIcon, ShieldAlert, XCircle } from 'lucide-react';

/**
 * Ilustración didáctica realista de la Reeducación de la Marcha (Sección 13):
 * - Vista lateral completa de un hombre adulto de 50 años, descalzo y con ropa deportiva ajustada.
 * - Zoom circular anatómico del pie y tobillo derechos mostrando talón, arco plantar (azul #3B82F6),
 *   bola del pie, dedos y zonas de contacto real con el suelo (verde #10B981).
 * - Aro luminoso en el lado derecho, flechas de dirección de peso/avance, etiquetas en español y
 *   comparativa ✔ (Pie normal) vs ✖ (Mi compensación).
 * - Pasada de huellas vista desde arriba con curva de centro de presiones.
 */

function BodySeg({ x1, y1, x2, y2, w1 = 14, w2 = 10, fill = '#D9B99B', stroke = '#334155' }) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  return (
    <path
      d={`M ${x1 + nx * (w1 / 2)} ${y1 + ny * (w1 / 2)} L ${x2 + nx * (w2 / 2)} ${y2 + ny * (w2 / 2)} A ${w2 / 2} ${w2 / 2} 0 1 1 ${x2 - nx * (w2 / 2)} ${y2 - ny * (w2 / 2)} L ${x1 - nx * (w1 / 2)} ${y1 - ny * (w1 / 2)} A ${w1 / 2} ${w1 / 2} 0 1 1 ${x1 + nx * (w1 / 2)} ${y1 + ny * (w1 / 2)} Z`}
      fill={fill}
      stroke={stroke}
      strokeWidth="1.2"
    />
  );
}

/** Pie anatómico descalzo detallado para el Zoom Circular */
function DetailedBarefootZoom({ stageNumber, isComp, compId }) {
  // Orientación del pie según la etapa (1..6)
  // 1: talón toca, punta elevada (-22°)
  // 2: pie plano amortiguando (0°)
  // 3: pie plano pleno apoyo medio (0°)
  // 4: talón despegado (+24° sobre bola del pie)
  // 5: despegue dedos (+46° punta del dedo gordo)
  // 6: pie en el aire elevado en dorsiflexión (-14°, flotando sobre suelo)
  const configs = {
    1: { angle: -22, yShift: 0, pivotX: 28, pivotY: 74, contact: 'heel', label: 'Contacto talón' },
    2: { angle: 0, yShift: 0, pivotX: 52, pivotY: 74, contact: 'flat', label: 'Apoyo plantar' },
    3: { angle: 0, yShift: 0, pivotX: 55, pivotY: 74, contact: 'mid', label: 'Trípode y arco' },
    4: { angle: 24, yShift: 0, pivotX: 78, pivotY: 74, contact: 'ball', label: 'Talón despegado' },
    5: { angle: 46, yShift: 0, pivotX: 90, pivotY: 74, contact: 'toes', label: 'Despegue dedos' },
    6: { angle: -12, yShift: -16, pivotX: 52, pivotY: 74, contact: 'air', label: 'Pie en el aire' }
  };

  const cfg = configs[stageNumber] || configs[1];
  const errAngle =
    isComp && compId === 'golpe-talon'
      ? -34
      : isComp && compId === 'pasos-largos'
        ? -30
        : cfg.angle;

  return (
    <g transform="translate(186, 12)">
      {/* Marco del zoom circular */}
      <defs>
        <clipPath id={`footZoomClip-${stageNumber}`}>
          <circle cx="62" cy="54" r="50" />
        </clipPath>
      </defs>
      <circle
        cx="62"
        cy="54"
        r="52"
        fill="#FFFFFF"
        stroke={isComp ? '#DC2626' : '#10B981'}
        strokeWidth="3.2"
      />

      <g clipPath={`url(#footZoomClip-${stageNumber})`}>
        <rect x="8" y="2" width="110" height="106" fill="#F8FAFC" />
        {/* Suelo dentro del zoom */}
        <rect x="8" y="76" width="110" height="32" fill="#E2E8F0" />
        <line x1="8" y1="76" x2="118" y2="76" stroke="#64748B" strokeWidth="2" />

        {/* Pie y tobillo anatómicos descalzos rotados sobre su punto de apoyo real */}
        <g transform={`translate(0, ${cfg.yShift}) rotate(${errAngle}, ${cfg.pivotX}, ${cfg.pivotY})`}>
          {/* Tobillo / tibia baja */}
          <path
            d="M 28 16 L 44 16 L 46 52 L 26 52 Z"
            fill="#E2C7B0"
            stroke="#334155"
            strokeWidth="1.2"
          />
          {/* Maléolo tobillo */}
          <circle cx="35" cy="48" r="5" fill="#F1E0D0" stroke="#475569" strokeWidth="1" />

          {/* Contorno realista del pie descalzo: talón -> arco -> bola del pie -> dedos */}
          <path
            d="M 26 50 C 20 56 18 68 24 74 C 30 78 38 76 46 72 C 55 68 64 70 74 74 C 82 77 92 76 98 73 C 102 71 102 65 96 63 C 86 60 72 58 60 54 C 52 50 47 46 44 46 Z"
            fill="#E2C7B0"
            stroke="#1E293B"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          {/* Separación visual de dedos */}
          <path d="M 88 64 L 94 72 M 92 64 L 97 70" stroke="#78716C" strokeWidth="1" strokeLinecap="round" />

          {/* ARCO PLANTAR resaltado en AZUL (#3B82F6) */}
          <path
            d="M 41 72 Q 55 63 69 72"
            fill="none"
            stroke="#2563EB"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* ZONAS DE CONTACTO CON EL SUELO en VERDE (#10B981) o ROJO si hay golpe/error */}
          {cfg.contact === 'heel' && (
            <ellipse
              cx="27"
              cy="74"
              rx="10"
              ry="4.5"
              fill={isComp ? '#DC2626' : '#10B981'}
              opacity="0.75"
            />
          )}
          {(cfg.contact === 'flat' || cfg.contact === 'mid') && (
            <>
              <ellipse cx="28" cy="74" rx="9" ry="4" fill="#10B981" opacity="0.75" />
              <ellipse cx="76" cy="74" rx="11" ry="4" fill="#10B981" opacity="0.75" />
            </>
          )}
          {cfg.contact === 'ball' && (
            <ellipse cx="78" cy="74" rx="12" ry="4.5" fill="#10B981" opacity="0.8" />
          )}
          {cfg.contact === 'toes' && (
            <ellipse cx="92" cy="72" rx="9" ry="4.5" fill="#10B981" opacity="0.85" />
          )}
        </g>

        {/* Flecha de peso y dirección en el zoom */}
        {cfg.contact !== 'air' ? (
          <g stroke={isComp ? '#DC2626' : '#2563EB'} strokeWidth="2.4" fill="none" strokeLinecap="round">
            <path d="M 60 12 L 60 32" />
            <path d="M 55 26 L 60 33 L 65 26" />
          </g>
        ) : (
          <g stroke="#2563EB" strokeWidth="2.4" fill="none" strokeLinecap="round">
            <path d="M 40 24 L 84 24" />
            <path d="M 77 19 L 85 24 L 77 29" />
          </g>
        )}

        {/* Etiquetas cortas en español dentro del zoom */}
        <text x="20" y="90" fontSize="8" fontWeight="800" fill="#0F172A">Talón</text>
        <text x="48" y="90" fontSize="8" fontWeight="800" fill="#1D4ED8">Arco</text>
        <text x="72" y="90" fontSize="8" fontWeight="800" fill="#047857">Bola/Dedos</text>
        <text x="62" y="102" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#475569">
          {cfg.label}
        </text>
      </g>

      {/* Símbolo ✔ / ✖ en el borde del zoom */}
      <circle cx="102" cy="18" r="11" fill={isComp ? '#DC2626' : '#059669'} />
      {isComp ? (
        <path d="M 97 13 L 107 23 M 107 13 L 97 23" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" />
      ) : (
        <path d="M 96 18 L 100 22 L 108 14" fill="none" stroke="#FFFFFF" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      )}
    </g>
  );
}

/** Pasada de huellas vista desde arriba: Talón → Borde externo → Bola del pie → Dedos */
export function FootprintProgressionSVG({ activeStageNumber = 1, isComp = false, compId = '' }) {
  const stageToProgress = { 1: 1, 2: 2, 3: 2, 4: 3, 5: 4, 6: 4 };
  const activeStep = stageToProgress[activeStageNumber] || 1;
  const outToeRotate = isComp && compId === 'pie-afuera' ? 24 : 4;

  return (
    <div className="rounded-2xl border border-slate-300 bg-white p-3.5 dark:border-slate-700 dark:bg-slate-900/70">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-display text-xs font-extrabold uppercase tracking-wider text-slate-900 dark:text-white">
          Huellas vistas desde arriba · Progresión del peso plantar
        </p>
        <span className="text-[11px] font-bold text-emerald-800 dark:text-emerald-400">
          1. Talón → 2. Borde externo → 3. Bola del pie → 4. Dedo gordo
        </span>
      </div>

      <svg
        viewBox="0 0 360 110"
        className="mt-2 h-24 w-full"
        role="img"
        aria-label="Pasada de huellas vista desde arriba mostrando el recorrido del peso desde el talón por el borde externo hacia la bola del pie y el dedo gordo"
      >
        <rect width="360" height="110" rx="10" fill="#F8FAFC" />
        {/* Línea central de avance */}
        <line x1="18" y1="55" x2="342" y2="55" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="5 4" />

        {/* Huella Izquierda (referencia) */}
        <g transform="translate(52, 22)">
          <path
            d="M 8 18 C 12 6 42 4 58 10 C 68 14 66 26 52 28 C 36 29 22 24 12 24 C 6 24 6 21 8 18 Z"
            fill="#CBD5E1"
            stroke="#64748B"
            strokeWidth="1.2"
          />
          <circle cx="67" cy="11" r="4" fill="#94A3B8" />
          <circle cx="71" cy="17" r="2.6" fill="#94A3B8" />
          <circle cx="70" cy="22" r="2.2" fill="#94A3B8" />
          <text x="26" y="42" fontSize="8.5" fontWeight="700" fill="#64748B">Pie izq.</text>
        </g>

        {/* Huella Derecha (en foco con curva de centro de presiones) */}
        <g transform={`translate(174, 58) rotate(${outToeRotate}, 36, 18)`}>
          {/* Aro luminoso derecho */}
          <ellipse cx="42" cy="18" rx="44" ry="22" fill="#10B981" opacity="0.1" stroke="#10B981" strokeWidth="1.4" strokeDasharray="3 3" />
          {/* Silueta de planta derecha */}
          <path
            d="M 8 16 C 12 28 42 30 58 24 C 68 20 66 8 52 6 C 36 5 22 10 12 10 C 6 10 6 13 8 16 Z"
            fill="#E2E8F0"
            stroke={isComp && compId === 'pie-afuera' ? '#DC2626' : '#0F172A'}
            strokeWidth="1.6"
          />
          {/* Arco interno resaltado en azul */}
          <path d="M 24 9 Q 38 14 52 8" fill="none" stroke="#2563EB" strokeWidth="2.8" strokeLinecap="round" />
          {/* Dedos */}
          <circle cx="67" cy="10" r="4.5" fill={activeStep >= 4 ? '#10B981' : '#94A3B8'} />
          <circle cx="72" cy="16" r="2.8" fill="#94A3B8" />
          <circle cx="71" cy="21" r="2.4" fill="#94A3B8" />
          <circle cx="68" cy="25" r="2" fill="#94A3B8" />

          {/* Curva de progresión del peso: Talón (1) -> Borde externo (2) -> Bola (3) -> Dedo gordo (4) */}
          <path
            d="M 16 18 Q 38 26 56 18 Q 62 14 67 10"
            fill="none"
            stroke="#2563EB"
            strokeWidth="2.6"
            strokeLinecap="round"
          />

          {/* 4 puntos numerados de presión */}
          <circle cx="16" cy="18" r={activeStep === 1 ? 5.5 : 3.8} fill={activeStep >= 1 ? '#10B981' : '#94A3B8'} stroke="#FFF" strokeWidth="1.2" />
          <circle cx="38" cy="23" r={activeStep === 2 ? 5.5 : 3.8} fill={activeStep >= 2 ? '#10B981' : '#94A3B8'} stroke="#FFF" strokeWidth="1.2" />
          <circle cx="56" cy="18" r={activeStep === 3 ? 5.5 : 3.8} fill={activeStep >= 3 ? '#10B981' : '#94A3B8'} stroke="#FFF" strokeWidth="1.2" />
          <circle cx="67" cy="10" r={activeStep === 4 ? 5.5 : 3.8} fill={activeStep >= 4 ? '#10B981' : '#94A3B8'} stroke="#FFF" strokeWidth="1.2" />
        </g>

        {/* Etiquetas claras */}
        <text x="184" y="103" fontSize="8.5" fontWeight="800" fill="#047857">1 Talón</text>
        <text x="228" y="103" fontSize="8.5" fontWeight="800" fill="#1D4ED8">2 Externo</text>
        <text x="275" y="103" fontSize="8.5" fontWeight="800" fill="#047857">3 Bola</text>
        <text x="314" y="103" fontSize="8.5" fontWeight="800" fill="#047857">4 Dedos</text>
      </svg>
    </div>
  );
}

export default function GaitStageIllustration({
  stage,
  isCompensation = false,
  compensationId = 'pasos-largos'
}) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const n = stage?.numero || 1;
  const baseUrl = import.meta.env.BASE_URL || './';
  const webpSrc = stage?.imagen?.ruta ? `${baseUrl}${stage.imagen.ruta.replace(/^public\//, '')}` : null;

  // Postura lateral completa del hombre adulto de 50 años según la etapa (1..6)
  const postures = {
    1: { rKneeX: 112, rKneeY: 112, rAnkleX: 126, rAnkleY: 142, lKneeX: 76, lKneeY: 114, lAnkleX: 58, lAnkleY: 140 },
    2: { rKneeX: 108, rKneeY: 112, rAnkleX: 114, rAnkleY: 142, lKneeX: 74, lKneeY: 116, lAnkleX: 54, lAnkleY: 136 },
    3: { rKneeX: 94, rKneeY: 112, rAnkleX: 94, rAnkleY: 142, lKneeX: 106, lKneeY: 110, lAnkleX: 96, lAnkleY: 132 },
    4: { rKneeX: 84, rKneeY: 114, rAnkleX: 70, rAnkleY: 138, lKneeX: 112, lKneeY: 112, lAnkleX: 122, lAnkleY: 142 },
    5: { rKneeX: 86, rKneeY: 116, rAnkleX: 64, rAnkleY: 134, lKneeX: 114, lKneeY: 112, lAnkleX: 124, lAnkleY: 142 },
    6: { rKneeX: 116, rKneeY: 106, rAnkleX: 106, rAnkleY: 130, lKneeX: 88, lKneeY: 112, lAnkleX: 88, lAnkleY: 142 }
  };

  const p = postures[n] || postures[1];
  const overstrideOffset = isCompensation && compensationId === 'pasos-largos' ? 18 : 0;
  const hipDrop = isCompensation && compensationId === 'cadera-cae' ? 5 : 0;

  return (
    <div className="space-y-3">
      {/* Carga progresiva opcional WebP real */}
      {webpSrc && !imgFailed && (
        <img
          src={webpSrc}
          alt={stage.imagen.alt}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgFailed(true)}
          className={imgLoaded ? 'max-h-64 w-full rounded-2xl border border-slate-300 object-contain bg-slate-50' : 'hidden'}
        />
      )}

      {!imgLoaded && (
        <div className="relative overflow-hidden rounded-2xl border border-slate-300 bg-slate-50 dark:border-slate-700">
          {/* Insignia Imagen pendiente */}
          <span className="absolute left-3 top-2.5 z-10 inline-flex items-center gap-1 rounded-lg border border-amber-600/40 bg-amber-50/95 px-2 py-0.5 text-[10px] font-bold text-amber-950">
            <ImageIcon className="h-3 w-3 text-amber-700" />
            Imagen pendiente · Ilustración didáctica
          </span>

          <svg
            viewBox="0 0 310 166"
            className="h-56 w-full sm:h-64"
            role="img"
            aria-label={`${stage.nombreSencillo} (${stage.etiquetaPct}). Vista lateral completa de hombre adulto descalzo con zoom circular del pie derecho.`}
          >
            <rect width="310" height="166" fill="#F8FAFC" />
            {/* Suelo limpio */}
            <rect x="10" y="146" width="290" height="8" rx="4" fill="#CBD5E1" />

            {/* Línea de eje vertical de cabeza */}
            <line x1="92" y1="12" x2="92" y2="146" stroke="#10B981" strokeWidth="1.4" strokeDasharray="4 4" opacity="0.7" />

            {/* Flecha dirección de avance */}
            <g stroke="#2563EB" strokeWidth="2.8" fill="none" strokeLinecap="round">
              <path d="M 118 28 L 164 28" />
              <path d="M 156 23 L 166 28 L 156 33" />
            </g>
            <text x="118" y="21" fontSize="8.5" fontWeight="800" fill="#1D4ED8">Avance →</text>

            {/* Pierna izquierda de fondo */}
            <BodySeg x1={90} y1={84} x2={p.lKneeX} y2={p.lKneeY} w1={13} w2={10} fill="#B8977D" />
            <BodySeg x1={p.lKneeX} y1={p.lKneeY} x2={p.lAnkleX} y2={p.lAnkleY} w1={10} w2={7.5} fill="#B8977D" />
            <ellipse cx={p.lAnkleX + 5} cy={p.lAnkleY + 2} rx="10" ry="3.5" fill="#9A7A62" />

            {/* Cabeza realista hombre 50 años */}
            <ellipse cx="92" cy="29" rx="10.5" ry="12" fill="#E2C7B0" stroke="#334155" strokeWidth="1.2" />
            <path d="M 82 28 C 82 15 96 14 101 21 C 95 20 88 22 82 28 Z" fill="#475569" />
            <circle cx="96" cy="28" r="1.2" fill="#0F172A" />

            {/* Torso camiseta ajustada + mallas */}
            <BodySeg x1={92} y1={42} x2={92} y2={80 + hipDrop} w1={18} w2={17} fill="#334155" stroke="#0F172A" />
            <BodySeg x1={90} y1={78 + hipDrop} x2={94} y2={90 + hipDrop} w1={18} w2={17} fill="#0F172A" stroke="#0F172A" />

            {/* Braceo natural */}
            <BodySeg x1={92} y1={50} x2={72} y2={78} w1={8} w2={6.5} fill="#B8977D" />
            <BodySeg x1={92} y1={50} x2={114} y2={74} w1={8.5} w2={6.5} fill="#E2C7B0" />

            {/* PIERNA DERECHA EN FOCO (descalza) */}
            <BodySeg x1={93} y1={84 + hipDrop} x2={p.rKneeX + overstrideOffset * 0.6} y2={p.rKneeY} w1={14.5} w2={11} fill="#E2C7B0" stroke="#0F172A" />
            <BodySeg x1={p.rKneeX + overstrideOffset * 0.6} y1={p.rKneeY} x2={p.rAnkleX + overstrideOffset} y2={p.rAnkleY} w1={11} w2={8} fill="#E2C7B0" stroke="#0F172A" />
            {/* Pie derecho descalzo */}
            <path
              d={`M ${p.rAnkleX + overstrideOffset - 5} ${p.rAnkleY + 1} L ${p.rAnkleX + overstrideOffset + 14} ${p.rAnkleY + (n === 1 ? -4 : 2)} L ${p.rAnkleX + overstrideOffset + 12} ${p.rAnkleY + 4} L ${p.rAnkleX + overstrideOffset - 5} ${p.rAnkleY + 4} Z`}
              fill="#E2C7B0"
              stroke="#0F172A"
              strokeWidth="1.2"
            />

            {/* Aros luminosos en lado derecho (cadera, rodilla y pie) */}
            <circle cx={93} cy={84 + hipDrop} r="9" fill="none" stroke={isCompensation && compensationId === 'cadera-cae' ? '#DC2626' : '#10B981'} strokeWidth="2.2" />
            <circle cx={p.rKneeX + overstrideOffset * 0.6} cy={p.rKneeY} r="8" fill="none" stroke={isCompensation && compensationId === 'rodilla-valgo' ? '#DC2626' : '#3B82F6'} strokeWidth="2.2" />
            <circle cx={p.rAnkleX + overstrideOffset + 4} cy={p.rAnkleY + 1} r="10" fill="none" stroke="#10B981" strokeWidth="1.8" strokeDasharray="3 2" />

            {/* Línea de conexión al Zoom Circular del pie */}
            <line
              x1={p.rAnkleX + overstrideOffset + 14}
              y1={p.rAnkleY - 2}
              x2="202"
              y2="92"
              stroke="#10B981"
              strokeWidth="1.5"
              strokeDasharray="4 3"
            />

            {/* ZOOM CIRCULAR DETALLADO DEL PIE Y TOBILLO */}
            <DetailedBarefootZoom
              stageNumber={n}
              isComp={isCompensation}
              compId={compensationId}
            />

            {/* Etiqueta de etapa abajo izquierda */}
            <text x="16" y="162" fontSize="9.5" fontWeight="800" fill="#0F172A">
              Etapa {n}/6 · {stage.nombreSencillo} ({stage.etiquetaPct})
            </text>
          </svg>

          {/* Barra estado ✔ / ✖ */}
          <div
            className={`flex flex-wrap items-center justify-between gap-2 border-t px-3.5 py-2 text-xs font-bold ${
              isCompensation
                ? 'border-red-200 bg-red-50 text-red-950'
                : 'border-emerald-200 bg-emerald-50 text-emerald-950'
            }`}
          >
            <span className="inline-flex items-center gap-1.5">
              {isCompensation ? (
                <XCircle className="h-4 w-4 text-red-600" />
              ) : (
                <CheckCircle2 className="h-4 w-4 text-emerald-700" />
              )}
              {isCompensation ? 'Modo Compensación (✖ Error a corregir)' : 'Modo Pie Normal (✔ Patrón eficiente)'}
            </span>
            <span className="inline-flex items-center gap-1 text-[10.5px] font-semibold text-slate-700">
              <ShieldAlert className="h-3.5 w-3.5 text-amber-700" /> Revisar imágenes IA con fisioterapeuta
            </span>
          </div>
        </div>
      )}

      {/* Huellas vistas desde arriba */}
      <FootprintProgressionSVG
        activeStageNumber={n}
        isComp={isCompensation}
        compId={compensationId}
      />
    </div>
  );
}
