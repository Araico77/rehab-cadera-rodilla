/**
 * Generador inteligente de sesiones estructuradas de 20 minutos (1.200 s).
 *
 * Estructura fisioterapéutica en 4 bloques calibrados:
 *  1. Calentamiento y Movilidad Articular (~4 min · 2 ejercicios)
 *  2. Activación y Estabilidad Lateral (~5 min · 2 ejercicios)
 *  3. Fuerza Principal y Control Funcional (~8 min · 3 ejercicios)
 *  4. Vuelta a la Calma: Estiramiento y Liberación Miofascial (~3 min · 2 ejercicios)
 *
 * Calcula el tiempo real de cada ejercicio (series × trabajo × bilateral + 5 s transición + descansos)
 * y calibra automáticamente series y tiempos para que la sesión completa sume exactamente ~20 minutos.
 */

import { EXERCISES } from '../data/exercises.js';

export const SESSION_20_GOALS = [
  {
    id: 'equilibrada',
    label: 'Equilibrada (Cadera + Rodilla + Marcha)',
    shortLabel: 'Equilibrada',
    description: 'Sesión integral para el día a día: movilidad limpia, glúteo medio, cuádriceps/marcha y descarga.'
  },
  {
    id: 'alivio',
    label: 'Alivio y Descarga (Días sensibles · EVA 4–5)',
    shortLabel: 'Alivio / Descarga',
    description: 'Sin impacto ni pinzamiento: movilidad suave, isométricos analgésicos, estiramiento y pelota miofascial.'
  },
  {
    id: 'gluteo',
    label: 'Glúteo Medio y Mayor (Estabilidad Pélvica)',
    shortLabel: 'Glúteo y Cadera',
    description: 'Enfocada en corregir la caída pélvica y blindar la cadera derecha con concha, puentes y abducción.'
  },
  {
    id: 'rodilla',
    label: 'Rodilla, Cuádriceps y Control Excéntrico',
    shortLabel: 'Rodilla Segura',
    description: 'Protección rotuliana, activación de vasto interno (VMO), pared/silla, step-down y toalla deslizante.'
  },
  {
    id: 'trx',
    label: 'TRX y Potencia Funcional en Suspensión',
    shortLabel: 'TRX Funcional',
    description: 'Sentadillas, zancadas, bisagras, curl femoral y estiramientos asistidos en TRX.'
  },
  {
    id: 'marcha',
    label: 'Reeducación de la Marcha y Equilibrio',
    shortLabel: 'Marcha y Equilibrio',
    description: 'Talón-punta, tibial anterior, gemelos, apoyo unipodal, funambulista y patrón cruzado.'
  }
];

const BLOCK_BLUEPRINTS = {
  equilibrada: [
    {
      id: 'movilidad',
      titulo: 'Bloque 1 · Movilidad y Lubricación Articular',
      objetivo: 'Preparar cadera y rodilla derechas sin pinzamiento inguinal.',
      targetSec: 230,
      color: 'emerald',
      slots: [
        { tipo: 'movilidad', zona: 'cadera', series: 2, workSec: 28, restSec: 15 },
        { tipo: 'movilidad', zona: 'any', series: 2, workSec: 28, restSec: 15 }
      ]
    },
    {
      id: 'activacion',
      titulo: 'Bloque 2 · Activación de Glúteo Medio y Estabilidad',
      objetivo: 'Encender la estabilidad lateral pélvica antes de la carga principal.',
      targetSec: 290,
      color: 'blue',
      slots: [
        { categoriaRubenId: 'gluteo_medio', zona: 'cadera', tipo: 'fuerza', series: 2, workSec: 32, restSec: 20 },
        { tipo: 'equilibrio', zona: 'marcha', series: 2, workSec: 32, restSec: 20 }
      ]
    },
    {
      id: 'fuerza',
      titulo: 'Bloque 3 · Fuerza Principal Cadera–Rodilla',
      objetivo: 'Construir fuerza funcional controlada respetando el tempo.',
      targetSec: 470,
      color: 'emerald',
      slots: [
        { categoriaRubenId: 'gluteo_mayor', zona: 'cadera', tipo: 'fuerza', series: 2, workSec: 36, restSec: 25 },
        { categoriaRubenId: 'rodilla_cuadriceps', zona: 'rodilla', tipo: 'fuerza', series: 2, workSec: 36, restSec: 25 },
        { tipo: 'fuerza', zona: 'any', series: 2, workSec: 35, restSec: 25 }
      ]
    },
    {
      id: 'calma',
      titulo: 'Bloque 4 · Vuelta a la Calma, Estiramiento y Miofascial',
      objetivo: 'Descargar psoas, TFL, piramidal y fascia glútea para salir ligero.',
      targetSec: 210,
      color: 'amber',
      slots: [
        { categoriaRubenId: 'estiramientos', tipo: 'estiramiento', zona: 'cadera', series: 1, workSec: 38, restSec: 12 },
        { categoriaRubenId: 'liberacion', tipo: 'estiramiento', zona: 'any', series: 1, workSec: 40, restSec: 12 }
      ]
    }
  ],
  alivio: [
    {
      id: 'movilidad',
      titulo: 'Bloque 1 · Movilidad Suave en Descarga',
      objetivo: 'Aliviar rigidez matutina sin compresión articular.',
      targetSec: 270,
      color: 'emerald',
      slots: [
        { tipo: 'movilidad', zona: 'cadera', maxFase: 1, series: 2, workSec: 30, restSec: 15 },
        { tipo: 'movilidad', zona: 'rodilla', maxFase: 1, series: 2, workSec: 30, restSec: 15 }
      ]
    },
    {
      id: 'activacion',
      titulo: 'Bloque 2 · Isométricos Analgésicos',
      objetivo: 'Activar cuádriceps, aductores y glúteo sin impacto articular.',
      targetSec: 300,
      color: 'blue',
      slots: [
        { tipo: 'fuerza', zona: 'rodilla', maxFase: 1, series: 2, workSec: 32, restSec: 20 },
        { tipo: 'fuerza', zona: 'cadera', maxFase: 1, series: 2, workSec: 32, restSec: 20 }
      ]
    },
    {
      id: 'fuerza',
      titulo: 'Bloque 3 · Control Postural y Marcha Suave',
      objetivo: 'Mantener el patrón simétrico sin fatiga.',
      targetSec: 330,
      color: 'emerald',
      slots: [
        { tipo: 'equilibrio', zona: 'core', maxFase: 1, series: 2, workSec: 35, restSec: 20 },
        { tipo: 'movilidad', zona: 'marcha', maxFase: 1, series: 2, workSec: 35, restSec: 20 }
      ]
    },
    {
      id: 'calma',
      titulo: 'Bloque 4 · Liberación Miofascial y Estiramientos Respirados',
      objetivo: 'Relajar glúteo medio, TFL, piramidal y psoas con respiración lenta.',
      targetSec: 300,
      color: 'amber',
      slots: [
        { categoriaRubenId: 'liberacion', tipo: 'estiramiento', zona: 'cadera', maxFase: 1, series: 1, workSec: 45, restSec: 15 },
        { categoriaRubenId: 'estiramientos', tipo: 'estiramiento', zona: 'cadera', maxFase: 1, series: 1, workSec: 45, restSec: 15 },
        { categoriaRubenId: 'estiramientos', tipo: 'estiramiento', zona: 'rodilla', maxFase: 1, series: 1, workSec: 40, restSec: 12 }
      ]
    }
  ],
  gluteo: [
    {
      id: 'movilidad',
      titulo: 'Bloque 1 · Apertura y Rotación de Cadera',
      objetivo: 'Liberar cápsula anterior y rotadores antes de trabajar glúteos.',
      targetSec: 220,
      color: 'emerald',
      slots: [
        { tipo: 'movilidad', zona: 'cadera', series: 2, workSec: 28, restSec: 15 },
        { tipo: 'movilidad', zona: 'cadera', series: 2, workSec: 28, restSec: 15 }
      ]
    },
    {
      id: 'activacion',
      titulo: 'Bloque 2 · Aislamiento de Glúteo Medio',
      objetivo: 'Estabilidad lateral para evitar valgo de rodilla y cojera.',
      targetSec: 320,
      color: 'blue',
      slots: [
        { categoriaRubenId: 'gluteo_medio', zona: 'cadera', tipo: 'fuerza', series: 2, workSec: 35, restSec: 20 },
        { categoriaRubenId: 'gluteo_medio', zona: 'cadera', tipo: 'fuerza', series: 2, workSec: 35, restSec: 20 }
      ]
    },
    {
      id: 'fuerza',
      titulo: 'Bloque 3 · Potencia de Glúteo Mayor y Cadena Posterior',
      objetivo: 'Puentes progresivos, extensión controlada y bisagra de cadera.',
      targetSec: 450,
      color: 'emerald',
      slots: [
        { categoriaRubenId: 'gluteo_mayor', zona: 'cadera', tipo: 'fuerza', series: 2, workSec: 38, restSec: 25 },
        { categoriaRubenId: 'gluteo_mayor', zona: 'cadera', tipo: 'fuerza', series: 2, workSec: 38, restSec: 25 },
        { zona: 'cadera', tipo: 'fuerza', series: 2, workSec: 36, restSec: 25 }
      ]
    },
    {
      id: 'calma',
      titulo: 'Bloque 4 · Descarga de Piramidal, Psoas y TFL',
      objetivo: 'Evitar sobrecarga lateral post-entrenamiento.',
      targetSec: 210,
      color: 'amber',
      slots: [
        { categoriaRubenId: 'estiramientos', tipo: 'estiramiento', zona: 'cadera', series: 1, workSec: 40, restSec: 12 },
        { categoriaRubenId: 'liberacion', tipo: 'estiramiento', zona: 'cadera', series: 1, workSec: 40, restSec: 12 }
      ]
    }
  ],
  rodilla: [
    {
      id: 'movilidad',
      titulo: 'Bloque 1 · Lubricación Femororrotuliana',
      objetivo: 'Flexo-extensión sin carga y bombeo de tobillo.',
      targetSec: 220,
      color: 'emerald',
      slots: [
        { tipo: 'movilidad', zona: 'rodilla', series: 2, workSec: 28, restSec: 15 },
        { tipo: 'movilidad', zona: 'cadera', series: 2, workSec: 28, restSec: 15 }
      ]
    },
    {
      id: 'activacion',
      titulo: 'Bloque 2 · Activación VMO, Aductores y Glúteo',
      objetivo: 'Alinear la rótula derecha protegiendo la cara anterior.',
      targetSec: 300,
      color: 'blue',
      slots: [
        { categoriaRubenId: 'rodilla_cuadriceps', zona: 'rodilla', tipo: 'fuerza', series: 2, workSec: 34, restSec: 20 },
        { categoriaRubenId: 'gluteo_medio', zona: 'cadera', tipo: 'fuerza', series: 2, workSec: 34, restSec: 20 }
      ]
    },
    {
      id: 'fuerza',
      titulo: 'Bloque 3 · Fuerza en Cadena Cerrada y Excéntrico',
      objetivo: 'Sentadilla protegida, pared/silla, step-down e isquiotibiales.',
      targetSec: 470,
      color: 'emerald',
      slots: [
        { categoriaRubenId: 'rodilla_cuadriceps', zona: 'rodilla', tipo: 'fuerza', series: 2, workSec: 38, restSec: 25 },
        { zona: 'rodilla', tipo: 'fuerza', series: 2, workSec: 38, restSec: 25 },
        { zona: 'rodilla', tipo: 'fuerza', series: 2, workSec: 35, restSec: 25 }
      ]
    },
    {
      id: 'calma',
      titulo: 'Bloque 4 · Estiramiento de Cuádriceps, Isquios y Cintilla',
      objetivo: 'Reducir tracción tendinosa sobre la rótula derecha.',
      targetSec: 210,
      color: 'amber',
      slots: [
        { tipo: 'estiramiento', zona: 'rodilla', series: 1, workSec: 40, restSec: 12 },
        { categoriaRubenId: 'estiramientos', tipo: 'estiramiento', zona: 'any', series: 1, workSec: 40, restSec: 12 }
      ]
    }
  ],
  trx: [
    {
      id: 'movilidad',
      titulo: 'Bloque 1 · Movilidad Preparatoria',
      objetivo: 'Abrir caderas y preparar hombros y tronco para suspensión.',
      targetSec: 220,
      color: 'emerald',
      slots: [
        { tipo: 'movilidad', zona: 'cadera', series: 2, workSec: 28, restSec: 15 },
        { materialPreferido: 'TRX / Suspensión', tipo: 'estiramiento', zona: 'cadera', series: 1, workSec: 38, restSec: 15 }
      ]
    },
    {
      id: 'activacion',
      titulo: 'Bloque 2 · Estabilidad Lateral y Core en TRX',
      objetivo: 'Activar glúteo medio y bloque abdominal en suspensión.',
      targetSec: 300,
      color: 'blue',
      slots: [
        { materialPreferido: 'TRX / Suspensión', zona: 'cadera', tipo: 'fuerza', series: 2, workSec: 34, restSec: 20 },
        { materialPreferido: 'TRX / Suspensión', zona: 'core', tipo: 'fuerza', series: 2, workSec: 34, restSec: 20 }
      ]
    },
    {
      id: 'fuerza',
      titulo: 'Bloque 3 · Circuito Funcional en TRX',
      objetivo: 'Sentadilla asistida, zancada controlada, bisagra y curl femoral.',
      targetSec: 470,
      color: 'emerald',
      slots: [
        { materialPreferido: 'TRX / Suspensión', zona: 'rodilla', tipo: 'fuerza', series: 2, workSec: 38, restSec: 25 },
        { materialPreferido: 'TRX / Suspensión', zona: 'cadera', tipo: 'fuerza', series: 2, workSec: 38, restSec: 25 },
        { materialPreferido: 'TRX / Suspensión', zona: 'any', tipo: 'fuerza', series: 2, workSec: 36, restSec: 25 }
      ]
    },
    {
      id: 'calma',
      titulo: 'Bloque 4 · Descompresión y Estiramiento en TRX',
      objetivo: 'Alargar psoas, cadena lateral y espalda tras la sesión.',
      targetSec: 210,
      color: 'amber',
      slots: [
        { materialPreferido: 'TRX / Suspensión', tipo: 'estiramiento', zona: 'cadera', series: 1, workSec: 40, restSec: 12 },
        { tipo: 'estiramiento', zona: 'any', series: 1, workSec: 38, restSec: 12 }
      ]
    }
  ],
  marcha: [
    {
      id: 'movilidad',
      titulo: 'Bloque 1 · Tobillo, Talón-Punta y Cadera',
      objetivo: 'Despertar el rocker de tobillo y la extensión limpia de cadera.',
      targetSec: 220,
      color: 'emerald',
      slots: [
        { tipo: 'movilidad', zona: 'marcha', series: 2, workSec: 30, restSec: 15 },
        { tipo: 'movilidad', zona: 'cadera', series: 2, workSec: 28, restSec: 15 }
      ]
    },
    {
      id: 'activacion',
      titulo: 'Bloque 2 · Tibial Anterior, Gemelos y Glúteo Medio',
      objetivo: 'Motor distal + sostén pélvico en apoyo medio.',
      targetSec: 310,
      color: 'blue',
      slots: [
        { zona: 'marcha', tipo: 'fuerza', series: 2, workSec: 35, restSec: 20 },
        { categoriaRubenId: 'gluteo_medio', zona: 'cadera', tipo: 'fuerza', series: 2, workSec: 35, restSec: 20 }
      ]
    },
    {
      id: 'fuerza',
      titulo: 'Bloque 3 · Patrón de Marcha, Línea y Equilibrio Unipodal',
      objetivo: 'Eje de cabeza, pasos cortos, funambulista, palo cruzado y avión.',
      targetSec: 460,
      color: 'emerald',
      slots: [
        { categoriaRubenId: 'marcha_equilibrio', zona: 'marcha', tipo: 'equilibrio', series: 2, workSec: 38, restSec: 20 },
        { zona: 'marcha', tipo: 'equilibrio', series: 2, workSec: 38, restSec: 20 },
        { zona: 'marcha', tipo: 'fuerza', series: 2, workSec: 36, restSec: 20 }
      ]
    },
    {
      id: 'calma',
      titulo: 'Bloque 4 · Descarga de Cadena Posterior y Psoas',
      objetivo: 'Cerrar con soltura y ligereza al caminar.',
      targetSec: 210,
      color: 'amber',
      slots: [
        { tipo: 'estiramiento', zona: 'cadera', series: 1, workSec: 40, restSec: 12 },
        { tipo: 'estiramiento', zona: 'rodilla', series: 1, workSec: 38, restSec: 12 }
      ]
    }
  ]
};

/**
 * Calcula los segundos reales que ocupa un ejercicio dentro del reproductor.
 */
export function estimateExerciseSeconds(ex) {
  const sets = Math.max(1, Number(ex.series) || 2);
  const work = Math.max(15, Number(ex.tiempoSegundos) || 35);
  const rest = Math.max(10, Number(ex.descansoSegundos) || 20);
  const perSetWork = ex.bilateral ? work * 2 + 5 : work;
  return sets * perSetWork + (sets - 1) * rest + 15; // +15 s de transición al siguiente ejercicio
}

/**
 * Ajusta el ejercicio elegido para encajar exactamente en el presupuesto de tiempo de su bloque.
 */
function adaptExerciseForSlot(baseEx, slot, blockId, blockTitle) {
  // Si es bilateral, ajustamos ligeramente el tiempo por lado para que el bloque cuadre a 20 min exactos
  const adjustedWork = baseEx.bilateral
    ? Math.max(20, Math.round(slot.workSec * 0.78))
    : Math.max(25, Math.round(slot.workSec * 1.15));

  return {
    ...baseEx,
    series: slot.series,
    tiempoSegundos: adjustedWork,
    descansoSegundos: slot.restSec,
    bloqueId: blockId,
    bloqueTitulo: blockTitle
  };
}

function scoreAndPick({ pool, slot, phaseLimit, selectedMaterials, usedIds, usedBases, seed }) {
  const matFilter = (ex) =>
    !selectedMaterials || selectedMaterials.length === 0 || selectedMaterials.includes(ex.material);

  const notUsed = (ex) => !usedIds.has(ex.id) && !usedBases.has(ex.baseKey);

  const maxFase = slot.maxFase || phaseLimit;

  // Niveles de prioridad descendente para garantizar siempre resultados excelentes
  const tiers = [
    (ex) =>
      notUsed(ex) &&
      matFilter(ex) &&
      ex.fase <= maxFase &&
      (!slot.materialPreferido || ex.material === slot.materialPreferido) &&
      (!slot.categoriaRubenId || ex.categoriaRubenId === slot.categoriaRubenId) &&
      (slot.zona === 'any' || !slot.zona || ex.zona === slot.zona) &&
      (!slot.tipo || ex.tipo === slot.tipo),

    (ex) =>
      notUsed(ex) &&
      matFilter(ex) &&
      ex.fase <= maxFase &&
      (!slot.materialPreferido || ex.material === slot.materialPreferido) &&
      (slot.zona === 'any' || !slot.zona || ex.zona === slot.zona) &&
      (!slot.tipo || ex.tipo === slot.tipo),

    (ex) =>
      notUsed(ex) &&
      matFilter(ex) &&
      ex.fase <= maxFase &&
      (!slot.tipo || ex.tipo === slot.tipo),

    (ex) => notUsed(ex) && ex.fase <= maxFase && (!slot.tipo || ex.tipo === slot.tipo),
    (ex) => !usedIds.has(ex.id) && ex.fase <= maxFase,
    (ex) => !usedIds.has(ex.id)
  ];

  for (const predicate of tiers) {
    const candidates = pool.filter(predicate);
    if (candidates.length > 0) {
      // Barajado determinista con seed para ofrecer variedad real al pulsar "Generar nueva"
      const idx = Math.abs(seed * 2654435761) % candidates.length;
      return candidates[idx];
    }
  }

  return pool[0];
}

/**
 * Genera una sesión estructurada de ~20 minutos (4 bloques clínicos).
 */
export function generateStructured20MinSession({
  goalId = 'equilibrada',
  phase = 1,
  materials = [],
  source = 'all', // 'all' | 'ruben-pack' | 'favorites'
  favorites = [],
  seed = Date.now()
} = {}) {
  const blueprint = BLOCK_BLUEPRINTS[goalId] || BLOCK_BLUEPRINTS.equilibrada;
  const goalMeta = SESSION_20_GOALS.find((g) => g.id === goalId) || SESSION_20_GOALS[0];

  let pool = EXERCISES;
  if (source === 'ruben-pack') {
    pool = EXERCISES.filter((e) => e.source === 'ruben-pack');
  } else if (source === 'favorites' && favorites.length >= 4) {
    pool = EXERCISES.filter((e) => favorites.includes(e.id));
  }

  const usedIds = new Set();
  const usedBases = new Set();
  const blocks = [];

  blueprint.forEach((blockDef, bIdx) => {
    const blockExercises = [];
    blockDef.slots.forEach((slot, sIdx) => {
      const picked = scoreAndPick({
        pool,
        slot,
        phaseLimit: phase,
        selectedMaterials: materials,
        usedIds,
        usedBases,
        seed: seed + bIdx * 31 + sIdx * 97
      });

      if (picked) {
        usedIds.add(picked.id);
        usedBases.add(picked.baseKey);
        blockExercises.push(adaptExerciseForSlot(picked, slot, blockDef.id, blockDef.titulo));
      }
    });

    const blockSec = blockExercises.reduce((acc, ex) => acc + estimateExerciseSeconds(ex), 0);
    blocks.push({
      id: blockDef.id,
      titulo: blockDef.titulo,
      objetivo: blockDef.objetivo,
      color: blockDef.color,
      durationSec: blockSec,
      durationMin: Math.max(1, Math.round(blockSec / 60)),
      exercises: blockExercises
    });
  });

  // Calibración fina para aproximar el total lo máximo posible a 1200 s (20:00 min)
  let allExercises = blocks.flatMap((b) => b.exercises);
  let totalSec = allExercises.reduce((acc, ex) => acc + estimateExerciseSeconds(ex), 0);

  if (totalSec < 1110 || totalSec > 1290) {
    const ratio = 1200 / Math.max(300, totalSec);
    blocks.forEach((block) => {
      block.exercises = block.exercises.map((ex) => ({
        ...ex,
        tiempoSegundos: Math.max(20, Math.min(55, Math.round(ex.tiempoSegundos * ratio)))
      }));
      block.durationSec = block.exercises.reduce((acc, ex) => acc + estimateExerciseSeconds(ex), 0);
      block.durationMin = Math.max(1, Math.round(block.durationSec / 60));
    });
    allExercises = blocks.flatMap((b) => b.exercises);
    totalSec = allExercises.reduce((acc, ex) => acc + estimateExerciseSeconds(ex), 0);
  }

  return {
    id: `s20-${goalId}-${seed}`,
    title: `Sesión 20 min · ${goalMeta.shortLabel}`,
    subtitle: goalMeta.description,
    goalId,
    phase,
    totalSeconds: totalSec,
    totalMinutes: Math.round(totalSec / 60),
    xpReward: 135,
    blocks,
    exercises: allExercises
  };
}

/**
 * Reemplaza un único ejercicio de la sesión por una alternativa clínica distinta del mismo tipo/zona.
 */
export function swapExerciseIn20MinSession(session, targetExerciseId, { materials = [], source = 'all' } = {}) {
  let pool = source === 'ruben-pack' ? EXERCISES.filter((e) => e.source === 'ruben-pack') : EXERCISES;
  const usedIds = new Set(session.exercises.map((e) => e.id));
  const usedBases = new Set(session.exercises.map((e) => e.baseKey));

  const updatedBlocks = session.blocks.map((block) => {
    const nextExercises = block.exercises.map((ex) => {
      if (ex.id !== targetExerciseId) return ex;

      const picked = scoreAndPick({
        pool,
        slot: {
          zona: ex.zona,
          tipo: ex.tipo,
          categoriaRubenId: ex.categoriaRubenId,
          series: ex.series,
          workSec: ex.tiempoSegundos,
          restSec: ex.descansoSegundos
        },
        phaseLimit: session.phase,
        selectedMaterials: materials,
        usedIds,
        usedBases,
        seed: Date.now()
      });

      if (!picked) return ex;
      usedIds.add(picked.id);
      usedBases.add(picked.baseKey);

      return {
        ...picked,
        series: ex.series,
        tiempoSegundos: ex.tiempoSegundos,
        descansoSegundos: ex.descansoSegundos,
        bloqueId: block.id,
        bloqueTitulo: block.titulo
      };
    });

    const blockSec = nextExercises.reduce((acc, e) => acc + estimateExerciseSeconds(e), 0);
    return {
      ...block,
      exercises: nextExercises,
      durationSec: blockSec,
      durationMin: Math.max(1, Math.round(blockSec / 60))
    };
  });

  const allExercises = updatedBlocks.flatMap((b) => b.exercises);
  const totalSec = allExercises.reduce((acc, e) => acc + estimateExerciseSeconds(e), 0);

  return {
    ...session,
    blocks: updatedBlocks,
    exercises: allExercises,
    totalSeconds: totalSec,
    totalMinutes: Math.round(totalSec / 60)
  };
}
