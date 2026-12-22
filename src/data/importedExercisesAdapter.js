/**
 * Normalizador e integrador de los 783 ejercicios importados del pack personalizado de Rubén Araico
 * (`src/data/importedExercisesRaw.js`) al esquema clínico completo de RehabPro 180.
 */

import { EXERCISES as RAW_IMPORTED, CATEGORIES as IMPORTED_CATEGORIES } from './importedExercisesRaw.js';

export { IMPORTED_CATEGORIES };

function parsePhase(faseStr = '') {
  if (faseStr.includes('Fase 3')) return 3;
  if (faseStr.includes('Fase 2')) return 2;
  return 1;
}

function mapZone(zonaStr = '', catId = '') {
  const z = zonaStr.toLowerCase();
  if (z.includes('rodilla')) return 'rodilla';
  if (z.includes('marcha')) return 'marcha';
  if (catId === 'marcha_equilibrio') return 'marcha';
  if (z.includes('core')) return 'core';
  return 'cadera';
}

function mapType(catId = '') {
  switch (catId) {
    case 'movilidad':
      return 'movilidad';
    case 'estiramientos':
    case 'liberacion':
      return 'estiramiento';
    case 'marcha_equilibrio':
      return 'equilibrio';
    default:
      return 'fuerza';
  }
}

function mapMaterialCategory(matStr = '', catId = '') {
  const m = matStr.toLowerCase();
  if (catId === 'liberacion' || m.includes('pelota de tenis') || m.includes('cacahuete') || m.includes('gomaespuma')) {
    return 'Pelota miofascial';
  }
  if (m.includes('trx')) return 'TRX / Suspensión';
  if (m.includes('lastre')) return 'Lastres ligeros';
  if (m.includes('banda') || m.includes('cincha') || m.includes('miniband')) return 'Gomas / Miniband';
  if (m.includes('toalla') || m.includes('palo') || m.includes('escalón') || m.includes('libro')) {
    return 'Toalla / Pica / Escalón';
  }
  if (m.includes('cojín') || m.includes('balón')) return 'Cojín / Pelota espuma';
  if (m.includes('silla') || m.includes('pared')) return 'Silla / Pared';
  return 'Peso corporal';
}

function parsePrescription(presc = '3x10', tempoStr = '') {
  const clean = String(presc).toLowerCase().trim();
  const matchSeries = clean.match(/^(\d+)\s*x\s*(.+)$/);
  const series = matchSeries ? Math.max(1, Number(matchSeries[1])) : 3;
  const rest = matchSeries ? matchSeries[2] : clean;

  const isTimed = rest.includes('s') && !rest.includes('pasos');
  let repeticiones = null;
  let tiempoSegundos = 35;

  if (isTimed) {
    const secNums = rest.match(/\d+/g);
    tiempoSegundos = secNums ? Number(secNums[secNums.length - 1]) : 30;
  } else {
    const repNums = rest.match(/\d+/g);
    repeticiones = repNums ? Number(repNums[repNums.length - 1]) : 10;
    const isSlow = tempoStr.toLowerCase().includes('4s') || tempoStr.toLowerCase().includes('lento');
    tiempoSegundos = Math.max(25, Math.min(55, repeticiones * (isSlow ? 5 : 4)));
  }

  let tempo = { subir: 2, mantener: 1, bajar: 2, etiqueta: tempoStr || 'Dinámico controlado (2-1-2)' };
  const t = tempoStr.toLowerCase();
  if (t.includes('isométrico') || t.includes('mantenido')) {
    tempo = { subir: 2, mantener: 6, bajar: 2, etiqueta: tempoStr };
  } else if (t.includes('excéntrico') || t.includes('4s')) {
    tempo = { subir: 2, mantener: 1, bajar: 4, etiqueta: tempoStr };
  } else if (t.includes('respir') || t.includes('lento')) {
    tempo = { subir: 3, mantener: 4, bajar: 4, etiqueta: tempoStr };
  }

  return {
    series,
    repeticiones,
    tiempoSegundos,
    modoTiempo: isTimed,
    descansoSegundos: isTimed ? 25 : 35,
    tempo
  };
}

/**
 * Mapea con precisión cada uno de los 67 arquetipos importados a una postura anatómica ilustrada
 * específica en ExerciseDiagramSVG.
 */
function inferPoseKey(nombre = '', desc = '', catId = '') {
  const text = `${nombre} ${desc}`.toLowerCase();

  // Liberación miofascial
  if (catId === 'liberacion') {
    if (text.includes('sacro') || text.includes('doble pelota')) return 'ball-release-sacrum';
    if (text.includes('paravertebral') || text.includes('lumbar')) return 'ball-release-sacrum';
    if (text.includes('psoas') || text.includes('origen del tfl')) return 'ball-release-prone';
    if (text.includes('cintilla') || text.includes('vasto externo')) return 'ball-release-itband';
    return 'ball-release-glute';
  }

  // TRX funcional
  if (catId === 'trx_funcional' || text.includes('en trx')) {
    if (text.includes('curl femoral')) return 'trx-hamstring-curl';
    if (text.includes('sentadilla')) return 'trx-squat';
    if (text.includes('zancada')) return 'trx-lunge';
    if (text.includes('bisagra') || text.includes('hinge')) return 'trx-hinge';
    if (text.includes('abducción')) return 'trx-abduction';
    if (text.includes('psoas')) return 'trx-psoas-stretch';
    if (text.includes('lateral')) return 'trx-stretch';
  }

  // Movilidad y suelo / silla
  if (text.includes('cuadrupedia') && (text.includes('rezo') || text.includes('mahometano'))) return 'quadruped-rockback';
  if (text.includes('patada de burro')) return 'quadruped-donkey-kick';
  if (text.includes('círculos con ambas rodillas')) return 'supine-knee-circles';
  if (text.includes('parabrisas')) return 'supine-windshield';
  if (text.includes('dejar caer rodilla y deslizar')) return 'supine-heel-slide';
  if (text.includes('90/90')) return 'seated-90-90';
  if (text.includes('cars de cadera')) return 'hip-cars';
  if (text.includes('mariposa estática') || (text.includes('mariposa') && text.includes('sentado'))) return 'seated-butterfly';
  if (text.includes('puente mariposa')) return 'glute-bridge-butterfly';
  if (text.includes('talones en sofá')) return 'glute-bridge-elevated';
  if (text.includes('puente de glúteo unipodal')) return 'glute-bridge-single';
  if (text.includes('puente deslizante') || (text.includes('toalla') && text.includes('puente'))) return 'glute-bridge-slide';
  if (text.includes('puente de glúteo')) return 'glute-bridge';
  if (text.includes('aplastamiento de balón')) return 'supine-ball-crush';
  if (text.includes('contracción glútea isométrica')) return 'supine-squeeze';

  // Decúbito lateral
  if (text.includes('la concha') || text.includes('clam')) return 'side-clamshell';
  if (text.includes('plancha lateral')) return 'side-plank';
  if (text.includes('pierna inferior') && text.includes('aductores')) return 'side-adductor-lift';
  if (text.includes('cuádriceps lateral')) return 'side-quad-stretch';
  if (text.includes('tumbado de lado') || text.includes('círculos laterales') || text.includes('apertura lateral de tobillos')) {
    return 'side-leg-raise';
  }

  // Boca abajo
  if (text.includes('boca abajo')) return 'prone-hip-ext';

  // Rodilla / Cuádriceps / Sentado
  if (text.includes('elevación de pierna recta')) return 'supine-slr';
  if (text.includes('toalla bajo rodilla') || text.includes('toalla bajo la corva')) return 'supine-saq';
  if (text.includes('aductores con cojín')) return 'supine-squeeze';
  if (text.includes('glúteo medio con toalla')) return 'seated-hip-abduction';
  if (text.includes('extensión de rodilla sentado')) return 'seated-knee-ext';
  if (text.includes('elevación de talones sentado')) return 'seated-calf-pump';
  if (text.includes('tobillo sobre rodilla') || text.includes('piramidal')) return 'figure-four-stretch';
  if (text.includes('rotación interna') || text.includes('en silla')) return 'seated-hip-abduction';
  if (text.includes('sentadilla isométrica en pared')) return 'wall-sit';
  if (text.includes('sentadilla asistida en silla')) return 'chair-squat';
  if (text.includes('step down') || text.includes('sobre libro')) return 'step-up';

  // Estiramientos específicos
  if (text.includes('psoas')) return 'half-kneeling-psoas';
  if (text.includes('tfl') && text.includes('tumbado')) return 'supine-tfl-stretch';
  if (text.includes('tfl')) return 'standing-tfl-stretch';
  if (text.includes('isquiotibiales')) return 'supine-hamstring-band';

  // Marcha y equilibrio
  if (text.includes('monster walk')) return 'monster-walk';
  if (text.includes('el avión')) return 'single-leg-airplane';
  if (text.includes('patrón cruzado con palo')) return 'gait-cross-stick';
  if (text.includes('caminar sobre talones')) return 'gait-heel-walk';
  if (text.includes('caminar de puntillas')) return 'calf-raise';
  if (text.includes('talón-punta')) return 'gait-heel-toe';
  if (text.includes('funambulista') || text.includes('zigzag')) return 'gait-walk';
  if (text.includes('equilibrio unipodal')) return 'single-leg-balance';
  if (text.includes('deslizamiento con toalla de pie')) return 'standing-hip-ext';

  return 'supine-hip-flex';
}

function inferMuscles(catId, zona) {
  switch (catId) {
    case 'movilidad':
      return ['Cápsula coxofemoral', 'Rotadores profundos', 'Flexores y extensores de cadera'];
    case 'gluteo_medio':
      return ['Glúteo medio', 'Glúteo menor', 'Estabilizadores laterales de pelvis'];
    case 'gluteo_mayor':
      return ['Glúteo mayor', 'Isquiotibiales', 'Cadena posterior'];
    case 'rodilla_cuadriceps':
      return ['Cuádriceps (VMO)', 'Isquiotibiales', 'Aductores y estabilizadores de rodilla'];
    case 'marcha_equilibrio':
      return ['Glúteo medio de apoyo', 'Tibial anterior', 'Gemelos y propiocepción de tobillo'];
    case 'estiramientos':
      return ['Psoas ilíaco / TFL', 'Piramidal', 'Cadena anterior y posterior'];
    case 'liberacion':
      return ['Fascia glútea y lumbar', 'TFL / cintilla iliotibial', 'Psoas y zona sacra'];
    case 'trx_funcional':
      return ['Glúteos', 'Cuádriceps', 'Core estabilizador en suspensión'];
    default:
      return zona === 'rodilla' ? ['Cuádriceps', 'Isquiotibiales'] : ['Glúteos', 'Core'];
  }
}

function inferArrowForStep(poseKey, stepIndex) {
  if (stepIndex === 0) return 'neutral';
  if (stepIndex === 2) return 'down';
  if (poseKey.includes('circle') || poseKey.includes('cars') || poseKey.includes('windshield')) return 'rotate';
  if (poseKey.includes('bridge') || poseKey.includes('raise') || poseKey.includes('clam') || poseKey.includes('slr')) return 'up';
  if (poseKey.includes('gait') || poseKey.includes('walk') || poseKey.includes('psoas')) return 'forward';
  if (poseKey.includes('hinge') || poseKey.includes('rockback') || poseKey.includes('donkey')) return 'back';
  if (poseKey.includes('abduction') || poseKey.includes('tfl')) return 'out';
  if (poseKey.includes('ball-release') || poseKey.includes('wall-sit') || poseKey.includes('plank')) return 'hold';
  return 'up-out';
}

export function normalizeImportedExercises() {
  const seenNames = new Map();

  return RAW_IMPORTED.map((raw, index) => {
    const id = `imp-${String(index + 1).padStart(3, '0')}`;
    const [nombreCortoRaw, varianteRaw] = raw.nombre.split(' — ');
    const nombreCorto = (nombreCortoRaw || raw.nombre).trim();
    const matParenMatch = String(raw.material || '').match(/\(([^)]+)\)/);
    const matContext = matParenMatch ? matParenMatch[1].trim() : '';

    // Si el archivo importado repite el título entre variantes de material distinto (p.ej. ángulo suave vs medio o cama vs suelo/pared),
    // añadimos el matiz real del campo material para que el nombre sea inequívoco y 100% único.
    let nombreFinal = raw.nombre;
    if (seenNames.has(nombreFinal)) {
      const suffix = matContext ? ` · ${matContext}` : ` · Fase ${parsePhase(raw.fase)}`;
      nombreFinal = `${raw.nombre}${suffix}`;
      if (seenNames.has(nombreFinal)) {
        nombreFinal = `${nombreFinal} (${raw.id})`;
      }
    }
    seenNames.set(nombreFinal, true);

    const variante = `${(varianteRaw || raw.tempo || 'Estándar').trim()}${matContext ? ` · ${matContext}` : ''}`;
    const fase = parsePhase(raw.fase);
    const zona = mapZone(raw.zona, raw.categoria_id);
    const tipo = mapType(raw.categoria_id);
    const material = mapMaterialCategory(raw.material, raw.categoria_id);
    const poseBase = inferPoseKey(raw.nombre, raw.descripcion, raw.categoria_id);
    const parsed = parsePrescription(raw.prescripcion, raw.tempo);

    const baseKey = `imp-${nombreCorto
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')}`;

    const pasos = [
      {
        numero: 1,
        titulo: 'Posición inicial segura',
        descripcion: `Prepara tu postura con ${raw.material.toLowerCase()}. Alinea cabeza, pelvis y rodilla derecha sin tensión previa.`,
        poseKey: poseBase,
        flecha: inferArrowForStep(poseBase, 0),
        imagenOpcional: `public/img/ejercicio-${id}-paso-1.webp`,
        alt: `${nombreCorto} — Paso 1: Posición inicial segura`
      },
      {
        numero: 2,
        titulo: 'Ejecución controlada',
        descripcion: `${raw.descripcion} Mantén el rango libre de dolor y evita compensar con la zona lumbar.`,
        poseKey: poseBase,
        flecha: inferArrowForStep(poseBase, 1),
        imagenOpcional: `public/img/ejercicio-${id}-paso-2.webp`,
        alt: `${nombreCorto} — Paso 2: Ejecución controlada`
      },
      {
        numero: 3,
        titulo: 'Retorno y tempo guía',
        descripcion: `Regresa a la posición inicial con control siguiendo el ritmo: ${parsed.tempo.etiqueta} (${raw.prescripcion}).`,
        poseKey: poseBase,
        flecha: inferArrowForStep(poseBase, 2),
        imagenOpcional: `public/img/ejercicio-${id}-paso-3.webp`,
        alt: `${nombreCorto} — Paso 3: Retorno y control`
      }
    ];

    return {
      id,
      importedId: raw.id,
      source: 'ruben-pack',
      categoriaRuben: raw.categoria,
      categoriaRubenId: raw.categoria_id,
      slug: `${baseKey}-${id}`,
      baseKey,
      nombre: nombreFinal,
      nombreCorto,
      variante,
      fase,
      nivel: raw.nivel || (fase === 1 ? 'Básico' : fase === 2 ? 'Intermedio' : 'Avanzado'),
      zona,
      tipo,
      material,
      materialDetalle: raw.material,
      prescripcionTexto: raw.prescripcion,
      musculosDiana: inferMuscles(raw.categoria_id, zona),
      objetivo: `${raw.categoria}: ${raw.descripcion}`,
      posicionInicial: `${raw.descripcion} Material: ${raw.material}.`,
      pasos,
      series: parsed.series,
      repeticiones: parsed.repeticiones,
      tiempoSegundos: parsed.tiempoSegundos,
      modoTiempo: parsed.modoTiempo,
      descansoSegundos: parsed.descansoSegundos,
      tempo: parsed.tempo,
      bilateral: Boolean(raw.bilateral),
      indicacionBilateral: raw.bilateral
        ? 'Trabaja ambos lados para evitar descompensaciones: calibra primero el lado sano (izquierdo) y prioriza el control fino en el lado derecho.'
        : 'Ejercicio simétrico: reparte el peso 50/50 entre ambas piernas evitando descargar inconscientemente la derecha.',
      molestiaPermitida: 'Tensión muscular local o estiramiento suave tolerable (EVA 0–3/10) que cede al finalizar.',
      senalesParada:
        raw.alerta_seguridad ||
        'Dolor agudo, pinzamiento inguinal, bloqueo articular o inflamación posterior.',
      compensacionesYAdaptaciones: [
        raw.alerta_seguridad ||
          'Reduce el rango un 30% o usa almohada/apoyo si aparece molestia en la rodilla derecha.',
        'Mantén tronco erguido y dirige la rodilla ligeramente hacia el exterior del hombro si notas presión inguinal.'
      ],
      erroresComunes: [
        'Usar inercia o velocidad excesiva perdiendo el control del tempo.',
        'Compensar inclinando la pelvis o arqueando la espalda baja.'
      ],
      regresion: 'Reducir el recorrido al 60%, quitar banda/lastre y añadir apoyo en silla o pared.',
      progresion: 'Aumentar resistencia elástica, sostener 3–5 s en el punto de máxima contracción o ralentizar el retorno.',
      poseBase
    };
  });
}
