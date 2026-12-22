/**
 * Módulo clínico completo de Reeducación de la Marcha (Sección 13).
 * - 6 etapas del ciclo de la marcha: 5 subfases de Apoyo (~60%) + Oscilación (~40%)
 * - 5 compensaciones comparables ("Pie normal ✔" vs "Mi compensación ✖")
 * - 5 pilares posturales y 4 mini-rutinas guiadas reproducibles en el Entrenador en Vivo
 */

import { EXERCISES } from './exercises.js';

function findBySlug(slugPrefix) {
  const found = EXERCISES.find((e) => e.slug.startsWith(slugPrefix));
  return found ? found.id : EXERCISES[0].id;
}

export const GAIT_STAGES = [
  {
    numero: 1,
    id: 'contacto-inicial',
    faseMacro: 'Apoyo (60%)',
    nombreSencillo: 'Contacto inicial (Talón)',
    nombreTecnico: 'Initial Contact (Choque de talón)',
    rangoPct: [0, 2],
    etiquetaPct: '0–2 %',
    queHacePie: 'El borde postero-externo del talón toca suavemente el suelo con la punta del pie ligeramente elevada.',
    tobillo: 'Neutro (0°), frenando la caída brusca del antepié.',
    rodilla: 'Casi extendida con microflexión amortiguadora (5°), nunca bloqueada hacia atrás.',
    cadera: 'Flexionada unos 25–30° preparando la recepción del peso.',
    musculosIds: ['tibial-anterior', 'recto-femoral', 'gluteo-mayor', 'biceps-femoral'],
    errorFrecuente: 'Dar un paso demasiado largo aterrizando muy delante con golpe fuerte de talón.',
    explicameloFacil: 'Aterriza suave con el talón cerca de tu cuerpo, como si pisaras un huevo sin romperlo.',
    ejercicioId: findBySlug('fb-tibialis-anterior-pro'),
    imagen: {
      ruta: 'public/img/marcha/etapa-1.webp',
      alt: 'Hombre adulto de 50 años descalzo en vista lateral completa durante el contacto inicial de talón (0-2%) con zoom circular del pie y tobillo'
    }
  },
  {
    numero: 2,
    id: 'respuesta-carga',
    faseMacro: 'Apoyo (60%)',
    nombreSencillo: 'Respuesta a la carga (Pie plano)',
    nombreTecnico: 'Loading Response (Amortiguación)',
    rangoPct: [2, 12],
    etiquetaPct: '2–12 %',
    queHacePie: 'La planta se apoya progresivamente desde el talón por el borde externo hasta contactar toda la planta.',
    tobillo: 'Flexión plantar controlada (0° → 10°) frenada por el tibial anterior.',
    rodilla: 'Se flexiona suave 15–18° para absorber el impacto como un muelle.',
    cadera: 'El glúteo medio derecho se enciende para evitar que la pelvis caiga.',
    musculosIds: ['tibial-anterior', 'vasto-medial', 'gluteo-medio', 'gluteo-mayor'],
    errorFrecuente: 'Dejar caer la planta haciendo ruido ("pie caído") o que la rodilla derecha se cierre hacia dentro.',
    explicameloFacil: 'Deja que el pie se pose suave como una mecedora mientras tu rodilla amortigua recta hacia delante.',
    ejercicioId: findBySlug('fb-short-foot-arch'),
    imagen: {
      ruta: 'public/img/marcha/etapa-2.webp',
      alt: 'Hombre de 50 años descalzo en respuesta a la carga con pie plano amortiguando el peso (2-12%) y zoom circular del arco plantar'
    }
  },
  {
    numero: 3,
    id: 'apoyo-medio',
    faseMacro: 'Apoyo (60%)',
    nombreSencillo: 'Apoyo medio (Equilibrio sobre 1 pie)',
    nombreTecnico: 'Mid-Stance (Apoyo monopodal)',
    rangoPct: [12, 31],
    etiquetaPct: '12–31 %',
    queHacePie: 'Todo el peso pasa por el centro del pie con el trípode activo (talón, base 1.er y 5.º dedo) y el arco firme.',
    tobillo: 'La tibia avanza suavemente hacia delante sobre el pie fijo (5–10° dorsiflexión).',
    rodilla: 'Se extiende suavemente sin bloquearse, alineada con el 2.º dedo.',
    cadera: 'Se extiende pasando por la vertical (0°) con la pelvis completamente horizontal.',
    musculosIds: ['gluteo-medio', 'soleo', 'tibial-posterior', 'vasto-medial'],
    errorFrecuente: 'Caída de la cadera contraria (signo de Trendelenburg) o pasar rápido por la pierna derecha por miedo.',
    explicameloFacil: 'Tu cuerpo pasa por encima del pie derecho: mantén las caderas niveladas y la mirada al horizonte.',
    ejercicioId: findBySlug('fb-single-leg-eyes'),
    imagen: {
      ruta: 'public/img/marcha/etapa-3.webp',
      alt: 'Hombre de 50 años descalzo en apoyo medio monopodal (12-31%) con pelvis horizontal y zoom circular del pie completo apoyado'
    }
  },
  {
    numero: 4,
    id: 'apoyo-final',
    faseMacro: 'Apoyo (60%)',
    nombreSencillo: 'Apoyo final (Talón despegado)',
    nombreTecnico: 'Terminal Stance (Despegue de talón)',
    rangoPct: [31, 50],
    etiquetaPct: '31–50 %',
    queHacePie: 'El talón se despega del suelo y el peso rueda hacia la bola del pie (cabezas metatarsianas) con arco tenso.',
    tobillo: 'Inicia empuje plantar potente gracias a gemelos y sóleo.',
    rodilla: 'Extensión funcional limpia preparándose para la flexión.',
    cadera: 'Alcanza extensión trasera limpia (10–15°) estirando suavemente el psoas.',
    musculosIds: ['gastrocnemio', 'soleo', 'gluteo-mayor', 'psoas-iliaco'],
    errorFrecuente: 'Girar el pie hacia fuera o doblar el tronco adelante por falta de extensión de cadera o rigidez de tobillo.',
    explicameloFacil: 'El talón se levanta mientras tu pierna queda atrás y la bola del pie te impulsa hacia delante.',
    ejercicioId: findBySlug('fb-calf-raise-pro'),
    imagen: {
      ruta: 'public/img/marcha/etapa-4.webp',
      alt: 'Hombre de 50 años descalzo en apoyo final con talón despegado (31-50%) y zoom circular mostrando carga en la bola del pie'
    }
  },
  {
    numero: 5,
    id: 'pre-oscilacion',
    faseMacro: 'Apoyo (60%)',
    nombreSencillo: 'Pre-oscilación (Despegue de dedos)',
    nombreTecnico: 'Pre-Swing (Toe-Off)',
    rangoPct: [50, 60],
    etiquetaPct: '50–60 %',
    queHacePie: 'Último contacto empujando a través del dedo gordo mientras el peso ya se transfiere al pie contrario.',
    tobillo: 'Flexión plantar final (15–20°) cerrando la propulsión.',
    rodilla: 'Flexiona con agilidad hasta 35–40° para liberar el pie del suelo.',
    cadera: 'El psoas-ilíaco y recto femoral inician el avance fluido del muslo.',
    musculosIds: ['gastrocnemio', 'psoas-iliaco', 'recto-femoral', 'arco-plantar'],
    errorFrecuente: 'Despegar por el borde lateral del pie sin usar el dedo gordo o arrastrar la punta.',
    explicameloFacil: 'Empuja suave con el dedo gordo para despedir el pie del suelo y lanzar el siguiente paso.',
    ejercicioId: findBySlug('conciencia-talon-punta-lento-pared'),
    imagen: {
      ruta: 'public/img/marcha/etapa-5.webp',
      alt: 'Hombre de 50 años descalzo en pre-oscilación despegando los dedos (50-60%) con zoom circular del empuje del dedo gordo'
    }
  },
  {
    numero: 6,
    id: 'oscilacion',
    faseMacro: 'Oscilación (40%)',
    nombreSencillo: 'Oscilación (Avance en el aire)',
    nombreTecnico: 'Swing Phase (Inicial, media y final)',
    rangoPct: [60, 100],
    etiquetaPct: '60–100 %',
    queHacePie: 'El pie viaja libre en el aire con la punta elevada (dorsiflexión) para no rozar el suelo ni tropezar.',
    tobillo: 'Dorsiflexión activa mantenida por el tibial anterior.',
    rodilla: 'Flexiona hasta 60° en el aire y se vuelve a extender suavemente al final.',
    cadera: 'Flexiona hacia delante sin pinzamiento mientras la cadera contraria sostiene el cuerpo.',
    musculosIds: ['tibial-anterior', 'psoas-iliaco', 'biceps-femoral', 'gluteo-medio'],
    errorFrecuente: 'Hacer un semicírculo lateral con la pierna ("guadaña") o arrastrar la puntera al cansarse.',
    explicameloFacil: 'Lleva la pierna relajada hacia delante con la punta del pie ligeramente arriba, lista para un paso corto.',
    ejercicioId: findBySlug('fb-obstacle-step-gait'),
    imagen: {
      ruta: 'public/img/marcha/etapa-6.webp',
      alt: 'Hombre de 50 años descalzo en fase de oscilación aérea (60-100%) con zoom circular del tobillo en dorsiflexión'
    }
  }
];

export const GAIT_COMPENSATIONS = [
  {
    id: 'pasos-largos',
    label: 'Pasos largos (Overstriding)',
    problema: 'El talón cae demasiado adelantado con la rodilla recta, generando fuerza de frenado e impacto directo en cadera y rodilla derecha.',
    correccion: 'Acorta la zancada un 10% y sube ligeramente la cadencia (100–110 pasos/min) para aterrizar bajo tu cadera.'
  },
  {
    id: 'golpe-talon',
    label: 'Golpe fuerte de talón',
    problema: 'Aterrizar duro o con el pie plano de golpe transmite vibración brusca hacia la rótula y el acetábulo.',
    correccion: 'Fortalece el tibial anterior y busca pisadas silenciosas rodando suave de talón → planta → dedo gordo.'
  },
  {
    id: 'rodilla-valgo',
    label: 'Rodilla que se cierra (Valgo)',
    problema: 'La rodilla derecha gira hacia dentro en la carga, aumentando presión en la rótula y el ligamento colateral interno.',
    correccion: 'Activa glúteo medio y arco plantar (pie corto) manteniendo la rótula alineada con el 2.º dedo.'
  },
  {
    id: 'pie-afuera',
    label: 'Pie hacia fuera (Out-toeing)',
    problema: 'Caminar con la puntera derecha abierta reduce el empuje del dedo gordo y provoca torsión rotuliana.',
    correccion: 'Apunta ambos pies casi paralelos al frente y entrena movilidad de tobillo y rotación interna de cadera.'
  },
  {
    id: 'cadera-cae',
    label: 'Cadera que cae (Trendelenburg)',
    problema: 'Al apoyar sobre la pierna derecha, el glúteo medio cede y la pelvis izquierda desciende provocando cojera.',
    correccion: 'Trabaja concha, hip hike en escalón y apoyo unipodal manteniendo ambos faros de la cadera horizontales.'
  }
];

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
    titulo: 'Transición fluida talón → borde externo → bola → dedo gordo',
    subtitulo: 'Rocker de tobillo y amortiguación natural',
    resumen:
      'Un apoyo progresivo permite que el tobillo y el arco plantar absorban la energía inicial en lugar de enviarla bruscamente a la rodilla derecha.',
    claves: [
      'Contacto inicial suave con el borde postero-externo del talón.',
      'Rodamiento fluido por el borde externo y toda la planta con arco activo.',
      'Despegue activo empujando con la base del dedo gordo mientras la cadera se extiende atrás.'
    ],
    senalAlerta: 'Evita golpear plano con toda la planta ("pie caído") o girar la puntera derecha hacia fuera.',
    svgPhase: 'heel-toe'
  },
  {
    id: 'tibial-gemelos',
    titulo: 'Motor distal: Tibial anterior, gemelos y pie corto',
    subtitulo: 'Frenado delantero, arco firme y propulsión trasera',
    resumen:
      'Un tibial anterior fuerte frena suavemente la caída del pie tras el contacto de talón; gemelos y sóleo fuertes impulsan el paso sin sobrecargar el psoas.',
    claves: [
      'Entrena elevaciones de punteras en pared 3 veces por semana para amortiguar cada contacto.',
      'Combina elevaciones de talones con rodilla estirada (gemelo) y semiflexionada (sóleo).',
      'Practica el ejercicio de Pie Corto descalzo para sostener la bóveda plantar.'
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

export const GAIT_CYCLE_PHASES = GAIT_STAGES.map((s) => ({
  id: s.id,
  paso: s.numero,
  nombre: s.nombreSencillo,
  porcentaje: s.etiquetaPct,
  foco: s.explicameloFacil,
  key: s.id
}));

export const GAIT_MINI_ROUTINES = [
  {
    id: 'gait-routine-despertar',
    titulo: 'Mini-rutina 1 · Contacto de Talón y Tibial Anterior (6 min)',
    nivel: 'Etapas 1–2 · Amortiguación inicial',
    objetivo: 'Preparar tobillos, tibial anterior, pie corto y eje de cabeza antes de caminar.',
    duracionMin: 6,
    ejerciciosIds: [
      findBySlug('fb-tibialis-anterior-pro'),
      findBySlug('fb-short-foot-arch'),
      findBySlug('conciencia-talon-punta-lento-pared'),
      findBySlug('marcha-paso-corto-cadencia-lento-pared')
    ]
  },
  {
    id: 'gait-routine-pelvis',
    titulo: 'Mini-rutina 2 · Apoyo Medio y Pelvis Horizontal (8 min)',
    nivel: 'Etapa 3 · Anti-Trendelenburg',
    objetivo: 'Activar glúteo medio y confianza de carga monopodal sobre la pierna derecha.',
    duracionMin: 8,
    ejerciciosIds: [
      findBySlug('concha-clamshell-basico'),
      findBySlug('fintas-transferencia-peso-con-silla'),
      findBySlug('fb-single-leg-eyes'),
      findBySlug('marcha-en-linea-tandem-lento-pared')
    ]
  },
  {
    id: 'gait-routine-propulsion',
    titulo: 'Mini-rutina 3 · Pre-oscilación y Propulsión de Puntillas (8 min)',
    nivel: 'Etapas 4–5 · Despegue de talón y dedos',
    objetivo: 'Fortalecer gemelos, sóleo y extensión trasera de cadera para un despegue potente.',
    duracionMin: 8,
    ejerciciosIds: [
      findBySlug('fb-calf-raise-pro'),
      findBySlug('fb-calf-soleus-wall-stretch'),
      findBySlug('marcha-lateral-miniband-banda-media'),
      findBySlug('marcha-paso-corto-cadencia-cadencia-constante')
    ]
  },
  {
    id: 'gait-routine-oscilacion',
    titulo: 'Mini-rutina 4 · Oscilación, Obstáculos y Giros Seguros (10 min)',
    nivel: 'Etapa 6 · Fase 2–3 avanzada',
    objetivo: 'Dominar obstáculos bajos, marcha en tándem/atrás y cambios de dirección en zigzag.',
    duracionMin: 10,
    ejerciciosIds: [
      findBySlug('fb-obstacle-step-gait'),
      findBySlug('fb-tandem-retro-walk'),
      findBySlug('marcha-zigzag-controlada-ritmo-vivo'),
      findBySlug('fb-low-impact-walk-intervals')
    ]
  }
];
