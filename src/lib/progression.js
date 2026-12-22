/**
 * Motor clínico de evaluación EVA, reglas de progresión semanal, gamificación (XP, niveles, insignias)
 * y mensajes motivadores personalizados para Rubén Araico.
 */

export const CLINICAL_WARNING_TEXT =
  'Aviso clínico: esta aplicación no sustituye la valoración ni el seguimiento de un profesional sanitario. Ante dolor agudo, pinzamiento inguinal, bloqueo articular, inflamación o dolor nocturno, detén la sesión y consulta con tu médico o fisioterapeuta.';

export const POSTURAL_CUES = [
  'Sin dolor, rango controlado: la calidad del movimiento vence a la amplitud.',
  'Trabaja ambos lados para evitar descompensaciones y calibra siempre desde el lado sano.',
  'Lleva la rodilla hacia el exterior del hombro si notas tensión inguinal, nunca al centro del pecho.',
  'Rodilla siempre alineada con el segundo dedo del pie, sin colapsar hacia dentro.',
  'Alarga tu coronilla al caminar: eje de cabeza alto y pasos cortos silenciosos.',
  'Exhala en el esfuerzo y mantén las costillas suaves para proteger la pelvis.',
  'La constancia suave durante 180 días construye articulaciones fuertes y duraderas.',
  'Si la rodilla derecha molesta apoyada, añade siempre un cojín o almohada debajo.'
];

export const START_MESSAGES = [
  '¡Vamos, Rubén! Hoy sumas calidad de movimiento y confianza en tu cadera y rodilla derechas.',
  'Sesión lista, Rubén. Respira hondo, prioriza el control y escucha las señales de tu cuerpo.',
  'Cada repetición controlada reeduca tus articulaciones. ¡A por tu sesión de hoy, Rubén!',
  'Enfoque de hoy: rango cómodo, pelvis nivelada y ejecución limpia. ¡Tú marcas el ritmo!'
];

export const FINISH_MESSAGES = [
  '¡Gran trabajo, Rubén! Has protegido y fortalecido tu cadera y rodilla con inteligencia clínica.',
  '¡Sesión completada! Tu constancia está transformando tu fuerza y tu forma de caminar.',
  '¡Misión cumplida, Rubén! Descarga tus músculos, hidrátate y disfruta la ligereza del trabajo bien hecho.',
  '¡Excelente disciplina! Cada día completado te acerca a una marcha más firme, simétrica y libre de molestias.'
];

/**
 * Evalúa el dolor EVA (0-10) en cadera y rodilla derechas.
 * 0-3 verde (continuar), 4-5 ámbar (reducir rango y carga), 6+ rojo (descansar y consultar).
 */
export function evaluateEva(hipEva, kneeEva) {
  const maxEva = Math.max(Number(hipEva) || 0, Number(kneeEva) || 0);
  if (maxEva <= 3) {
    return {
      level: 'green',
      maxEva,
      label: 'Zona Segura (EVA 0–3)',
      shortLabel: 'Continuar',
      advice:
        'Luz verde para realizar la sesión completa según el plan. Mantén control de tempo y detente si aparece dolor agudo o pinzamiento.',
      rangeMultiplier: 1.0
    };
  }
  if (maxEva <= 5) {
    return {
      level: 'amber',
      maxEva,
      label: 'Precaución (EVA 4–5)',
      shortLabel: 'Reducir rango y carga',
      advice:
        'Reduce el rango de movimiento un 30%, baja la resistencia (usa la regresión o quita gomas/lastres) y prioriza isométricos suaves y movilidad sin pinzamiento.',
      rangeMultiplier: 0.7
    };
  }
  return {
    level: 'red',
    maxEva,
    label: 'Alerta Clínica (EVA 6–10)',
    shortLabel: 'Descansar y consultar',
    advice:
      'No realices la sesión de fuerza hoy. Descansa la articulación, aplica medidas suaves de alivio y consulta con tu médico o fisioterapeuta si persiste, hay inflamación, bloqueo o dolor nocturno.',
    rangeMultiplier: 0
  };
}

/**
 * Regla de progresión semanal:
 * Avanzar solo si el dolor EVA medio de la semana (últimos 7 registros) es <= 3;
 * si es > 3, recomendar repetir nivel o regresar a la regresión.
 */
export function evaluateWeeklyProgression(evaLogs = []) {
  if (!evaLogs || evaLogs.length === 0) {
    return {
      status: 'ready',
      weeklyAvgEva: null,
      sampleCount: 0,
      title: 'Sin registros EVA recientes',
      message: 'Registra tu nivel EVA antes y después de cada sesión para activar la progresión inteligente.'
    };
  }

  const recent = evaLogs.slice(-7);
  const values = recent.map((entry) => {
    const postMax = Math.max(entry.postHip ?? entry.preHip ?? 0, entry.postKnee ?? entry.preKnee ?? 0);
    const preMax = Math.max(entry.preHip ?? 0, entry.preKnee ?? 0);
    return (preMax + postMax) / 2;
  });
  const avg = Number((values.reduce((a, b) => a + b, 0) / values.length).toFixed(1));

  if (avg <= 3) {
    return {
      status: 'advance',
      weeklyAvgEva: avg,
      sampleCount: recent.length,
      title: 'Progresión habilitada (EVA medio ≤ 3)',
      message: `Tu media semanal es EVA ${avg}/10. Puedes avanzar con seguridad al siguiente bloque del programa.`
    };
  }

  if (avg <= 4.5) {
    return {
      status: 'hold',
      weeklyAvgEva: avg,
      sampleCount: recent.length,
      title: 'Consolidar nivel actual (EVA medio > 3)',
      message: `Tu media semanal es EVA ${avg}/10. Regla clínica: repite esta semana reduciendo rango y carga antes de subir de nivel.`
    };
  }

  return {
    status: 'regress',
    weeklyAvgEva: avg,
    sampleCount: recent.length,
    title: 'Regresión recomendada (EVA elevado)',
    message: `Tu media semanal es EVA ${avg}/10. Regresa temporalmente a ejercicios de Fase 1 (descarga/isométricos) y valora revisión profesional.`
  };
}

export function getLevelInfo(totalXp = 0) {
  const xpPerLevel = 500;
  const level = Math.floor(totalXp / xpPerLevel) + 1;
  const currentLevelXp = totalXp % xpPerLevel;
  const progressPct = Math.round((currentLevelXp / xpPerLevel) * 100);

  const titles = [
    'Iniciado en Movimiento',
    'Activador Consciente',
    'Guardián de la Postura',
    'Arquitecto de Estabilidad',
    'Controlador del Tempo',
    'Especialista en Glúteo Medio',
    'Maestro Talón-Punta',
    'Equilibrio de Acero',
    'Atleta Funcional 50+',
    'Leyenda RehabPro 180'
  ];

  const title = titles[Math.min(level - 1, titles.length - 1)];
  return { level, title, currentLevelXp, xpPerLevel, progressPct };
}

export function computeBadges(state) {
  const completedCount = Object.keys(state.completedDays || {}).length;
  const bestStreak = state.streak?.best || 0;
  const safeLogs = (state.evaLogs || []).filter(
    (l) => Math.max(l.postHip ?? 0, l.postKnee ?? 0) <= 3
  ).length;

  return [
    {
      id: 'first-session',
      name: 'Primer Paso',
      description: 'Completaste tu primera sesión del plan.',
      unlocked: completedCount >= 1
    },
    {
      id: 'streak-7',
      name: 'Racha de 7 Días',
      description: 'Mantuviste 7 días seguidos de constancia.',
      unlocked: bestStreak >= 7
    },
    {
      id: 'eva-master',
      name: 'Control Clínico EVA',
      description: 'Registraste 5 sesiones en zona verde (EVA ≤ 3).',
      unlocked: safeLogs >= 5
    },
    {
      id: 'gait-specialist',
      name: 'Paso Inteligente',
      description: 'Completaste al menos 2 mini-rutinas de marcha.',
      unlocked: (state.gaitCompletedCount || 0) >= 2
    },
    {
      id: 'phase-1-done',
      name: 'Fase 1 Superada',
      description: 'Alcanzaste 60 días · Alivio y Activación.',
      unlocked: completedCount >= 60
    },
    {
      id: 'phase-2-done',
      name: 'Fase 2 Superada',
      description: 'Alcanzaste 120 días · Estabilidad y Fuerza Base.',
      unlocked: completedCount >= 120
    },
    {
      id: 'program-180',
      name: 'Finisher 180 Días',
      description: 'Completaste el programa integral de 6 meses.',
      unlocked: completedCount >= 180
    }
  ];
}

export function calculateUpdatedStreak(streak, todayIso) {
  const last = streak?.lastCompletedDate;
  if (last === todayIso) {
    return { ...streak };
  }

  let nextCurrent = 1;
  if (last) {
    const prevDate = new Date(`${last}T00:00:00`);
    const currDate = new Date(`${todayIso}T00:00:00`);
    const diffDays = Math.round((currDate - prevDate) / (1000 * 60 * 60 * 24));
    if (diffDays === 1) {
      nextCurrent = (streak.current || 0) + 1;
    }
  }

  return {
    current: nextCurrent,
    best: Math.max(streak?.best || 0, nextCurrent),
    lastCompletedDate: todayIso
  };
}
