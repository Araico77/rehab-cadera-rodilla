import React from 'react';

/**
 * Motor de Ilustraciones Anatómicas Explicativas (estilo guía clínica de fisioterapia).
 *
 * Características:
 * - Figura humana con proporciones anatómicas reales y volumen (cabeza orientada, torso con camiseta deportiva,
 *   pelvis/pantalón corto, muslos, rodillas, pantorrillas y zapatillas diferenciando talón y puntera).
 * - Diferenciación de profundidad: pierna de apoyo en gris azulado y pierna activa en blanco nítido con
 *   resalte muscular esmeralda (#10B981).
 * - Silueta fantasma punteada ("Posición inicial") + postura final + flecha curva azul eléctrico (#3B82F6)
 *   para comprender el recorrido real de un vistazo desde el suelo o con el TRX.
 * - Material dibujado de forma reconocible (colchoneta, silla, pared, TRX amarillo/negro, miniband verde,
 *   pelota de tenis/espuma, doble pelota cacahuete, cojín, toalla deslizante, libro/escalón, pica, balón).
 * - Etiqueta clínica explicativa en español directamente sobre el dibujo.
 */

const C = {
  skin: '#F1F5F9',
  skinMuted: '#94A3B8',
  shirt: '#334155',
  shirtStroke: '#CBD5E1',
  shorts: '#0F766E',
  shortsActive: '#10B981',
  legBack: '#64748B',
  legFront: '#F8FAFC',
  shoeFront: '#38BDF8',
  shoeBack: '#475569',
  muscleGlow: '#10B981',
  arrow: '#3B82F6',
  ghost: '#94A3B8',
  mat: '#1E293B',
  matTop: '#334155',
  wood: '#78716C',
  trx: '#FACC15',
  band: '#10B981',
  ball: '#EAB308',
  cushion: '#38BDF8',
  towel: '#60A5FA'
};

/** Dibuja una extremidad anatómica con grosor muscular realista */
function Limb({ d, width = 12, color = C.legFront, opacity = 1, dashed = false }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      opacity={opacity}
      strokeDasharray={dashed ? '5 5' : undefined}
    />
  );
}

/** Dibuja cabeza orientada con perfil sutil */
function Head({ cx, cy, r = 11, look = 'right' }) {
  const noseX = look === 'right' ? cx + r - 1 : look === 'left' ? cx - r + 1 : cx;
  const noseY = look === 'up' ? cy - r + 1 : look === 'down' ? cy + r - 1 : cy + 1;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={C.skin} stroke="#0F172A" strokeWidth="1.5" />
      <circle cx={noseX} cy={noseY} r="2.2" fill={C.skin} />
      {/* Pequeña referencia visual de mirada */}
      <circle
        cx={look === 'right' ? cx + 4 : look === 'left' ? cx - 4 : cx + 3}
        cy={look === 'up' ? cy - 4 : cy - 2}
        r="1.3"
        fill="#0F172A"
      />
    </g>
  );
}

/** Zapatilla anatómica con orientación clara talón → puntera */
function Shoe({ x, y, angle = 0, active = true }) {
  return (
    <g transform={`translate(${x},${y}) rotate(${angle})`}>
      <rect
        x="-5"
        y="-4"
        width="17"
        height="7.5"
        rx="3.5"
        fill={active ? C.shoeFront : C.shoeBack}
        stroke="#0F172A"
        strokeWidth="1.2"
      />
    </g>
  );
}

/** Resalte muscular anatómico (zona diana activa) */
function MuscleFocus({ cx, cy, rx = 12, ry = 8, rotate = 0 }) {
  return (
    <g transform={`translate(${cx},${cy}) rotate(${rotate})`}>
      <ellipse cx="0" cy="0" rx={rx + 4} ry={ry + 4} fill={C.muscleGlow} opacity="0.2" />
      <ellipse cx="0" cy="0" rx={rx} ry={ry} fill={C.muscleGlow} opacity="0.45" stroke={C.muscleGlow} strokeWidth="1.5" />
    </g>
  );
}

/** Flecha curva explicativa con punta clara */
function CurvedArrow({ d, head, color = C.arrow }) {
  return (
    <g fill="none" stroke={color} strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
      <path d={head} />
    </g>
  );
}

/** Colchoneta de suelo con profundidad */
function FloorMat({ y = 148 }) {
  return (
    <g>
      <rect x="20" y={y} width="260" height="8" rx="4" fill={C.matTop} stroke="#475569" strokeWidth="1.2" />
      <line x1="12" y1={y + 8} x2="288" y2={y + 8} stroke="#334155" strokeWidth="1.5" />
    </g>
  );
}

/** Escena ilustrada específica por arquetipo */
function renderIllustration(poseKey, material = '') {
  const m = material.toLowerCase();
  const hasBand = m.includes('goma') || m.includes('banda') || m.includes('miniband') || m.includes('cincha');
  const hasTrx = m.includes('trx');
  const hasCushion = m.includes('cojín') || m.includes('almohada') || m.includes('balón') || m.includes('espuma');
  const hasLastre = m.includes('lastre');

  switch (poseKey) {
    // 1. Flexión suave de cadera boca arriba (exterior del hombro)
    case 'supine-hip-flex':
    case 'supine-knee-circles':
      return {
        callout:
          poseKey === 'supine-knee-circles'
            ? 'Dibuja círculos lentos con ambas rodillas'
            : 'Rodilla hacia el exterior del hombro (sin pinzar)',
        svg: (
          <g>
            <FloorMat />
            {/* Silueta fantasma inicio */}
            <Limb d="M 142 138 L 194 136 L 236 138" width={10} color={C.ghost} opacity={0.3} dashed />
            {/* Pierna apoyo flexionada */}
            <Limb d="M 142 138 L 184 106 L 204 142" width={11} color={C.legBack} />
            <Shoe x={204} y={142} angle={0} active={false} />
            {/* Torso y cabeza tumbados */}
            <Head cx={58} cy={132} look="up" />
            <Limb d="M 74 136 L 136 138" width={18} color={C.shirt} />
            <Limb d="M 122 138 L 146 138" width={18} color={C.shorts} />
            {/* Pierna activa flexionada hacia fuera */}
            <MuscleFocus cx={136} cy={130} rx={11} ry={7} rotate={-20} />
            <Limb d="M 142 138 L 154 90 L 194 94" width={12} color={C.legFront} />
            <Shoe x={196} y={92} angle={-12} active />
            {/* Brazos guiando detrás del muslo */}
            <Limb d="M 86 134 L 122 104 L 150 94" width={8} color={C.skinMuted} />
            {hasBand && <line x1="152" y1="92" x2="180" y2="108" stroke={C.band} strokeWidth="4" />}
            {poseKey === 'supine-knee-circles' ? (
              <CurvedArrow d="M 144 68 A 18 14 0 1 1 174 72" head="M 168 68 L 175 74 L 176 64" />
            ) : (
              <CurvedArrow d="M 196 116 Q 186 78 156 76" head="M 164 70 L 154 76 L 164 82" />
            )}
          </g>
        )
      };

    // 2. Deslizamiento de talón / Dejar caer rodilla
    case 'supine-heel-slide':
      return {
        callout: 'Desliza el talón suave sobre toalla sin dolor rotuliano',
        svg: (
          <g>
            <FloorMat />
            {/* Toalla bajo talón */}
            <rect x="184" y="142" width="44" height="6" rx="3" fill={C.towel} />
            {/* Fantasma estirada */}
            <Limb d="M 140 138 L 196 138 L 246 140" width={10} color={C.ghost} opacity={0.35} dashed />
            <Limb d="M 140 138 L 190 138 L 238 140" width={10} color={C.legBack} />
            <Head cx={58} cy={132} look="up" />
            <Limb d="M 74 136 L 134 138" width={18} color={C.shirt} />
            <Limb d="M 120 138 L 146 138" width={18} color={C.shorts} />
            <Limb d="M 86 136 L 118 144" width={8} color={C.skinMuted} />
            {/* Pierna flexionando */}
            <MuscleFocus cx={172} cy={112} rx={12} ry={7} rotate={-35} />
            <Limb d="M 142 138 L 178 102 L 204 140" width={12} color={C.legFront} />
            <Shoe x={204} y={140} angle={-10} active />
            <CurvedArrow d="M 244 128 L 208 128" head="M 216 122 L 206 128 L 216 134" />
          </g>
        )
      };

    // 3. Extensión terminal sobre cojín (SAQ) / Elevación pierna recta (SLR) / Isométrico cuádriceps
    case 'supine-saq':
    case 'supine-slr':
      return {
        callout:
          poseKey === 'supine-slr'
            ? 'Aprieta cuádriceps primero · Sube pierna recta 35°'
            : 'Empuja la corva al cojín · Punta del pie hacia ti',
        svg: (
          <g>
            <FloorMat />
            {poseKey === 'supine-saq' && (
              <ellipse cx="182" cy="136" rx="16" ry="11" fill={C.cushion} opacity="0.7" stroke="#E0F2FE" strokeWidth="1.5" />
            )}
            <Limb d="M 138 138 L 176 106 L 194 142" width={11} color={C.legBack} />
            <Shoe x={194} y={142} active={false} />
            <Head cx={56} cy={132} look="up" />
            <Limb d="M 72 136 L 132 138" width={18} color={C.shirt} />
            <Limb d="M 118 138 L 144 138" width={18} color={C.shorts} />
            <Limb d="M 84 136 L 114 144" width={8} color={C.skinMuted} />
            {/* Fantasma abajo */}
            <Limb d="M 142 138 L 184 128 L 236 142" width={10} color={C.ghost} opacity={0.3} dashed />
            {/* Pierna activa extendida */}
            <MuscleFocus cx={166} cy={poseKey === 'supine-slr' ? 118 : 130} rx={15} ry={7} rotate={poseKey === 'supine-slr' ? -25 : -10} />
            {poseKey === 'supine-slr' ? (
              <>
                <Limb d="M 142 138 L 186 112 L 232 88" width={12} color={C.legFront} />
                <Shoe x={234} y={84} angle={-65} active />
                <CurvedArrow d="M 244 132 Q 252 108 242 92" head="M 237 100 L 241 90 L 249 97" />
              </>
            ) : (
              <>
                <Limb d="M 142 138 L 184 124 L 236 118" width={12} color={C.legFront} />
                <Shoe x={238} y={114} angle={-75} active />
                {hasLastre && <rect x="220" y="114" width="12" height="10" rx="3" fill="#F59E0B" />}
                <CurvedArrow d="M 246 138 Q 252 126 248 114" head="M 242 121 L 248 112 L 254 121" />
              </>
            )}
          </g>
        )
      };

    // 4. Puentes de glúteo (clásico, sofá, unipodal, mariposa, toalla deslizante, TRX curl femoral)
    case 'glute-bridge':
    case 'glute-bridge-elevated':
    case 'glute-bridge-single':
    case 'glute-bridge-butterfly':
    case 'glute-bridge-slide':
    case 'trx-hamstring-curl':
      return {
        callout:
          poseKey === 'glute-bridge-slide'
            ? 'Desliza talones en toalla frenando en 4 s'
            : poseKey === 'glute-bridge-single'
              ? 'Pelvis horizontal · Empuja fuerte con glúteo'
              : poseKey === 'trx-hamstring-curl'
                ? 'Talones en TRX · Recoge rodillas sin bajar pelvis'
                : 'Alinea hombros, cadera y rodillas (sin arquear lumbar)',
        svg: (
          <g>
            <FloorMat />
            {poseKey === 'glute-bridge-elevated' && (
              <rect x="210" y="106" width="54" height="42" rx="6" fill={C.wood} opacity="0.65" stroke="#A8A29E" strokeWidth="1.5" />
            )}
            {poseKey === 'glute-bridge-slide' && (
              <rect x="196" y="142" width="46" height="6" rx="3" fill={C.towel} />
            )}
            {poseKey === 'trx-hamstring-curl' && (
              <g>
                <circle cx="222" cy="12" r="4.5" fill={C.trx} />
                <line x1="222" y1="16" x2="216" y2="112" stroke={C.trx} strokeWidth="3" />
                <rect x="208" y="108" width="16" height="8" rx="3" fill="#1E293B" stroke={C.trx} strokeWidth="2" />
              </g>
            )}
            {/* Fantasma pelvis abajo */}
            <Limb d="M 76 138 L 138 138 L 182 104 L 204 142" width={9} color={C.ghost} opacity={0.28} dashed />
            <Head cx={54} cy={134} look="up" />
            {/* Tronco elevado en diagonal recta */}
            <Limb d="M 72 138 L 136 100" width={18} color={C.shirt} />
            <Limb d="M 122 108 L 146 94" width={18} color={C.shortsActive} />
            <MuscleFocus cx={136} cy={104} rx={15} ry={9} rotate={-25} />
            {/* Brazos apoyados en colchoneta */}
            <Limb d="M 78 138 L 122 144" width={8} color={C.skinMuted} />
            {/* Piernas según variante */}
            {poseKey === 'glute-bridge-elevated' ? (
              <>
                <Limb d="M 142 96 L 190 92 L 224 104" width={12} color={C.legFront} />
                <Shoe x={226} y={102} angle={-50} active />
              </>
            ) : poseKey === 'trx-hamstring-curl' ? (
              <>
                <Limb d="M 142 96 L 186 92 L 216 112" width={12} color={C.legFront} />
                <Shoe x={218} y={110} angle={-50} active />
                <CurvedArrow d="M 244 108 L 218 86" head="M 218 95 L 216 85 L 227 87" />
              </>
            ) : poseKey === 'glute-bridge-single' ? (
              <>
                <Limb d="M 142 96 L 186 92 L 204 142" width={11} color={C.legBack} />
                <Shoe x={204} y={142} active={false} />
                <Limb d="M 142 96 L 194 74 L 242 54" width={12} color={C.legFront} />
                <Shoe x={244} y={50} angle={-45} active />
              </>
            ) : (
              <>
                <Limb d="M 142 96 L 188 92 L 208 142" width={12} color={C.legFront} />
                <Shoe x={208} y={142} active />
                {hasBand && <line x1="176" y1="84" x2="194" y2="100" stroke={C.band} strokeWidth="4.5" />}
              </>
            )}
            <CurvedArrow d="M 136 136 L 136 66" head="M 129 75 L 136 64 L 143 75" />
          </g>
        )
      };

    // 5. La Concha (Clamshell), Elevación lateral, Aductores tumbado de lado, Estiramiento cuádriceps lateral
    case 'side-clamshell':
    case 'side-leg-raise':
    case 'side-adductor-lift':
    case 'side-quad-stretch':
      return {
        callout:
          poseKey === 'side-clamshell'
            ? 'Pies juntos · Abre rodilla sin rodar la pelvis atrás'
            : poseKey === 'side-adductor-lift'
              ? 'Eleva pierna inferior recta activando aductores'
              : poseKey === 'side-quad-stretch'
                ? 'Talón suave al glúteo · Rodillas alineadas'
                : 'Talón ligeramente atrás · Sube 30° con glúteo medio',
        svg: (
          <g>
            <FloorMat />
            <Head cx={58} cy={128} look="right" />
            <Limb d="M 52 138 L 76 138" width={8} color={C.skinMuted} />
            <Limb d="M 74 132 L 134 134" width={18} color={C.shirt} />
            <Limb d="M 122 134 L 148 134" width={18} color={C.shortsActive} />
            <MuscleFocus cx={136} cy={128} rx={13} ry={8} />

            {poseKey === 'side-clamshell' && (
              <>
                {/* Pierna inferior apoyada */}
                <Limb d="M 144 134 L 184 122 L 208 140" width={11} color={C.legBack} />
                {/* Pierna superior abriendo */}
                <Limb d="M 144 134 L 182 90 L 208 138" width={12} color={C.legFront} />
                <Shoe x={208} y={140} angle={10} active />
                {hasBand && <line x1="176" y1="94" x2="180" y2="122" stroke={C.band} strokeWidth="4.5" />}
                <CurvedArrow d="M 192 118 Q 198 98 184 78" head="M 178 86 L 183 76 L 192 82" />
              </>
            )}

            {poseKey === 'side-leg-raise' && (
              <>
                <Limb d="M 144 134 L 184 124 L 204 142" width={11} color={C.legBack} />
                <Limb d="M 144 134 L 236 138" width={10} color={C.ghost} opacity={0.3} dashed />
                <Limb d="M 144 134 L 234 94" width={12} color={C.legFront} />
                <Shoe x={236} y={92} angle={-75} active />
                {hasBand && <line x1="214" y1="103" x2="214" y2="138" stroke={C.band} strokeWidth="4" />}
                {hasLastre && <rect x="218" y="94" width="12" height="9" rx="3" fill="#F59E0B" />}
                <CurvedArrow d="M 244 132 Q 252 112 244 94" head="M 237 102 L 243 92 L 251 100" />
              </>
            )}

            {poseKey === 'side-adductor-lift' && (
              <>
                <Limb d="M 144 134 L 178 106 L 194 142" width={11} color={C.legBack} />
                <Shoe x={194} y={142} active={false} />
                <Limb d="M 144 134 L 236 116" width={12} color={C.legFront} />
                <Shoe x={238} y={114} angle={-70} active />
                <CurvedArrow d="M 244 140 L 244 114" head="M 238 122 L 244 112 L 250 122" />
              </>
            )}

            {poseKey === 'side-quad-stretch' && (
              <>
                <Limb d="M 144 134 L 222 140" width={11} color={C.legBack} />
                <Limb d="M 144 134 L 212 116 L 176 96" width={12} color={C.legFront} />
                <Limb d="M 96 130 L 140 106 L 174 96" width={8} color={C.skinMuted} />
                <CurvedArrow d="M 200 104 Q 186 84 166 90" head="M 173 84 L 164 90 L 173 96" />
              </>
            )}
          </g>
        )
      };

    // 6. Plancha lateral sobre rodillas o pies
    case 'side-plank':
      return {
        callout: 'Hombro, cadera y rodillas en línea recta · Glúteo medio activo',
        svg: (
          <g>
            <FloorMat />
            {hasCushion && <rect x="190" y="138" width="32" height="9" rx="4" fill={C.cushion} opacity="0.65" />}
            <Head cx={66} cy={84} look="right" />
            {/* Antebrazo de apoyo */}
            <Limb d="M 86 102 L 84 142 L 106 142" width={10} color={C.skinMuted} />
            {/* Bloque corporal inclinado recto */}
            <Limb d="M 82 96 L 146 110" width={18} color={C.shirt} />
            <Limb d="M 134 108 L 160 114" width={18} color={C.shortsActive} />
            <MuscleFocus cx={146} cy={118} rx={14} ry={8} rotate={12} />
            <Limb d="M 156 114 L 212 138 L 236 132" width={12} color={C.legFront} />
            <CurvedArrow d="M 146 142 L 146 118" head="M 140 126 L 146 116 L 152 126" />
          </g>
        )
      };

    // 7. Extensión boca abajo / Liberación psoas y TFL boca abajo
    case 'prone-hip-ext':
    case 'ball-release-prone':
      return {
        callout:
          poseKey === 'ball-release-prone'
            ? 'Pelota blanda bajo flexor/TFL · Respira lento 40 s'
            : 'Cojín bajo pelvis · Sube 10 cm apretando glúteo (sin lumbar)',
        svg: (
          <g>
            <FloorMat />
            {poseKey === 'ball-release-prone' ? (
              <g>
                <circle cx="146" cy="140" r="8" fill={C.ball} stroke="#0F172A" strokeWidth="1.5" />
                <circle cx="146" cy="140" r="14" fill="none" stroke={C.ball} strokeWidth="1.5" strokeDasharray="3 3" />
              </g>
            ) : (
              <ellipse cx="136" cy="141" rx="18" ry="6" fill={C.cushion} opacity="0.6" />
            )}
            <Head cx={60} cy={128} look="down" />
            <Limb d="M 74 134 L 136 134" width={18} color={C.shirt} />
            <Limb d="M 122 134 L 150 134" width={18} color={C.shortsActive} />
            <Limb d="M 68 134 L 46 142" width={8} color={C.skinMuted} />
            <Limb d="M 148 134 L 234 140" width={11} color={C.legBack} />
            <Shoe x={236} y={140} angle={70} active={false} />
            {poseKey === 'prone-hip-ext' && (
              <>
                <MuscleFocus cx={142} cy={128} rx={13} ry={8} />
                <Limb d="M 148 134 L 232 108" width={12} color={C.legFront} />
                <Shoe x={234} y={108} angle={55} active />
                <CurvedArrow d="M 244 136 L 244 106" head="M 238 114 L 244 104 L 250 114" />
              </>
            )}
          </g>
        )
      };

    // 8. Cuadrupedia: Rockback (Rezo), Patada de burro, Bird-Dog
    case 'quadruped-rockback':
    case 'quadruped-donkey-kick':
    case 'bird-dog':
      return {
        callout:
          poseKey === 'quadruped-rockback'
            ? 'Almohada bajo rodillas · Lleva caderas atrás espalda recta'
            : poseKey === 'quadruped-donkey-kick'
              ? 'Empuja planta del pie al techo sin arquear lumbar'
              : 'Extiende brazo y pierna opuestos · Pelvis como una mesa',
        svg: (
          <g>
            <FloorMat />
            {/* Almohada bajo las rodillas */}
            <rect x="150" y="138" width="34" height="9" rx="4" fill={C.cushion} opacity="0.65" />
            <Head cx={78} cy={80} look="down" />
            <Limb d="M 92 88 L 160 92" width={18} color={C.shirt} />
            <Limb d="M 148 92 L 172 94" width={18} color={C.shortsActive} />
            {/* Brazo apoyo */}
            <Limb d="M 98 92 L 96 142" width={10} color={C.skinMuted} />
            {/* Pierna apoyo */}
            <Limb d="M 164 96 L 164 140 L 194 142" width={11} color={C.legBack} />

            {poseKey === 'quadruped-rockback' && (
              <>
                <Limb d="M 164 96 L 166 140" width={12} color={C.legFront} />
                <MuscleFocus cx={162} cy={96} rx={13} ry={9} />
                <CurvedArrow d="M 146 68 L 192 78" head="M 183 71 L 194 78 L 182 83" />
              </>
            )}

            {poseKey === 'quadruped-donkey-kick' && (
              <>
                <MuscleFocus cx={166} cy={92} rx={13} ry={9} />
                <Limb d="M 168 94 L 216 88 L 218 52" width={12} color={C.legFront} />
                <Shoe x={218} y={48} angle={-10} active />
                <CurvedArrow d="M 234 92 L 234 52" head="M 228 61 L 234 50 L 240 61" />
              </>
            )}

            {poseKey === 'bird-dog' && (
              <>
                <Limb d="M 94 88 L 40 84" width={10} color={C.legFront} />
                <MuscleFocus cx={166} cy={92} rx={13} ry={9} />
                <Limb d="M 168 94 L 238 90" width={12} color={C.legFront} />
                <Shoe x={240} y={88} angle={-75} active />
                <CurvedArrow d="M 214 72 L 246 72" head="M 237 66 L 248 72 L 237 78" />
              </>
            )}
          </g>
        )
      };

    // 9. Sentado en silla: Extensión de rodilla, rotación, abducción, bombeo talones, isquios
    case 'seated-knee-ext':
    case 'seated-hip-abduction':
    case 'seated-calf-pump':
    case 'seated-hamstring':
      return {
        callout:
          poseKey === 'seated-knee-ext'
            ? 'Espalda erguida · Extiende rodilla en 2 s y frena en 3 s'
            : poseKey === 'seated-calf-pump'
              ? 'Eleva ambos talones bombeando gemelos y circulación'
              : poseKey === 'seated-hamstring'
                ? 'Espalda recta · Inclina ligeramente desde la cadera'
                : 'Tronco alto · Rota/abre cadera sin levantar glúteos',
        svg: (
          <g>
            <FloorMat />
            {/* Silla firme realista */}
            <path d="M 86 58 L 86 106 L 138 106 M 92 106 L 92 148 M 132 106 L 132 148" stroke={C.wood} strokeWidth="6" strokeLinecap="round" fill="none" />
            <Head cx={108} cy={42} look="right" />
            <Limb d="M 108 56 L 110 96" width={18} color={C.shirt} />
            <Limb d="M 108 94 L 132 98" width={18} color={C.shortsActive} />
            <Limb d="M 110 66 L 128 96" width={8} color={C.skinMuted} />
            {/* Pierna apoyo */}
            <Limb d="M 122 98 L 160 102 L 162 142" width={11} color={C.legBack} />
            <Shoe x={162} y={142} active={false} />

            {poseKey === 'seated-knee-ext' && (
              <>
                <Limb d="M 124 98 L 166 100 L 170 142" width={10} color={C.ghost} opacity={0.3} dashed />
                <MuscleFocus cx={150} cy={96} rx={15} ry={8} />
                <Limb d="M 124 98 L 170 98 L 220 96" width={12} color={C.legFront} />
                <Shoe x={222} y={92} angle={-75} active />
                {hasBand && <line x1="94" y1="140" x2="212" y2="98" stroke={C.band} strokeWidth="3.5" />}
                <CurvedArrow d="M 190 136 Q 214 128 224 106" head="M 216 112 L 225 104 L 227 115" />
              </>
            )}

            {poseKey === 'seated-calf-pump' && (
              <>
                <MuscleFocus cx={168} cy={124} rx={8} ry={13} />
                <Limb d="M 124 98 L 166 100 L 168 134" width={12} color={C.legFront} />
                <Shoe x={168} y={136} angle={25} active />
                <CurvedArrow d="M 194 142 L 194 114" head="M 188 122 L 194 112 L 200 122" />
              </>
            )}

            {poseKey === 'seated-hamstring' && (
              <>
                <MuscleFocus cx={166} cy={118} rx={16} ry={7} rotate={24} />
                <Limb d="M 124 98 L 172 118 L 216 140" width={12} color={C.legFront} />
                <Shoe x={218} y={138} angle={-65} active />
                <CurvedArrow d="M 134 52 Q 158 58 172 74" head="M 164 73 L 174 75 L 171 65" />
              </>
            )}

            {poseKey === 'seated-hip-abduction' && (
              <>
                <MuscleFocus cx={136} cy={98} rx={13} ry={8} />
                <Limb d="M 124 98 L 176 92 L 188 140" width={12} color={C.legFront} />
                <Shoe x={188} y={140} angle={15} active />
                {hasBand && <line x1="158" y1="96" x2="176" y2="92" stroke={C.band} strokeWidth="4.5" />}
                <CurvedArrow d="M 164 78 L 204 78" head="M 195 72 L 206 78 L 195 84" />
              </>
            )}
          </g>
        )
      };

    // 10. Sentado en suelo: 90/90 y Mariposa
    case 'seated-90-90':
    case 'seated-butterfly':
      return {
        callout:
          poseKey === 'seated-butterfly'
            ? 'Plantas juntas · Deja caer rodillas exhalando'
            : 'Espalda alta · Cambia rodillas de lado desde las caderas',
        svg: (
          <g>
            <FloorMat />
            <Head cx={142} cy={48} look="right" />
            <Limb d="M 140 62 L 136 116" width={20} color={C.shirt} />
            <Limb d="M 124 116 L 154 116" width={18} color={C.shortsActive} />
            <Limb d="M 134 74 L 112 114 L 106 144" width={8} color={C.skinMuted} />
            <MuscleFocus cx={140} cy={120} rx={16} ry={9} />
            {poseKey === 'seated-butterfly' ? (
              <>
                <Limb d="M 132 120 L 96 126 L 140 142" width={11} color={C.legBack} />
                <Limb d="M 148 120 L 188 126 L 146 142" width={12} color={C.legFront} />
                <CurvedArrow d="M 190 102 L 190 126" head="M 184 118 L 190 128 L 196 118" />
              </>
            ) : (
              <>
                <Limb d="M 128 120 L 92 132 L 72 110" width={11} color={C.legBack} />
                <Limb d="M 150 120 L 194 126 L 178 144" width={12} color={C.legFront} />
                <CurvedArrow d="M 164 88 A 28 16 0 0 1 208 98" head="M 200 98 L 210 99 L 207 89" />
              </>
            )}
          </g>
        )
      };

    // 11. Figura 4 (Piramidal), Parabrisas, TFL tumbado, Isquios banda, Compresión balón, Sacro doble pelota
    case 'figure-four-stretch':
    case 'supine-windshield':
    case 'supine-tfl-stretch':
    case 'supine-hamstring-band':
    case 'supine-squeeze':
    case 'supine-ball-crush':
    case 'supine-core':
    case 'dead-bug':
    case 'ball-release-sacrum':
      return {
        callout:
          poseKey === 'figure-four-stretch'
            ? 'Tobillo sobre muslo contrario · Estira glúteo profundo'
            : poseKey === 'supine-hamstring-band'
              ? 'Cincha/goma en planta · Microflexión de rodilla 5°'
              : poseKey === 'ball-release-sacrum'
                ? 'Doble pelota bajo sacro/lumbar · Vaivén muy suave'
                : poseKey === 'dead-bug'
                  ? 'Extiende brazo y pierna contrarios · Lumbar estable'
                  : 'Aprieta suave exhalando · Mantén pelvis neutra',
        svg: (
          <g>
            <FloorMat />
            {poseKey === 'ball-release-sacrum' && (
              <g>
                <circle cx="126" cy="142" r="7" fill={C.ball} stroke="#0F172A" strokeWidth="1.2" />
                <circle cx="138" cy="142" r="7" fill={C.ball} stroke="#0F172A" strokeWidth="1.2" />
              </g>
            )}
            {(poseKey === 'supine-squeeze' || poseKey === 'supine-ball-crush') && (
              <circle cx={poseKey === 'supine-ball-crush' ? 202 : 178} cy={poseKey === 'supine-ball-crush' ? 132 : 104} r="12" fill={C.cushion} opacity="0.75" stroke="#E0F2FE" strokeWidth="1.5" />
            )}
            <Head cx={58} cy={132} look="up" />
            <Limb d="M 74 136 L 134 138" width={18} color={C.shirt} />
            <Limb d="M 120 138 L 146 138" width={18} color={C.shortsActive} />
            {poseKey === 'dead-bug' ? (
              <>
                <Limb d="M 84 134 L 54 104" width={9} color={C.legFront} />
                <Limb d="M 142 138 L 154 96 L 194 96" width={11} color={C.legBack} />
                <Limb d="M 142 138 L 222 118" width={12} color={C.legFront} />
                <MuscleFocus cx={108} cy={134} rx={16} ry={7} />
                <CurvedArrow d="M 192 104 L 228 112" head="M 220 105 L 230 112 L 218 116" />
              </>
            ) : poseKey === 'supine-hamstring-band' ? (
              <>
                <Limb d="M 142 138 L 226 142" width={11} color={C.legBack} />
                <MuscleFocus cx={154} cy={104} rx={8} ry={16} rotate={18} />
                <Limb d="M 142 138 L 162 64" width={12} color={C.legFront} />
                <Shoe x={162} y={60} angle={-10} active />
                <line x1="94" y1="128" x2="162" y2="62" stroke={C.band} strokeWidth="3.5" />
                <CurvedArrow d="M 184 72 Q 166 56 146 66" head="M 155 60 L 145 66 L 155 71" />
              </>
            ) : (
              <>
                <Limb d="M 84 136 L 118 142" width={8} color={C.skinMuted} />
                <Limb d="M 142 138 L 178 102 L 198 140" width={11} color={C.legBack} />
                <MuscleFocus cx={142} cy={130} rx={13} ry={8} />
                <Limb d="M 142 138 L 166 96 L 186 106" width={12} color={C.legFront} />
                <CurvedArrow d="M 176 78 A 20 12 0 0 1 206 86" head="M 198 86 L 208 87 L 204 78" />
              </>
            )}
          </g>
        )
      };

    // 12. TRX: Sentadilla, Zancada, Bisagra, Abducción, Remo, Estiramiento
    case 'trx-squat':
    case 'trx-lunge':
    case 'trx-hinge':
    case 'trx-abduction':
    case 'trx-row':
    case 'trx-stretch':
    case 'trx-psoas-stretch':
      return {
        callout:
          poseKey === 'trx-squat'
            ? 'TRX tenso · Tronco vertical descargando rodilla derecha'
            : poseKey === 'trx-lunge'
              ? 'Baja en vertical · Rodilla delantera sobre 2.º dedo'
              : poseKey === 'trx-hinge'
                ? 'Cadera atrás · Espalda larga y brazos extendidos'
                : poseKey === 'trx-row'
                  ? 'Cuerpo en tabla firme · Junta omóplatos'
                  : 'Apoyo seguro en TRX · Rango controlado sin dolor',
        svg: (
          <g>
            <FloorMat />
            {/* Anclaje superior + correas TRX */}
            <circle cx="54" cy="14" r="5" fill={C.trx} />
            <line x1="54" y1="18" x2="112" y2="76" stroke={C.trx} strokeWidth="3.5" />
            <line x1="54" y1="18" x2="118" y2="82" stroke={C.trx} strokeWidth="2.5" opacity="0.7" />
            <rect x="108" y="73" width="12" height="10" rx="2.5" fill="#1E293B" stroke={C.trx} strokeWidth="2" />

            {poseKey === 'trx-row' ? (
              <>
                <Head cx={154} cy={56} look="left" />
                <Limb d="M 152 68 L 114 78" width={9} color={C.skinMuted} />
                <Limb d="M 152 68 L 136 106" width={18} color={C.shirt} />
                <Limb d="M 138 102 L 128 118" width={18} color={C.shortsActive} />
                <Limb d="M 130 116 L 104 142" width={12} color={C.legFront} />
                <Shoe x={102} y={142} angle={-35} active />
                <CurvedArrow d="M 164 82 L 136 72" head="M 145 69 L 134 72 L 142 80" />
              </>
            ) : poseKey === 'trx-lunge' || poseKey === 'trx-psoas-stretch' ? (
              <>
                <Head cx={162} cy={38} look="left" />
                <Limb d="M 160 52 L 160 92" width={18} color={C.shirt} />
                <Limb d="M 160 88 L 162 102" width={18} color={C.shortsActive} />
                <Limb d="M 158 60 L 114 78" width={9} color={C.skinMuted} />
                {/* Pierna trasera */}
                <Limb d="M 162 96 L 194 124 L 216 142" width={11} color={C.legBack} />
                <Shoe x={216} y={142} angle={35} active={false} />
                {/* Pierna delantera */}
                <MuscleFocus cx={146} cy={104} rx={12} ry={9} />
                <Limb d="M 160 96 L 132 108 L 132 142" width={12} color={C.legFront} />
                <Shoe x={128} y={142} angle={180} active />
                <CurvedArrow d="M 184 62 L 184 94" head="M 178 85 L 184 96 L 190 85" />
              </>
            ) : (
              <>
                <Head cx={164} cy={46} look="left" />
                <Limb d="M 164 60 L 172 96" width={18} color={C.shirt} />
                <Limb d="M 168 92 L 174 104" width={18} color={C.shortsActive} />
                <Limb d="M 162 66 L 114 78" width={9} color={C.skinMuted} />
                <MuscleFocus cx={158} cy={106} rx={14} ry={9} />
                <Limb d="M 172 98 L 140 112 L 144 142" width={12} color={C.legFront} />
                <Shoe x={140} y={142} angle={180} active />
                {hasBand && <line x1="134" y1="112" x2="152" y2="112" stroke={C.band} strokeWidth="4" />}
                <CurvedArrow d="M 196 76 L 196 108" head="M 190 99 L 196 110 L 202 99" />
              </>
            )}
          </g>
        )
      };

    // 13. Pared: Wall Sit, Elevación punteras tibial, Liberación pelota en pared/cintilla
    case 'wall-sit':
    case 'wall-tibialis':
    case 'ball-release-glute':
    case 'ball-release-itband':
      return {
        callout:
          poseKey === 'wall-sit'
            ? 'Ángulo cómodo 40–55° · Rodillas sobre 2.º dedo'
            : poseKey === 'wall-tibialis'
              ? 'Sube punteras al máximo · Fortalece tibial anterior'
              : 'Presión amable con pelota · Evita tocar hueso directo',
        svg: (
          <g>
            <FloorMat />
            {/* Pared sólida */}
            <rect x="64" y="16" width="16" height="132" rx="3" fill="#334155" stroke="#64748B" strokeWidth="1.5" />
            {(poseKey === 'ball-release-glute' || poseKey === 'ball-release-itband') && (
              <g>
                <circle cx="88" cy="96" r="8" fill={C.ball} stroke="#0F172A" strokeWidth="1.5" />
                <circle cx="88" cy="96" r="14" fill="none" stroke={C.ball} strokeWidth="1.5" strokeDasharray="3 3" />
              </g>
            )}
            <Head cx={96} cy={42} look="right" />
            <Limb d="M 94 56 L 94 96" width={18} color={C.shirt} />
            <Limb d="M 94 92 L 108 98" width={18} color={C.shortsActive} />
            {poseKey === 'wall-sit' ? (
              <>
                <MuscleFocus cx={126} cy={98} rx={16} ry={8} />
                <Limb d="M 98 98 L 144 102 L 146 142" width={12} color={C.legFront} />
                <Shoe x={148} y={142} active />
                <CurvedArrow d="M 168 88 L 168 118" head="M 162 110 L 168 120 L 174 110" />
              </>
            ) : poseKey === 'wall-tibialis' ? (
              <>
                <Limb d="M 96 96 L 122 120 L 140 142" width={12} color={C.legFront} />
                <MuscleFocus cx={136} cy={126} rx={7} ry={12} rotate={-25} />
                <Shoe x={144} y={140} angle={-32} active />
                <CurvedArrow d="M 176 142 Q 178 126 164 118" head="M 168 126 L 162 118 L 173 116" />
              </>
            ) : (
              <>
                <Limb d="M 98 98 L 116 122 L 122 142" width={12} color={C.legFront} />
                <Shoe x={124} y={142} active />
                <CurvedArrow d="M 136 86 A 14 14 0 1 1 136 112" head="M 142 106 L 136 114 L 130 106" />
              </>
            )}
          </g>
        )
      };

    // 14. Sentadilla a silla
    case 'chair-squat':
      return {
        callout: 'Cadera atrás · Roza la silla sin desplomarte',
        svg: (
          <g>
            <FloorMat />
            <path d="M 74 66 L 74 112 L 118 112 M 80 112 L 80 148 M 114 112 L 114 148" stroke={C.wood} strokeWidth="6" strokeLinecap="round" fill="none" />
            <Head cx={154} cy={40} look="right" />
            <Limb d="M 150 54 L 130 94" width={18} color={C.shirt} />
            <Limb d="M 126 92 L 144 98" width={18} color={C.shortsActive} />
            <Limb d="M 148 64 L 194 74" width={9} color={C.skinMuted} />
            <MuscleFocus cx={148} cy={104} rx={15} ry={8} />
            <Limb d="M 134 96 L 166 106 L 162 142" width={12} color={C.legFront} />
            <Shoe x={164} y={142} active />
            <CurvedArrow d="M 118 76 Q 108 92 112 106" head="M 106 99 L 112 108 L 118 98" />
          </g>
        )
      };

    // 15. Escalón / Libro grueso (Step-up, Step-down, Abducción sobre libro)
    case 'step-up':
      return {
        callout: 'Sobre escalón o libro firme · Pelvis horizontal y rodilla recta',
        svg: (
          <g>
            <FloorMat />
            {/* Escalón / libro grueso */}
            <rect x="106" y="122" width="66" height="26" rx="5" fill={C.wood} opacity="0.8" stroke="#D6D3D1" strokeWidth="1.5" />
            <Head cx={140} cy={28} look="right" />
            <Limb d="M 140 42 L 142 82" width={18} color={C.shirt} />
            <Limb d="M 132 80 L 152 84" width={18} color={C.shortsActive} />
            <Limb d="M 140 52 L 116 74" width={8} color={C.skinMuted} />
            {/* Pierna de apoyo sobre escalón */}
            <MuscleFocus cx={136} cy={92} rx={11} ry={12} />
            <Limb d="M 136 84 L 132 102 L 136 120" width={12} color={C.legFront} />
            <Shoe x={138} y={118} active />
            {/* Pierna libre descendiendo */}
            <Limb d="M 150 84 L 176 112 L 184 140" width={11} color={C.legBack} />
            <Shoe x={186} y={140} active={false} />
            <CurvedArrow d="M 206 98 L 206 134" head="M 200 125 L 206 136 L 212 125" />
          </g>
        )
      };

    // 16. Bisagra de cadera (Hip Hinge) con pica
    case 'hip-hinge':
      return {
        callout: 'Pica en nuca, dorsal y sacro · Empuja caderas atrás',
        svg: (
          <g>
            <FloorMat />
            {/* Pica de madera alineada */}
            <line x1="86" y1="54" x2="176" y2="82" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
            <Head cx={94} cy={68} look="down" />
            <Limb d="M 106 72 L 160 88" width={18} color={C.shirt} />
            <Limb d="M 150 86 L 170 92" width={18} color={C.shortsActive} />
            <MuscleFocus cx={158} cy={104} rx={10} ry={16} rotate={18} />
            <Limb d="M 162 92 L 146 118 L 148 142" width={12} color={C.legFront} />
            <Shoe x={144} y={142} angle={180} active />
            <CurvedArrow d="M 168 62 L 198 68" head="M 190 61 L 200 68 L 188 73" />
          </g>
        )
      };

    // 17. Estiramiento de Psoas (caballero con almohada)
    case 'half-kneeling-psoas':
      return {
        callout: 'Almohada bajo rodilla · Aprieta glúteo y avanza 4 cm',
        svg: (
          <g>
            <FloorMat />
            <rect x="92" y="136" width="34" height="11" rx="5" fill={C.cushion} opacity="0.75" />
            <Head cx={126} cy={38} look="right" />
            <Limb d="M 126 52 L 128 94" width={18} color={C.shirt} />
            <Limb d="M 120 92 L 140 96" width={18} color={C.shortsActive} />
            <MuscleFocus cx={122} cy={108} rx={9} ry={13} rotate={15} />
            {/* Pierna trasera apoyada en almohada */}
            <Limb d="M 124 96 L 108 136 L 74 140" width={12} color={C.legFront} />
            {/* Pierna delantera 90° */}
            <Limb d="M 134 96 L 176 98 L 176 142" width={11} color={C.legBack} />
            <Shoe x={178} y={142} active={false} />
            <CurvedArrow d="M 146 72 L 178 72" head="M 169 66 L 180 72 L 169 78" />
          </g>
        )
      };

    // 18. El Avión (estabilidad unipodal)
    case 'single-leg-airplane':
      return {
        callout: 'Equilibrio sobre 1 pierna · Pelvis cerrada y tronco largo',
        svg: (
          <g>
            <FloorMat />
            <Head cx={88} cy={62} look="down" />
            <Limb d="M 102 68 L 154 78" width={18} color={C.shirt} />
            <Limb d="M 146 76 L 164 80" width={18} color={C.shortsActive} />
            {/* Brazos abiertos en cruz */}
            <Limb d="M 124 72 L 116 42" width={8} color={C.skinMuted} />
            <Limb d="M 124 72 L 134 102" width={8} color={C.skinMuted} />
            {/* Pierna trasera volando */}
            <Limb d="M 160 80 L 228 84" width={11} color={C.legBack} />
            <Shoe x={232} y={84} angle={75} active={false} />
            {/* Pierna apoyo */}
            <MuscleFocus cx={154} cy={92} rx={11} ry={13} />
            <Limb d="M 154 80 L 152 114 L 150 142" width={12} color={C.legFront} />
            <Shoe x={146} y={142} angle={180} active />
            <CurvedArrow d="M 190 64 Q 212 62 228 70" head="M 220 63 L 230 70 L 218 74" />
          </g>
        )
      };

    // 19. Monster walk, Marcha talón-punta, Talones, Puntillas, Palo cruzado, Apoyo unipodal, De pie general
    case 'monster-walk':
    case 'gait-walk':
    case 'gait-heel-toe':
    case 'gait-heel-walk':
    case 'gait-cross-stick':
    case 'weight-shift':
    case 'single-leg-balance':
    case 'calf-raise':
    case 'standing-hip-ext':
    case 'standing-hip-abduction':
    case 'standing-tke':
    case 'standing-quad-stretch':
    case 'standing-tfl-stretch':
    case 'hip-cars':
    case 'pallof-press':
    case 'incline-plank':
    default:
      return {
        callout:
          poseKey === 'monster-walk'
            ? 'Miniband tensa · Pasos cortos sin juntar rodillas'
            : poseKey === 'gait-heel-walk'
              ? 'Puntas bien arriba · Activa tibial anterior'
              : poseKey === 'calf-raise'
                ? 'Sube talones simétricos · Baja en 3 s'
                : poseKey === 'gait-cross-stick'
                  ? 'Bastón y rodilla opuesta · Eje de cabeza alto'
                  : poseKey === 'hip-cars'
                    ? 'Círculo articular lento 360° sin mover pelvis'
                    : poseKey === 'standing-hip-ext'
                      ? 'Extiende pierna atrás 20° apretando glúteo'
                      : 'Tronco erguido · Mirada al horizonte y pelvis nivelada',
        svg: (
          <g>
            <FloorMat />
            {/* Palo / pica para patrón cruzado */}
            {poseKey === 'gait-cross-stick' && (
              <line x1="176" y1="62" x2="188" y2="146" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
            )}
            {/* Línea de eje vertical de cabeza */}
            {(poseKey === 'gait-walk' || poseKey === 'gait-heel-toe' || poseKey === 'gait-cross-stick') && (
              <line x1="142" y1="14" x2="142" y2="146" stroke={C.muscleGlow} strokeWidth="1.5" strokeDasharray="4 4" opacity="0.6" />
            )}
            <Head cx={142} cy={32} look="right" />
            <Limb d="M 142 46 L 142 86" width={19} color={C.shirt} />
            <Limb d="M 134 84 L 152 90" width={19} color={C.shortsActive} />
            {/* Brazos naturales */}
            <Limb d="M 142 56 L 122 76 L 114 92" width={8} color={C.skinMuted} />
            <Limb d="M 142 56 L 166 72 L 178 82" width={8} color={C.skin} />
            {/* Pierna apoyo */}
            <Limb d="M 138 90 L 128 118 L 126 142" width={11} color={C.legBack} />
            <Shoe x={128} y={142} angle={poseKey === 'calf-raise' ? 24 : 0} active={false} />

            {/* Pierna activa según variante */}
            {poseKey === 'single-leg-balance' || poseKey === 'hip-cars' || poseKey === 'gait-cross-stick' ? (
              <>
                <MuscleFocus cx={144} cy={92} rx={12} ry={9} />
                <Limb d="M 146 90 L 176 92 L 174 124" width={12} color={C.legFront} />
                <Shoe x={176} y={124} angle={-10} active />
                <CurvedArrow
                  d={poseKey === 'hip-cars' ? 'M 176 74 A 18 16 0 1 1 196 106' : 'M 194 114 L 194 82'}
                  head={poseKey === 'hip-cars' ? 'M 190 100 L 197 108 L 201 97' : 'M 188 90 L 194 80 L 200 90'}
                />
              </>
            ) : poseKey === 'standing-hip-ext' ? (
              <>
                <MuscleFocus cx={136} cy={92} rx={12} ry={9} />
                <Limb d="M 140 90 L 104 116 L 86 130" width={12} color={C.legFront} />
                <Shoe x={84} y={132} angle={25} active />
                <CurvedArrow d="M 102 136 Q 82 132 74 114" head="M 71 124 L 74 112 L 83 119" />
              </>
            ) : (
              <>
                <MuscleFocus cx={148} cy={poseKey === 'calf-raise' ? 124 : 96} rx={10} ry={12} />
                <Limb d="M 146 90 L 164 114 L 174 142" width={12} color={C.legFront} />
                <Shoe
                  x={176}
                  y={140}
                  angle={poseKey === 'gait-heel-walk' ? -30 : poseKey === 'calf-raise' ? 24 : -10}
                  active
                />
                {hasBand && <line x1="124" y1="118" x2="168" y2="118" stroke={C.band} strokeWidth="4.5" />}
                <CurvedArrow d="M 192 126 L 226 126" head="M 217 120 L 228 126 L 217 132" />
              </>
            )}
          </g>
        )
      };
  }
}

export default function ExerciseDiagramSVG({
  poseKey = 'standing-hip-ext',
  material = '',
  alt = 'Ilustración anatómica explicativa del ejercicio',
  compact = false
}) {
  const { callout, svg } = renderIllustration(poseKey, material);

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-b from-slate-900 via-[#0F172A] to-slate-950 dark:border-slate-700/80 ${
        compact ? 'h-36' : 'h-48 sm:h-52'
      }`}
    >
      <svg
        viewBox="0 0 300 168"
        className="h-full w-full"
        role="img"
        aria-label={`${alt}. ${callout}`}
      >
        <title>{`${alt} — ${callout}`}</title>
        <defs>
          <radialGradient id="studioSpot" cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#1E293B" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#0F172A" stopOpacity="1" />
          </radialGradient>
        </defs>
        <rect width="300" height="168" fill="url(#studioSpot)" />
        {/* Referencias horizontales sutiles de altura */}
        <line x1="16" y1="48" x2="284" y2="48" stroke="#1E293B" strokeWidth="1" />
        <line x1="16" y1="98" x2="284" y2="98" stroke="#1E293B" strokeWidth="1" />
        {svg}
      </svg>

      {/* Pie explicativo claro sobre la ilustración */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-slate-950/95 via-slate-950/80 to-transparent px-3 pb-1.5 pt-4 text-[10.5px]">
        <span className="truncate font-semibold text-emerald-300">{callout}</span>
        <span className="hidden shrink-0 items-center gap-2 text-[9.5px] text-slate-400 sm:inline-flex">
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Músculo
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            Movimiento
          </span>
        </span>
      </div>
    </div>
  );
}
