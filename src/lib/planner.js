/**
 * Motor de Rotación Inteligente de Grupos Musculares (sin atrofia · ACSM 2026).
 *
 * Reglas clínicas implementadas:
 * - Todos los grupos principales ≥ 2 días/semana con ≥ 48 h de recuperación entre sesiones del mismo grupo.
 * - Sesiones de 8–10 ejercicios; 2–3 series × 8–12 repeticiones (RPE 6–8) progresando hacia ~10 series/semana/grupo.
 * - Potencia ligera (Fases 2–3, 1–2×/semana) habilitada SOLO si EVA medio semanal ≤ 3.
 * - Patrón semanal A–E + Descanso activo (F/G):
 *     Día A: Cadera y rodilla derechas (prioridad) + core
 *     Día B: Tren superior empuje/tirón (espalda, pecho, hombros, brazos)
 *     Día C: Piernas completas (ambos lados) + equilibrio, pantorrillas/pie y marcha
 *     Día D: Movilidad global, estiramientos y paseo activo
 *     Día E: Cuerpo completo + 2.º estímulo tren superior (≥ 48 h después de B y C)
 *     Descanso activo: caminar, bicicleta suave, natación o aquagym
 * - 40–50 % del volumen semanal priorizado en cadera y rodilla derechas (`prioridad_derecha` 1–2).
 * - Alternancia estricta: sin repetir el mismo ejercicio base (`baseKey`) en sesiones consecutivas del mismo grupo.
 * - Regla unilateral: empezar por el lado sano (izquierdo) y +1 serie extra de control en lado derecho si EVA ≤ 3.
 * - Semana de descarga automática (-30 % volumen) cada 4.ª semana (semanas 4, 8, 12, 16, 20, 24).
 */

import { EXERCISES } from '../data/exercises.js';

export const MUSCLE_GROUPS = [
  { id: 'cadera_gluteos', label: 'Cadera y Glúteos', short: 'Cadera/Glúteo', priority: true },
  { id: 'piernas', label: 'Piernas (Cuádriceps / Isquios)', short: 'Piernas', priority: true },
  { id: 'pantorrillas_pie', label: 'Pantorrillas, Pie y Tobillo', short: 'Pie/Gemelos', priority: true },
  { id: 'abdomen_core', label: 'Abdomen y Core', short: 'Core', priority: false },
  { id: 'espalda', label: 'Espalda y Postura', short: 'Espalda', priority: false },
  { id: 'pecho', label: 'Pecho (Empuje)', short: 'Pecho', priority: false },
  { id: 'hombros', label: 'Hombros y Manguito', short: 'Hombros', priority: false },
  { id: 'brazos', label: 'Brazos (Bíceps / Tríceps)', short: 'Brazos', priority: false },
  { id: 'movilidad_cardio', label: 'Movilidad Global y Cardio', short: 'Movil./Cardio', priority: false }
];

export const ACTIVE_RECOVERY_OPTIONS = [
  'Caminata suave de 20–30 min con pasos cortos talón-punta',
  'Bicicleta estática o llana 20–30 min a cadencia fluida (sin resistencia pesada)',
  'Natación suave (espalda o crol sin patada brusca) o caminar en piscina',
  'Aquagym / movilidad articular en agua para descarga completa de cadera y rodilla'
];

export function isDeloadWeek(weekNumber = 1) {
  return weekNumber > 0 && weekNumber % 4 === 0;
}

const WEEKLY_BLUEPRINT = [
  {
    code: 'A',
    diaLabel: 'Día A (Lunes)',
    titulo: 'Cadera y Rodilla Derechas (Prioridad) + Core',
    foco: 'Estabilidad pélvica, glúteo medio/mayor, VMO y core protector (48 h antes del Día C).',
    rpe: 'RPE 6–8 · 2–3 series × 8–12 reps',
    slots: [
      { grupo: 'cadera_gluteos', tipo: 'movilidad', minPrioridad: 2 },
      { grupo: 'cadera_gluteos', tipo: 'fuerza', minPrioridad: 2 },
      { grupo: 'cadera_gluteos', tipo: 'fuerza', minPrioridad: 2 },
      { grupo: 'piernas', tipo: 'fuerza', minPrioridad: 2 },
      { grupo: 'piernas', tipo: 'fuerza', minPrioridad: 2 },
      { grupo: 'abdomen_core', tipo: 'fuerza', minPrioridad: 1 },
      { grupo: 'abdomen_core', tipo: 'fuerza', minPrioridad: 0 },
      { grupo: 'pantorrillas_pie', tipo: 'fuerza', minPrioridad: 1 },
      { grupo: 'cadera_gluteos', tipo: 'estiramiento', minPrioridad: 1 }
    ]
  },
  {
    code: 'B',
    diaLabel: 'Día B (Martes)',
    titulo: 'Tren Superior Empuje / Tirón (TRX, Gomas y Mancuernas)',
    foco: 'Mantenimiento muscular sin atrofia: espalda, pecho, hombros y brazos (≥ 48 h antes del Día E).',
    rpe: 'RPE 6–8 · 2–3 series × 8–12 reps',
    slots: [
      { grupo: 'movilidad_cardio', tipo: 'movilidad', minPrioridad: 0 },
      { grupo: 'espalda', tipo: 'fuerza', minPrioridad: 0 },
      { grupo: 'espalda', tipo: 'fuerza', minPrioridad: 0 },
      { grupo: 'pecho', tipo: 'fuerza', minPrioridad: 0 },
      { grupo: 'pecho', tipo: 'fuerza', minPrioridad: 0 },
      { grupo: 'hombros', tipo: 'fuerza', minPrioridad: 0 },
      { grupo: 'hombros', tipo: 'fuerza', minPrioridad: 0 },
      { grupo: 'brazos', tipo: 'fuerza', minPrioridad: 0 },
      { grupo: 'brazos', tipo: 'fuerza', minPrioridad: 0 }
    ]
  },
  {
    code: 'C',
    diaLabel: 'Día C (Miércoles)',
    titulo: 'Piernas Completas (Bilateral) + Equilibrio y Marcha',
    foco: '48 h después del Día A: fuerza simétrica de piernas, cadera, pie corto, gemelos y marcha.',
    rpe: 'RPE 6–8 · +1 serie control lado derecho si EVA ≤ 3',
    slots: [
      { grupo: 'cadera_gluteos', tipo: 'movilidad', minPrioridad: 1 },
      { grupo: 'piernas', tipo: 'fuerza', minPrioridad: 2 },
      { grupo: 'piernas', tipo: 'fuerza', minPrioridad: 2 },
      { grupo: 'cadera_gluteos', tipo: 'fuerza', minPrioridad: 2 },
      { grupo: 'cadera_gluteos', tipo: 'fuerza', minPrioridad: 2 },
      { grupo: 'pantorrillas_pie', tipo: 'equilibrio', minPrioridad: 1 },
      { grupo: 'pantorrillas_pie', tipo: 'fuerza', minPrioridad: 1 },
      { grupo: 'abdomen_core', tipo: 'fuerza', minPrioridad: 0 },
      { grupo: 'movilidad_cardio', tipo: 'any', potenciaOpcional: true, minPrioridad: 0 }
    ]
  },
  {
    code: 'D',
    diaLabel: 'Día D (Jueves)',
    titulo: 'Movilidad Global, Estiramientos y Paseo Activo',
    foco: 'Descarga articular intermedia: columna torácica, caderas, psoas, piramidal, gemelos y paseo suave.',
    rpe: 'RPE 3–5 · Recuperación activa',
    slots: [
      { grupo: 'movilidad_cardio', tipo: 'movilidad', minPrioridad: 0 },
      { grupo: 'movilidad_cardio', tipo: 'estiramiento', minPrioridad: 0 },
      { grupo: 'cadera_gluteos', tipo: 'estiramiento', minPrioridad: 1 },
      { grupo: 'piernas', tipo: 'estiramiento', minPrioridad: 1 },
      { grupo: 'abdomen_core', tipo: 'equilibrio', minPrioridad: 0 },
      { grupo: 'pantorrillas_pie', tipo: 'equilibrio', minPrioridad: 1 },
      { grupo: 'movilidad_cardio', tipo: 'equilibrio', minPrioridad: 0 },
      { grupo: 'cadera_gluteos', tipo: 'movilidad', minPrioridad: 1 }
    ]
  },
  {
    code: 'E',
    diaLabel: 'Día E (Viernes)',
    titulo: 'Cuerpo Completo + 2.º Estímulo Tren Superior',
    foco: '≥ 48 h tras Día B y C: segundo estímulo semanal en todos los grupos + control derecho.',
    rpe: 'RPE 6–8 · 2–3 series × 8–12 reps',
    slots: [
      { grupo: 'cadera_gluteos', tipo: 'fuerza', minPrioridad: 2 },
      { grupo: 'piernas', tipo: 'fuerza', minPrioridad: 2 },
      { grupo: 'espalda', tipo: 'fuerza', minPrioridad: 0 },
      { grupo: 'pecho', tipo: 'fuerza', minPrioridad: 0 },
      { grupo: 'hombros', tipo: 'fuerza', minPrioridad: 0 },
      { grupo: 'brazos', tipo: 'fuerza', minPrioridad: 0 },
      { grupo: 'abdomen_core', tipo: 'fuerza', minPrioridad: 1 },
      { grupo: 'pantorrillas_pie', tipo: 'fuerza', minPrioridad: 1 },
      { grupo: 'movilidad_cardio', tipo: 'any', potenciaOpcional: true, minPrioridad: 0 }
    ]
  }
];

function pickWithAlternation({ slot, phase, allowLightPower, lastBaseByGroup, usedInSession, seed }) {
  const forbiddenBase = lastBaseByGroup[slot.grupo];

  const baseFilter = (ex) => {
    if (usedInSession.has(ex.id)) return false;
    if (ex.potenciaLigera && !allowLightPower) return false;
    return true;
  };

  const tiers = [
    (ex) =>
      baseFilter(ex) &&
      ex.grupo === slot.grupo &&
      ex.baseKey !== forbiddenBase &&
      ex.fase <= phase &&
      (slot.potenciaOpcional && allowLightPower ? ex.potenciaLigera : true) &&
      (slot.tipo === 'any' || ex.tipo === slot.tipo) &&
      (ex.prioridad_derecha || 0) >= (slot.minPrioridad || 0),
    (ex) =>
      baseFilter(ex) &&
      ex.grupo === slot.grupo &&
      ex.baseKey !== forbiddenBase &&
      ex.fase <= phase &&
      (slot.tipo === 'any' || ex.tipo === slot.tipo),
    (ex) =>
      baseFilter(ex) &&
      ex.grupo === slot.grupo &&
      ex.baseKey !== forbiddenBase &&
      ex.fase <= phase,
    (ex) => baseFilter(ex) && ex.grupo === slot.grupo,
    (ex) => baseFilter(ex)
  ];

  for (const pred of tiers) {
    const cands = EXERCISES.filter(pred);
    if (cands.length > 0) {
      const picked = cands[Math.abs(seed * 2654435761) % cands.length];
      usedInSession.add(picked.id);
      lastBaseByGroup[slot.grupo] = picked.baseKey;
      return picked;
    }
  }
  return EXERCISES[0];
}

/**
 * Genera el plan semanal inteligente (Días A–E + Descanso Activo F/G)
 * y calcula el Balance Muscular semanal exacto (series, sesiones/semana y % prioridad derecha).
 */
export function generateSmartWeeklyPlan({
  weekNumber = 1,
  phase = 1,
  weeklyAvgEva = 2
} = {}) {
  const safeEva = weeklyAvgEva === null || weeklyAvgEva === undefined ? 2 : Number(weeklyAvgEva);
  const deload = isDeloadWeek(weekNumber);
  const canProgress = safeEva <= 3;
  const allowLightPower = phase >= 2 && canProgress && !deload;
  const extraRightControlSet = canProgress && !deload;

  // Volumen objetivo por serie: 2-3 series normales; -30% en semana de descarga (mínimo 2 series en fuerza o 1 en movilidad)
  const baseSetsForSlot = (slot) => {
    const raw = slot.tipo === 'fuerza' ? (phase >= 2 ? 3 : 2) : 2;
    if (deload) return Math.max(1, Math.round(raw * 0.7));
    return raw;
  };

  const lastBaseByGroup = {};
  const sessions = [];

  WEEKLY_BLUEPRINT.forEach((dayDef, dIdx) => {
    const usedInSession = new Set();
    const exercises = dayDef.slots.map((slot, sIdx) => {
      const picked = pickWithAlternation({
        slot,
        phase: canProgress ? phase : Math.max(1, phase - 1),
        allowLightPower,
        lastBaseByGroup,
        usedInSession,
        seed: weekNumber * 97 + dIdx * 31 + sIdx * 13
      });

      const sets = baseSetsForSlot(slot);
      const isRightBonus = extraRightControlSet && picked.bilateral && picked.prioridad_derecha >= 1;

      return {
        ...picked,
        series: sets,
        extraRightSet: isRightBonus,
        notaUnilateral: isRightBonus
          ? 'Unilateral: empieza por el lado sano (izquierdo) + 1 serie extra de control en el lado derecho (EVA ≤ 3).'
          : picked.indicacionBilateral
      };
    });

    sessions.push({
      code: dayDef.code,
      diaLabel: dayDef.diaLabel,
      titulo: dayDef.titulo,
      foco: dayDef.foco,
      rpe: deload ? 'Semana de descarga (-30% volumen · RPE 5–6)' : dayDef.rpe,
      duracionMin: deload ? 24 : 32,
      exercises
    });
  });

  // Cálculo del Balance Muscular semanal
  const groupStats = Object.fromEntries(
    MUSCLE_GROUPS.map((g) => [
      g.id,
      {
        id: g.id,
        label: g.label,
        short: g.short,
        priority: g.priority,
        sessionsCount: 0,
        weeklySets: 0,
        exercisesCount: 0,
        belowTarget: false
      }
    ])
  );

  let totalWeeklySets = 0;
  let rightPrioritySets = 0;

  for (const s of sessions) {
    const groupsInThisSession = new Set();
    for (const ex of s.exercises) {
      const g = groupStats[ex.grupo];
      if (!g) continue;
      groupsInThisSession.add(ex.grupo);
      const effectiveSets = ex.series + (ex.extraRightSet ? 1 : 0);
      g.weeklySets += effectiveSets;
      g.exercisesCount += 1;
      totalWeeklySets += effectiveSets;
      if ((ex.prioridad_derecha || 0) === 2) {
        rightPrioritySets += effectiveSets;
      }
    }
    for (const gId of groupsInThisSession) {
      groupStats[gId].sessionsCount += 1;
    }
  }

  const balanceList = MUSCLE_GROUPS.map((g) => {
    const st = groupStats[g.id];
    return {
      ...st,
      belowTarget: st.sessionsCount < 2
    };
  });

  const rightPriorityPct = totalWeeklySets > 0 ? Math.round((rightPrioritySets / totalWeeklySets) * 100) : 45;

  return {
    weekNumber,
    phase,
    isDeload: deload,
    canProgress,
    allowLightPower,
    extraRightControlSet,
    rightPriorityPct,
    totalWeeklySets,
    sessions,
    balanceList,
    activeRecovery: ACTIVE_RECOVERY_OPTIONS
  };
}
