/**
 * Fuentes clínicas, guías de práctica basada en evidencia y bibliografía de biomecánica
 * utilizadas para fundamentar la selección de ejercicios, dosificación y progresión en RehabPro 180.
 */

export const EVIDENCE_CONSULTED_DATE = '2026-12-22';

export const EVIDENCE_DISCLAIMER =
  'Descargo clínico obligatorio: los contenidos, rutinas y dosificaciones de RehabPro 180 son programas generales de ejercicio terapéutico y educación en salud. No constituyen diagnóstico médico ni sustituyen la valoración presencial, individualizada y el seguimiento de un fisioterapeuta o médico especialista.';

export const EVIDENCE_SOURCES = [
  {
    id: 'acsm-2026',
    citaCorta: 'ACSM (2026) · Entrenamiento de fuerza y adultos 50+',
    titulo: 'American College of Sports Medicine (ACSM) — Guidelines for Exercise Testing and Prescription & Resistance Training Recommendations (ed. actualizada 2026)',
    entidad: 'American College of Sports Medicine (ACSM)',
    anio: '2026',
    fechaConsulta: EVIDENCE_CONSULTED_DATE,
    url: 'https://www.acsm.org/education-resources/trending-topics-resources/physical-activity-guidelines',
    aplicacionEnApp:
      'Fundamenta la rotación muscular inteligente (≥ 2 días/semana por grupo principal, ≥ 48 h de recuperación, 2–3 series de 8–12 repeticiones a RPE 6–8, progresión hacia ~10 series semanales para mantenimiento/hipertrofia y potencia ligera en adultos de 50+ años).'
  },
  {
    id: 'oarsi-oa',
    citaCorta: 'OARSI · Consenso internacional cadera y rodilla',
    titulo: 'OARSI Guidelines for the Non-Surgical Management of Knee, Hip, and Polyarticular Osteoarthritis',
    entidad: 'Osteoarthritis Research Society International (OARSI)',
    anio: '2019–2025',
    fechaConsulta: EVIDENCE_CONSULTED_DATE,
    url: 'https://oarsi.org/education/oarsi-resources/oarsi-guidelines',
    aplicacionEnApp:
      'Respalda el ejercicio terapéutico estructurado (fortalecimiento, control neuromuscular, equilibrio y actividad aeróbica de bajo impacto) como tratamiento central de primera línea para molestias articulares de cadera y rodilla.'
  },
  {
    id: 'arthritis-canada',
    citaCorta: 'Arthritis Society Canada · Cadera, rodilla y cuádriceps',
    titulo: 'Arthritis Society Canada — Physical Activity & Joint-Specific Exercise Guides (Hip, Knee, Glutes & Quads)',
    entidad: 'Arthritis Society Canada',
    anio: '2025',
    fechaConsulta: EVIDENCE_CONSULTED_DATE,
    url: 'https://arthritis.ca/living-well/2020/exercise-and-arthritis',
    aplicacionEnApp:
      'Guía la dosificación segura por fases, el uso de isométricos en días sensibles, la regla de dolor tolerable (EVA ≤ 3) y la protección rotuliana y coxofemoral en ejercicios domiciliarios.'
  },
  {
    id: 'jospt-hip-knee',
    citaCorta: 'JOSPT / APTA · Guías clínicas de fisioterapia',
    titulo: 'Journal of Orthopaedic & Sports Physical Therapy (JOSPT) — Clinical Practice Guidelines for Patellofemoral Pain & Nonarthritic Hip Joint Pain',
    entidad: 'Academy of Orthopaedic Physical Therapy (APTA)',
    anio: '2019–2024',
    fechaConsulta: EVIDENCE_CONSULTED_DATE,
    url: 'https://www.jospt.org/topic/cpg',
    aplicacionEnApp:
      'Sustenta el fortalecimiento combinado de cadera (glúteo medio y mayor) + cuádriceps (VMO), la evitación de flexión con aducción/rotación interna forzada (pinzamiento femoroacetabular) y la progresión mediante control excéntrico.'
  },
  {
    id: 'kenhub-gait',
    citaCorta: 'Kenhub · Anatomía y ciclo de la marcha',
    titulo: 'Kenhub Atlas de Anatomía — Músculos del miembro inferior, pelvis y fases del ciclo de la marcha',
    entidad: 'Kenhub Anatomy',
    anio: '2025',
    fechaConsulta: EVIDENCE_CONSULTED_DATE,
    url: 'https://www.kenhub.com/es/library/anatomia-es/musculos-del-miembro-inferior',
    aplicacionEnApp:
      'Base anatómica para el glosario de 44 fichas (origen, inserción, nomenclatura en español y latín) y la participación muscular en las 5 subfases de apoyo y la oscilación.'
  },
  {
    id: 'teachmeanatomy-gait',
    citaCorta: 'TeachMeAnatomy · Biomecánica del miembro inferior y marcha',
    titulo: 'TeachMeAnatomy — The Gait Cycle, Hip & Knee Joints, and Foot Arches',
    entidad: 'TeachMeAnatomy / Bibliografía universitaria de kinesiología (Neumann)',
    anio: '2025',
    fechaConsulta: EVIDENCE_CONSULTED_DATE,
    url: 'https://teachmeanatomy.info/lower-limb/',
    aplicacionEnApp:
      'Referencia didáctica para el desglose porcentual del ciclo de marcha (60% apoyo / 40% oscilación), la progresión de presiones plantares (talón → borde externo → bola del pie → dedos) y compensaciones como Trendelenburg.'
  }
];

export const EVIDENCE_BY_ID = Object.fromEntries(EVIDENCE_SOURCES.map((s) => [s.id, s]));
