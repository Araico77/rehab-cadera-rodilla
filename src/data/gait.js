/**
 * Módulo clínico de Reeducación de la Marcha para Rubén Araico.
 * Incluye pilares biomecánicos, fases del ciclo de marcha (para diagramas SVG)
 * y mini-rutinas reproducibles directamente en el Entrenador en Vivo.
 */

import { EXERCISES } from './exercises.js';

function findBySlug(slugPrefix) {
  const found = EXERCISES.find((e) => e.slug.startsWith(slugPrefix));
  return found ? found.id : EXERCISES[0].id;
}

export const GAIT_PILLARS = [
  {
    id: 'eje-cabeza',
    titulo: 'Eje de cabeza y mirada al horizonte',
    subtitulo: 'Postura vertical y descompresión lumbar-cadera',
    resumen:
      'Mirar al suelo adelanta el centro de gravedad, bloquea la extensión de cadera y obliga a la rodilla derecha a absorber más impacto.',
    claves: [
      'Imagina un hilo suave tirando desde tu coronilla hacia el cielo.',
      'Mantén la mirada 5–6 metros por delante, nunca fija en las punteras.',
      'Hombros relajados lejos de las orejas con braceo natural simétrico.'
    ],
    senalAlerta: 'Si notas tensión en el cuello o rigidez en los brazos, suelta aire y sacude suavemente las manos.',
    svgPhase: 'axis'
  },
  {
    id: 'pasos-cortos',
    titulo: 'Pasos cortos controlados (cadencia óptima)',
    subtitulo: 'Menos impacto articular en cadera y rodilla derecha',
    resumen:
      'Acortar la zancada un 8–10% evitando aterrizar con el talón demasiado adelantado reduce drásticamente las fuerzas de frenado sobre la rótula y la cadera.',
    claves: [
      'Aterriza con el pie cerca de la vertical de tu cadera, nunca con la rodilla bloqueada al frente.',
      'Escucha tus pasos: busca pisadas igual de silenciosas en izquierda y derecha.',
      'Iguala el tiempo de apoyo en ambas piernas ("un-dos-un-dos") para eliminar la cojera protectora.'
    ],
    senalAlerta: 'Si el pie derecho suena más fuerte o pasa más rápido que el izquierdo, baja el ritmo y acorta el paso.',
    svgPhase: 'short-step'
  },
  {
    id: 'talon-punta',
    titulo: 'Transición fluida talón → planta → dedo gordo',
    subtitulo: 'Rocker de tobillo y amortiguación natural',
    resumen:
      'Un apoyo progresivo permite que el tobillo y el arco plantar absorban la energía inicial en lugar de enviarla bruscamente a la rodilla derecha.',
    claves: [
      'Contacto inicial suave con el borde postero-externo del talón.',
      'Rodamiento fluido por toda la planta manteniendo la rodilla alineada con el segundo dedo.',
      'Despegue activo empujando con la base del dedo gordo mientras la cadera se extiende atrás.'
    ],
    senalAlerta: 'Evita golpear plano con toda la planta ("pie caído") o girar la puntera derecha hacia fuera.',
    svgPhase: 'heel-toe'
  },
  {
    id: 'tibial-gemelos',
    titulo: 'Motor distal: Tibial anterior y gemelos/sóleo',
    subtitulo: 'Frenado delantero y propulsión trasera',
    resumen:
      'Un tibial anterior fuerte frena suavemente la caída del pie tras el contacto de talón; gemelos y sóleo fuertes impulsan el paso sin sobrecargar el psoas.',
    claves: [
      'Entrena elevaciones de punteras en pared 3 veces por semana para amortiguar cada contacto.',
      'Combina elevaciones de talones con rodilla estirada (gemelo) y semiflexionada (sóleo).',
      'Despega activamente los dedos en la fase de oscilación para no tropezar ni arrastrar el pie.'
    ],
    senalAlerta: 'No trabajes con dolor agudo en tendón de Aquiles; reduce amplitud o hazlo sentado si está cargado.',
    svgPhase: 'ankle-motor'
  },
  {
    id: 'estabilidad-pelvica',
    titulo: 'Nivel pélvico en apoyo medio (anti-Trendelenburg)',
    subtitulo: 'Glúteo medio activo en cada paso',
    resumen:
      'Cuando apoyas el pie derecho, el glúteo medio derecho debe sostener la cadera izquierda nivelada para evitar la inclinación del tronco y el valgo de rodilla.',
    claves: [
      'Imagina llevar dos faros en las caderas apuntando rectos y horizontales al frente.',
      'Antes de caminar, realiza 1 serie breve de concha o pasos laterales con miniband para "encender" el glúteo.',
      'Siente firme el trípode del pie derecho (talón, base 1.er dedo, base 5.º dedo).'
    ],
    senalAlerta: 'Si notas que tu cadera "cae" al cansarte, acorta el paseo antes de reforzar un patrón con cojera.',
    svgPhase: 'pelvic-level'
  }
];

export const GAIT_CYCLE_PHASES = [
  {
    id: 'contacto-inicial',
    paso: 1,
    nombre: 'Contacto inicial',
    porcentaje: '0–10%',
    foco: 'Talón suave + tibial anterior activo + rodilla desbloqueada (5°).',
    key: 'heel-strike'
  },
  {
    id: 'apoyo-medio',
    paso: 2,
    nombre: 'Apoyo medio',
    porcentaje: '10–35%',
    foco: 'Glúteo medio sostiene pelvis horizontal + peso centrado en el pie.',
    key: 'mid-stance'
  },
  {
    id: 'despegue',
    paso: 3,
    nombre: 'Propulsión / Despegue',
    porcentaje: '35–60%',
    foco: 'Extensión limpia de cadera atrás + empuje de gemelos y dedo gordo.',
    key: 'toe-off'
  },
  {
    id: 'oscilacion',
    paso: 4,
    nombre: 'Oscilación libre',
    porcentaje: '60–100%',
    foco: 'Flexión fluida sin pinzamiento + punta del pie elevada + braceo opuesto.',
    key: 'swing'
  }
];

export const GAIT_MINI_ROUTINES = [
  {
    id: 'gait-routine-despertar',
    titulo: 'Mini-rutina 1 · Despertar Talón-Punta (6 min)',
    nivel: 'Fase 1 · Todos los días',
    objetivo: 'Preparar tobillos, tibiales y eje de cabeza antes de salir a caminar.',
    duracionMin: 6,
    ejerciciosIds: [
      findBySlug('conciencia-talon-punta-lento-pared'),
      findBySlug('elevacion-punteras-tibial-bilateral-pared'),
      findBySlug('elevacion-talones-gemelos-bilateral-pared'),
      findBySlug('marcha-paso-corto-cadencia-lento-pared')
    ]
  },
  {
    id: 'gait-routine-pelvis',
    titulo: 'Mini-rutina 2 · Pelvis Estable y Sin Cojera (8 min)',
    nivel: 'Fase 1–2 · Control de apoyo derecho',
    objetivo: 'Activar glúteo medio y confianza de carga sobre la pierna derecha.',
    duracionMin: 8,
    ejerciciosIds: [
      findBySlug('concha-clamshell-basico'),
      findBySlug('fintas-transferencia-peso-con-silla'),
      findBySlug('apoyo-unipodal-asistido-con-silla'),
      findBySlug('marcha-en-linea-tandem-lento-pared')
    ]
  },
  {
    id: 'gait-routine-miniband',
    titulo: 'Mini-rutina 3 · Activación Dinámica con Miniband (9 min)',
    nivel: 'Fase 2 · Pre-caminata vigorosa',
    objetivo: 'Encender estabilizadores laterales y automatizar cadencia de paso corto.',
    duracionMin: 9,
    ejerciciosIds: [
      findBySlug('marcha-lateral-miniband-banda-media'),
      findBySlug('monster-walk-miniband-banda-media'),
      findBySlug('elevacion-pelvica-escalon-con-pica'),
      findBySlug('marcha-paso-corto-cadencia-cadencia-constante')
    ]
  },
  {
    id: 'gait-routine-eficiente',
    titulo: 'Mini-rutina 4 · Marcha Eficiente y Giros Seguros (10 min)',
    nivel: 'Fase 3 · Funcional avanzada',
    objetivo: 'Dominar cambios de dirección en zigzag, obstáculos y propulsión en escalón.',
    duracionMin: 10,
    ejerciciosIds: [
      findBySlug('paso-obstaculo-controlado-cadencia-constante'),
      findBySlug('marcha-zigzag-controlada-ritmo-vivo'),
      findBySlug('elevacion-talones-gemelos-en-borde-escalon'),
      findBySlug('marcha-paso-corto-cadencia-con-carga-maletin')
    ]
  }
];
