/**
 * Plan estructurado de 6 meses (24 semanas base + bloque de consolidación = 180 días exactos).
 *
 * Distribución por fases:
 * - Fase 1 (Días 1–60 · Meses 1–2): Alivio y activación
 * - Fase 2 (Días 61–120 · Meses 3–4): Estabilidad y fuerza base
 * - Fase 3 (Días 121–180 · Meses 5–6): Potencia funcional y marcha eficiente
 *
 * Incluye variación determinista semanal para evitar monotonía, descansos activos,
 * evaluaciones mensuales (días 30, 60, 90, 120, 150, 180) y reglas de progresión basadas en EVA.
 */

import { EXERCISES, FASES_INFO } from './exercises.js';

export const TOTAL_DAYS = 180;

export const EVALUATION_DAYS = [30, 60, 90, 120, 150, 180];

export const WEEKLY_TEMPLATES = [
  {
    diaSemana: 1,
    tipoDia: 'entrenamiento',
    etiqueta: 'Movilidad + Activación Cadera y Rodilla',
    enfoque: 'Lubricación articular sin pinzamiento y activación neuromuscular limpia.',
    duracionMin: 24,
    slots: [
      { zona: 'core', tipo: 'equilibrio' },
      { zona: 'cadera', tipo: 'movilidad' },
      { zona: 'rodilla', tipo: 'movilidad' },
      { zona: 'cadera', tipo: 'fuerza' },
      { zona: 'rodilla', tipo: 'fuerza' },
      { zona: 'cadera', tipo: 'estiramiento' }
    ]
  },
  {
    diaSemana: 2,
    tipoDia: 'entrenamiento',
    etiqueta: 'Fuerza Controlada + Core Estabilizador',
    enfoque: 'Glúteo medio, cuádriceps en rango protegido y faja lumbopélvica.',
    duracionMin: 28,
    slots: [
      { zona: 'cadera', tipo: 'movilidad' },
      { zona: 'cadera', tipo: 'fuerza' },
      { zona: 'rodilla', tipo: 'fuerza' },
      { zona: 'core', tipo: 'fuerza' },
      { zona: 'cadera', tipo: 'fuerza' },
      { zona: 'rodilla', tipo: 'estiramiento' }
    ]
  },
  {
    diaSemana: 3,
    tipoDia: 'entrenamiento',
    etiqueta: 'Reeducación de la Marcha y Equilibrio',
    enfoque: 'Eje de cabeza, transición talón-punta, tibial anterior, gemelos y apoyo unipodal.',
    duracionMin: 25,
    slots: [
      { zona: 'marcha', tipo: 'movilidad' },
      { zona: 'marcha', tipo: 'equilibrio' },
      { zona: 'marcha', tipo: 'fuerza' },
      { zona: 'marcha', tipo: 'fuerza' },
      { zona: 'cadera', tipo: 'fuerza' },
      { zona: 'cadera', tipo: 'estiramiento' }
    ]
  },
  {
    diaSemana: 4,
    tipoDia: 'descanso-activo',
    etiqueta: 'Descanso Activo · Miofascial y Descarga',
    enfoque: 'Liberación suave con pelota en glúteo medio/TFL/psoas y estiramientos respirados.',
    duracionMin: 18,
    slots: [
      { zona: 'core', tipo: 'equilibrio' },
      { zona: 'cadera', tipo: 'estiramiento' },
      { zona: 'cadera', tipo: 'estiramiento' },
      { zona: 'rodilla', tipo: 'estiramiento' },
      { zona: 'cadera', tipo: 'movilidad' }
    ]
  },
  {
    diaSemana: 5,
    tipoDia: 'entrenamiento',
    etiqueta: 'Circuito Integral Cadera–Rodilla (Gomas / TRX / Casa)',
    enfoque: 'Integración de fuerza funcional bilateral priorizando el control del lado derecho.',
    duracionMin: 30,
    slots: [
      { zona: 'cadera', tipo: 'movilidad' },
      { zona: 'cadera', tipo: 'fuerza' },
      { zona: 'rodilla', tipo: 'fuerza' },
      { zona: 'marcha', tipo: 'fuerza' },
      { zona: 'core', tipo: 'fuerza' },
      { zona: 'rodilla', tipo: 'fuerza' },
      { zona: 'cadera', tipo: 'estiramiento' }
    ]
  },
  {
    diaSemana: 6,
    tipoDia: 'entrenamiento',
    etiqueta: 'Control Excéntrico + Marcha Eficiente',
    enfoque: 'Frenado lento en escalón/sentadilla, transferencia de peso y zancada segura.',
    duracionMin: 26,
    slots: [
      { zona: 'rodilla', tipo: 'movilidad' },
      { zona: 'rodilla', tipo: 'fuerza' },
      { zona: 'marcha', tipo: 'equilibrio' },
      { zona: 'cadera', tipo: 'fuerza' },
      { zona: 'marcha', tipo: 'fuerza' },
      { zona: 'rodilla', tipo: 'estiramiento' }
    ]
  },
  {
    diaSemana: 7,
    tipoDia: 'descanso-activo',
    etiqueta: 'Paseo Consciente + Movilidad Suave',
    enfoque: 'Caminata suave de 15–25 min con pasos cortos talón-punta y descarga articular.',
    duracionMin: 16,
    slots: [
      { zona: 'marcha', tipo: 'movilidad' },
      { zona: 'cadera', tipo: 'movilidad' },
      { zona: 'cadera', tipo: 'estiramiento' },
      { zona: 'rodilla', tipo: 'estiramiento' }
    ]
  }
];

/**
 * Selecciona un ejercicio determinista del catálogo de 450 ejercicios según fase, zona, tipo y semilla del día.
 * Evita repeticiones dentro de la misma sesión y varía las variantes semana a semana.
 */
function pickExercise({ fase, zona, tipo, seed, usedIds, usedBases }) {
  // Primero buscamos coincidencia exacta de fase, zona y tipo
  let pool = EXERCISES.filter((e) => e.fase === fase && e.zona === zona && e.tipo === tipo);

  // Si no hay exacto en esa fase (por ej. core/equilibrio en fase 2), ampliamos a fases <= fase
  if (pool.length === 0) {
    pool = EXERCISES.filter((e) => e.fase <= fase && e.zona === zona && e.tipo === tipo);
  }
  // Respaldo: misma zona y fase
  if (pool.length === 0) {
    pool = EXERCISES.filter((e) => e.fase <= fase && e.zona === zona);
  }

  // Preferir ejercicios con baseKey distinta para que la sesión sea variada
  const freshBasePool = pool.filter((e) => !usedIds.has(e.id) && !usedBases.has(e.baseKey));
  const candidatePool =
    freshBasePool.length > 0 ? freshBasePool : pool.filter((e) => !usedIds.has(e.id));
  const finalPool = candidatePool.length > 0 ? candidatePool : pool;

  const chosen = finalPool[seed % finalPool.length];
  usedIds.add(chosen.id);
  usedBases.add(chosen.baseKey);
  return chosen;
}

export function getPhaseForDay(day) {
  if (day <= 60) return 1;
  if (day <= 120) return 2;
  return 3;
}

function buildPlan180Days() {
  const days = [];

  for (let dia = 1; dia <= TOTAL_DAYS; dia += 1) {
    const fase = getPhaseForDay(dia);
    const mes = Math.ceil(dia / 30);
    const semana = Math.ceil(dia / 7);
    const diaSemana = ((dia - 1) % 7) + 1;
    const isEvaluation = EVALUATION_DAYS.includes(dia);

    const usedIds = new Set();
    const usedBases = new Set();

    if (isEvaluation) {
      // Evaluación mensual estandarizada + mini sesión de control
      const evalSlots = [
        { zona: 'cadera', tipo: 'movilidad' },
        { zona: 'marcha', tipo: 'equilibrio' },
        { zona: 'rodilla', tipo: 'fuerza' },
        { zona: 'cadera', tipo: 'fuerza' },
        { zona: 'marcha', tipo: 'movilidad' },
        { zona: 'cadera', tipo: 'estiramiento' }
      ];

      const ejerciciosIds = evalSlots.map((slot, idx) =>
        pickExercise({
          fase,
          zona: slot.zona,
          tipo: slot.tipo,
          seed: dia * 7 + idx * 13,
          usedIds,
          usedBases
        }).id
      );

      days.push({
        dia,
        semana,
        mes,
        diaSemana,
        fase,
        faseNombre: FASES_INFO[fase].nombre,
        tipoDia: 'evaluacion',
        titulo: `Evaluación Mensual · Mes ${mes}`,
        enfoque:
          'Chequeo de progreso clínico: media semanal de EVA, test de apoyo unipodal (meta ≥ 30 s), sentadilla a silla 30 s y calidad de marcha sin cojera.',
        duracionMin: 22,
        xpRecompensa: 180,
        ejerciciosIds,
        criteriosEvaluacion: [
          'Dolor medio semanal EVA ≤ 3 en cadera y rodilla derecha.',
          'Equilibrio en pierna derecha ≥ 20 s (Mes 1-2) / ≥ 30 s (Mes 3-6) sin caída pélvica.',
          'Subir y bajar un escalón sin dolor agudo ni valgo de rodilla.',
          'Caminata de 15 minutos con pasos cortos y transición talón-punta simétrica.'
        ]
      });
      continue;
    }

    const template = WEEKLY_TEMPLATES[diaSemana - 1];
    const ejerciciosIds = template.slots.map((slot, idx) =>
      pickExercise({
        fase,
        zona: slot.zona,
        tipo: slot.tipo,
        seed: dia * 11 + semana * 5 + idx * 17,
        usedIds,
        usedBases
      }).id
    );

    days.push({
      dia,
      semana,
      mes,
      diaSemana,
      fase,
      faseNombre: FASES_INFO[fase].nombre,
      tipoDia: template.tipoDia,
      titulo: template.etiqueta,
      enfoque: template.enfoque,
      duracionMin: template.duracionMin + (fase - 1) * 3,
      xpRecompensa: template.tipoDia === 'descanso-activo' ? 75 : 120 + fase * 15,
      ejerciciosIds
    });
  }

  return days;
}

export const PLAN_180 = buildPlan180Days();

export const PLAN_BY_DAY = Object.fromEntries(PLAN_180.map((d) => [d.dia, d]));
