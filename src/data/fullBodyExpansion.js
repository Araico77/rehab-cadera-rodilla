/**
 * Expansión de +468 ejercicios únicos de cuerpo completo (Sección 15) para asegurar
 * mantenimiento muscular integral sin atrofia (hombre de 50 años, reglas ACSM 2026),
 * manteniendo prioridad de seguridad para cadera y rodilla derechas.
 *
 * Distribución:
 * - Tren inferior global: 126 ejercicios (14 bases × 9 variantes)
 * - Tren superior y espalda (espalda, pecho, hombros, brazos): 162 ejercicios (18 bases × 9 variantes)
 * - Core y estabilidad: 72 ejercicios (8 bases × 9 variantes)
 * - Equilibrio, propiocepción, pie corto y marcha: 54 ejercicios (6 bases × 9 variantes)
 * - Movilidad y estiramientos de todo el cuerpo: 36 ejercicios (4 bases × 9 variantes)
 * - Cardio de bajo impacto y potencia ligera (EVA ≤ 3): 36 ejercicios (4 bases × 9 variantes)
 * Total expansión: 54 arquetipos × 9 variantes = 486 ejercicios únicos nuevos.
 */

const FULL_BODY_BASES = [
  // ===================== TREN INFERIOR GLOBAL (14 bases → 126) =====================
  {
    key: 'fb-goblet-squat',
    nombreBase: 'Sentadilla goblet controlada',
    zona: 'rodilla',
    tipo: 'fuerza',
    grupo: 'piernas',
    prioridad_derecha: 2,
    poseBase: 'chair-squat',
    fuenteId: 'oarsi-oa',
    bilateral: false,
    musculosDiana: ['Cuádriceps', 'Glúteo mayor', 'Core anterior'],
    objetivo: 'Fortalecer cuádriceps y glúteos manteniendo el tronco erguido gracias al contrapeso frontal.',
    posicionInicial: 'De pie, pies al ancho de hombros, carga ligera sujeta pegada al pecho.',
    pasosBase: [
      { titulo: 'Inicio desde cadera', descripcion: 'Lleva caderas atrás y abajo manteniendo pecho alto y rodillas sobre el segundo dedo.', flecha: 'down' },
      { titulo: 'Profundidad protegida', descripcion: 'Detente en 50–70° libres de molestia rotuliana o inguinal.', flecha: 'hold' },
      { titulo: 'Extensión simétrica', descripcion: 'Empuja el suelo 50/50 con ambos pies apretando glúteos arriba.', flecha: 'up' }
    ]
  },
  {
    key: 'fb-box-squat',
    nombreBase: 'Sentadilla a caja o silla firme',
    zona: 'rodilla',
    tipo: 'fuerza',
    grupo: 'piernas',
    prioridad_derecha: 2,
    poseBase: 'chair-squat',
    fuenteId: 'arthritis-canada',
    bilateral: false,
    musculosDiana: ['Glúteo mayor', 'Cuádriceps', 'Isquiotibiales'],
    objetivo: 'Controlar exactamente la profundidad segura y entrenar el arranque limpio desde sentado.',
    posicionInicial: 'De pie frente a silla o caja estable (altura ajustable con cojín).',
    pasosBase: [
      { titulo: 'Descenso en 3 s', descripcion: 'Baja lento llevando caderas hacia atrás hasta tocar suavemente el asiento.', flecha: 'down' },
      { titulo: 'Pausa sin desplome', descripcion: 'Mantén tensión activa 1 s en el contacto sin relajarte de golpe.', flecha: 'hold' },
      { titulo: 'Subida vertical', descripcion: 'Sube repartiendo el empuje por igual entre ambas piernas.', flecha: 'up' }
    ]
  },
  {
    key: 'fb-leg-press-band',
    nombreBase: 'Prensa de piernas con goma elástica',
    zona: 'rodilla',
    tipo: 'fuerza',
    grupo: 'piernas',
    prioridad_derecha: 2,
    poseBase: 'supine-saq',
    fuenteId: 'arthritis-canada',
    bilateral: true,
    musculosDiana: ['Cuádriceps', 'Glúteo mayor', 'Gemelos'],
    objetivo: 'Fortalecer la extensión completa de pierna en descarga axial sin compresión lumbar.',
    posicionInicial: 'Tumbado boca arriba (o sentado), goma larga rodeando la planta del pie y sujeta con manos.',
    pasosBase: [
      { titulo: 'Alineación pie-rodilla', descripcion: 'Flexiona rodilla a 80° sin pinzamiento inguinal y fija codos al suelo.', flecha: 'neutral' },
      { titulo: 'Empuje limpio', descripcion: 'Extiende cadera y rodilla empujando la goma en línea recta sin bloquear brusco.', flecha: 'forward' },
      { titulo: 'Retorno frenado', descripcion: 'Recoge la pierna en 3 s manteniendo tensión constante en la goma.', flecha: 'back' }
    ]
  },
  {
    key: 'fb-reverse-lunge',
    nombreBase: 'Zancada atrás controlada',
    zona: 'cadera',
    tipo: 'fuerza',
    grupo: 'piernas',
    prioridad_derecha: 2,
    poseBase: 'trx-lunge',
    fuenteId: 'jospt-hip-knee',
    bilateral: true,
    musculosDiana: ['Glúteo mayor y medio', 'Cuádriceps', 'Estabilizadores de rodilla'],
    objetivo: 'Fortalecer el patrón unilateral con menor cizallamiento rotuliano que la zancada frontal.',
    posicionInicial: 'De pie junto a silla o TRX, pies al ancho de caderas y tronco erguido.',
    pasosBase: [
      { titulo: 'Paso atrás sobre raíles', descripcion: 'Da un paso moderado hacia atrás manteniendo separación lateral de caderas.', flecha: 'back' },
      { titulo: 'Flexión vertical', descripcion: 'Baja la rodilla trasera en rango cómodo con la delantera alineada al pie.', flecha: 'down' },
      { titulo: 'Empuje desde pierna delantera', descripcion: 'Vuelve a vertical empujando desde el glúteo y talón del pie adelantado.', flecha: 'up' }
    ]
  },
  {
    key: 'fb-rdl-dumbbell',
    nombreBase: 'Peso muerto rumano con mancuernas o pica',
    zona: 'cadera',
    tipo: 'fuerza',
    grupo: 'cadera_gluteos',
    prioridad_derecha: 2,
    poseBase: 'hip-hinge',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Isquiotibiales', 'Glúteo mayor', 'Erectores espinales'],
    objetivo: 'Desarrollar fuerza de cadena posterior y proteger rodillas enseñando bisagra limpia.',
    posicionInicial: 'De pie, mancuernas ligeras o pica pegadas a muslos, rodillas desbloqueadas 15°.',
    pasosBase: [
      { titulo: 'Caderas atrás', descripcion: 'Empuja glúteos atrás manteniendo espalda plana y peso pegado a las piernas.', flecha: 'back' },
      { titulo: 'Estiramiento activo', descripcion: 'Detente bajo las rodillas al sentir tensión firme en isquiotibiales.', flecha: 'hold' },
      { titulo: 'Extensión de cadera', descripcion: 'Aprieta glúteos para volver erguido sin hiperextender la espalda baja.', flecha: 'up' }
    ]
  },
  {
    key: 'fb-step-up-front',
    nombreBase: 'Subida frontal a escalón controlada',
    zona: 'rodilla',
    tipo: 'fuerza',
    grupo: 'piernas',
    prioridad_derecha: 2,
    poseBase: 'step-up',
    fuenteId: 'oarsi-oa',
    bilateral: true,
    musculosDiana: ['Cuádriceps', 'Glúteo mayor y medio', 'Gemelos'],
    objetivo: 'Mejorar la potencia y seguridad al subir escaleras sin compensación pélvica.',
    posicionInicial: 'De pie frente a escalón estable (10–18 cm) junto a barandilla o pared.',
    pasosBase: [
      { titulo: 'Apoyo plantar completo', descripcion: 'Apoya todo el pie en el escalón inclinando el pecho ligeramente desde la cadera.', flecha: 'neutral' },
      { titulo: 'Subida limpia', descripcion: 'Empuja con la pierna alta sin impulsarte desde el pie de abajo.', flecha: 'up' },
      { titulo: 'Descenso en 3 s', descripcion: 'Baja despacio controlando que la rodilla derecha no rote hacia dentro.', flecha: 'down' }
    ]
  },
  {
    key: 'fb-calf-raise-pro',
    nombreBase: 'Elevación de talones progresiva (gemelo y sóleo)',
    zona: 'marcha',
    tipo: 'fuerza',
    grupo: 'pantorrillas_pie',
    prioridad_derecha: 1,
    poseBase: 'calf-raise',
    fuenteId: 'teachmeanatomy-gait',
    bilateral: true,
    musculosDiana: ['Gastrocnemio', 'Sóleo', 'Tibial posterior'],
    objetivo: 'Fortalecer la propulsión del paso y sostener el arco plantar en fase final de apoyo.',
    posicionInicial: 'De pie frente a pared o escalón, pies paralelos y apoyo ligero de manos.',
    pasosBase: [
      { titulo: 'Empuje sobre 1.er dedo', descripcion: 'Eleva talones alto dirigiendo el empuje por la base del dedo gordo.', flecha: 'up' },
      { titulo: 'Pausa superior', descripcion: 'Sostén 2 s arriba sin volcar los tobillos hacia fuera.', flecha: 'hold' },
      { titulo: 'Bajada lenta', descripcion: 'Desciende en 3 s con control absoluto hasta apoyar talones.', flecha: 'down' }
    ]
  },
  {
    key: 'fb-lateral-step-up',
    nombreBase: 'Paso lateral controlado al escalón',
    zona: 'cadera',
    tipo: 'fuerza',
    grupo: 'cadera_gluteos',
    prioridad_derecha: 2,
    poseBase: 'step-up',
    fuenteId: 'jospt-hip-knee',
    bilateral: true,
    musculosDiana: ['Glúteo medio', 'Cuádriceps', 'Aductores'],
    objetivo: 'Entrenar la fuerza lateral y la alineación frontal de la rodilla derecha en desnivel.',
    posicionInicial: 'De pie de lado junto a un escalón bajo o libro grueso firme.',
    pasosBase: [
      { titulo: 'Carga lateral', descripcion: 'Coloca el pie cercano sobre el escalón con puntera recta al frente.', flecha: 'neutral' },
      { titulo: 'Subida nivelada', descripcion: 'Sube manteniendo la pelvis completamente horizontal y rodilla centrada.', flecha: 'up' },
      { titulo: 'Bajada excéntrica', descripcion: 'Frena el descenso durante 3 s rozando suavemente el suelo con el pie contrario.', flecha: 'down' }
    ]
  },
  {
    key: 'fb-hip-thrust-bench',
    nombreBase: 'Hip Thrust apoyado en sofá o banco bajo',
    zona: 'cadera',
    tipo: 'fuerza',
    grupo: 'cadera_gluteos',
    prioridad_derecha: 2,
    poseBase: 'glute-bridge-elevated',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Glúteo mayor', 'Glúteo medio', 'Isquiotibiales'],
    objetivo: 'Maximizar la fuerza de extensión de cadera con gran recorrido y baja compresión rotuliana.',
    posicionInicial: 'Espalda alta (borde inferior de escápulas) apoyada en sofá firme, pies plantados.',
    pasosBase: [
      { titulo: 'Mirada al frente', descripcion: 'Mantén barbilla ligeramente recogida y costillas conectadas con la pelvis.', flecha: 'neutral' },
      { titulo: 'Empuje de caderas', descripcion: 'Eleva la pelvis hasta quedar horizontal apretando fuerte ambos glúteos.', flecha: 'up' },
      { titulo: 'Descenso en bloque', descripcion: 'Baja en 3 s manteniendo espinillas verticales y rodillas alineadas.', flecha: 'down' }
    ]
  },
  {
    key: 'fb-single-leg-bridge',
    nombreBase: 'Puente de glúteo unilateral progresivo',
    zona: 'cadera',
    tipo: 'fuerza',
    grupo: 'cadera_gluteos',
    prioridad_derecha: 2,
    poseBase: 'glute-bridge-single',
    fuenteId: 'jospt-hip-knee',
    bilateral: true,
    musculosDiana: ['Glúteo mayor', 'Glúteo medio', 'Core anti-rotación'],
    objetivo: 'Igualar la fuerza de extensión de la cadera derecha respecto al lado izquierdo.',
    posicionInicial: 'Boca arriba, una rodilla apoyada y la otra pierna flexionada o extendida sin pinzar.',
    pasosBase: [
      { titulo: 'Fijación pélvica', descripcion: 'Empuja desde el talón de apoyo manteniendo ambas crestas ilíacas al mismo nivel.', flecha: 'up' },
      { titulo: 'Pausa estable', descripcion: 'Sostén 2 s arriba sin que caiga el lado libre ni se arquee la lumbar.', flecha: 'hold' },
      { titulo: 'Bajada suave', descripcion: 'Desciende en 3 s controlando el apoyo simétrico.', flecha: 'down' }
    ]
  },
  {
    key: 'fb-hamstring-towel-curl',
    nombreBase: 'Curl femoral deslizante con toalla',
    zona: 'rodilla',
    tipo: 'fuerza',
    grupo: 'piernas',
    prioridad_derecha: 2,
    poseBase: 'glute-bridge-slide',
    fuenteId: 'oarsi-oa',
    bilateral: false,
    musculosDiana: ['Isquiotibiales', 'Glúteo mayor', 'Estabilizadores posteriores de rodilla'],
    objetivo: 'Fortalecer los flexores de rodilla para proteger el LCA y amortiguar la zancada.',
    posicionInicial: 'Boca arriba sobre suelo liso, talones sobre toalla doblada y cadera elevada.',
    pasosBase: [
      { titulo: 'Extensión frenada', descripcion: 'Desliza talones adelante controlando la bajada en 3–4 s.', flecha: 'forward' },
      { titulo: 'Recogida potente', descripcion: 'Clava talones en la toalla y recoge hacia glúteos sin hundir la pelvis.', flecha: 'back' },
      { titulo: 'Control lumbar', descripcion: 'Mantén abdomen firme para no sobrecargar la espalda baja.', flecha: 'hold' }
    ]
  },
  {
    key: 'fb-standing-hip-abduction',
    nombreBase: 'Abducción de cadera de pie con control pélvico',
    zona: 'cadera',
    tipo: 'fuerza',
    grupo: 'cadera_gluteos',
    prioridad_derecha: 2,
    poseBase: 'standing-hip-abduction',
    fuenteId: 'jospt-hip-knee',
    bilateral: true,
    musculosDiana: ['Glúteo medio', 'Glúteo menor', 'Core lateral'],
    objetivo: 'Fortalecer ambos glúteos medios a la vez (el que abre y el que estabiliza el apoyo).',
    posicionInicial: 'De pie erguido con apoyo manual en silla o pared y punteras rectas al frente.',
    pasosBase: [
      { titulo: 'Pelvis horizontal', descripcion: 'Crece alto sobre la pierna de apoyo con 5° de microflexión en rodilla.', flecha: 'neutral' },
      { titulo: 'Separación limpia', descripcion: 'Abre la pierna libre 25–30° al lateral sin inclinar el tronco.', flecha: 'out' },
      { titulo: 'Vuelta lenta', descripcion: 'Regresa en 3 s resistiendo la tracción sin arrastrar el pie.', flecha: 'in' }
    ]
  },
  {
    key: 'fb-quadruped-birddog-hip',
    nombreBase: 'Cuadrupedia cruzada (Bird-Dog para cadera y core)',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'cadera_gluteos',
    prioridad_derecha: 1,
    poseBase: 'bird-dog',
    fuenteId: 'acsm-2026',
    bilateral: true,
    musculosDiana: ['Glúteo mayor', 'Transverso abdominal', 'Erectores espinales'],
    objetivo: 'Coordinar extensión pura de cadera y estabilidad de columna con almohada bajo rodillas.',
    posicionInicial: 'Cuadrupedia con almohada acolchada bajo rodillas y manos bajo hombros.',
    pasosBase: [
      { titulo: 'Espalda neutra', descripcion: 'Activa el abdomen suave manteniendo cabeza en línea con el tronco.', flecha: 'neutral' },
      { titulo: 'Extensión larga', descripcion: 'Extiende pierna atrás (hasta horizontal) y brazo opuesto al frente.', flecha: 'both' },
      { titulo: 'Retorno silencioso', descripcion: 'Sostén 3 s sin rotar la pelvis y vuelve despacio al apoyo.', flecha: 'in' }
    ]
  },
  {
    key: 'fb-quadruped-donkey-kick',
    nombreBase: 'Patada de burro en cuadrupedia protegida',
    zona: 'cadera',
    tipo: 'fuerza',
    grupo: 'cadera_gluteos',
    prioridad_derecha: 2,
    poseBase: 'quadruped-donkey-kick',
    fuenteId: 'arthritis-canada',
    bilateral: true,
    musculosDiana: ['Glúteo mayor', 'Isquiotibiales', 'Core estabilizador'],
    objetivo: 'Aislar el glúteo mayor con la rodilla doblada reduciendo la tensión en isquiotibiales.',
    posicionInicial: 'A cuatro patas sobre colchoneta y almohada bajo la rodilla derecha.',
    pasosBase: [
      { titulo: 'Rodilla a 90°', descripcion: 'Mantén la rodilla doblada y fija el abdomen para que no se arquee la espalda.', flecha: 'neutral' },
      { titulo: 'Empuje al techo', descripcion: 'Lleva la planta del pie hacia arriba apretando el glúteo sin girar la cadera.', flecha: 'up' },
      { titulo: 'Descenso controlado', descripcion: 'Baja la rodilla en 3 s sin apoyar todo el peso antes de repetir.', flecha: 'down' }
    ]
  },

  // ===================== TREN SUPERIOR Y ESPALDA (18 bases → 162) =====================
  {
    key: 'fb-trx-row-back',
    nombreBase: 'Remo en suspensión TRX para espalda',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'espalda',
    prioridad_derecha: 0,
    poseBase: 'trx-row',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Dorsal ancho', 'Romboides', 'Bíceps y core'],
    objetivo: 'Mantener masa muscular dorsal y postura erguida para caminar con hombros abiertos.',
    posicionInicial: 'Sujetando asas TRX en inclinación cómoda, cuerpo en línea firme.',
    pasosBase: [
      { titulo: 'Retracción inicial', descripcion: 'Baja hombros lejos de las orejas y activa abdomen y glúteos.', flecha: 'neutral' },
      { titulo: 'Tracción hacia costillas', descripcion: 'Lleva el pecho hacia las manos juntando omóplatos con control.', flecha: 'up' },
      { titulo: 'Extensión lenta', descripcion: 'Estira los brazos en 3 s manteniendo el cuerpo como una tabla.', flecha: 'down' }
    ]
  },
  {
    key: 'fb-band-row-seated',
    nombreBase: 'Remo horizontal con goma elástica',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'espalda',
    prioridad_derecha: 0,
    poseBase: 'seated-hip-abduction',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Romboides', 'Trapecio medio', 'Dorsal ancho'],
    objetivo: 'Fortalecer la musculatura postural de espalda sin carga en cadera ni rodilla.',
    posicionInicial: 'Sentado en silla o de pie con goma anclada al frente a altura del pecho.',
    pasosBase: [
      { titulo: 'Tronco alto', descripcion: 'Crece desde la coronilla y sujeta la goma con tensión suave.', flecha: 'neutral' },
      { titulo: 'Tirón atrás', descripcion: 'Lleva codos pegados al costado apretando la espalda media 2 s.', flecha: 'back' },
      { titulo: 'Retorno controlado', descripcion: 'Extiende brazos hacia delante en 3 s sin redondear hombros.', flecha: 'forward' }
    ]
  },
  {
    key: 'fb-dumbbell-row',
    nombreBase: 'Remo a una mano con mancuerna apoyado en silla',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'espalda',
    prioridad_derecha: 0,
    poseBase: 'hip-hinge',
    fuenteId: 'acsm-2026',
    bilateral: true,
    musculosDiana: ['Dorsal ancho', 'Romboides', 'Core anti-rotación'],
    objetivo: 'Construir fuerza unilateral de espalda corrigiendo asimetrías del tronco.',
    posicionInicial: 'De pie inclinado apoyando una mano en silla firme, mancuerna en mano contraria.',
    pasosBase: [
      { titulo: 'Espalda plana', descripcion: 'Mantén rodillas ligeramente flexionadas y columna neutra.', flecha: 'neutral' },
      { titulo: 'Remo hacia la cadera', descripcion: 'Sube la mancuerna llevando el codo hacia el bolsillo trasero.', flecha: 'up' },
      { titulo: 'Bajada lenta', descripcion: 'Desciende en 3 s sin girar el pecho hacia el suelo.', flecha: 'down' }
    ]
  },
  {
    key: 'fb-lat-pulldown-band',
    nombreBase: 'Jalón vertical con goma elástica',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'espalda',
    prioridad_derecha: 0,
    poseBase: 'seated-hip-abduction',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Dorsal ancho', 'Redondo mayor', 'Bíceps'],
    objetivo: 'Fortalecer el tirón vertical protegiendo la columna y manteniendo masa dorsal.',
    posicionInicial: 'Sentado en silla (o de pie), goma anclada en punto alto (puerta o barra).',
    pasosBase: [
      { titulo: 'Alcance alto', descripcion: 'Agarra la goma con brazos arriba y costillas suaves sin arquear lumbar.', flecha: 'neutral' },
      { titulo: 'Descenso de codos', descripcion: 'Tira de los codos hacia abajo y atrás acercando manos al pecho.', flecha: 'down' },
      { titulo: 'Subida frenada', descripcion: 'Sube despacio en 3 s controlando la tensión elástica.', flecha: 'up' }
    ]
  },
  {
    key: 'fb-face-pull-band',
    nombreBase: 'Face Pull con goma para espalda alta y postura',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'espalda',
    prioridad_derecha: 0,
    poseBase: 'pallof-press',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Deltoides posterior', 'Trapecio medio e inferior', 'Manguito rotador'],
    objetivo: 'Abrir hombros, combatir postura encorvada y reforzar el eje superior de la marcha.',
    posicionInicial: 'De pie frente a goma anclada a altura de la cara, agarre neutro.',
    pasosBase: [
      { titulo: 'Base estable', descripcion: 'Pies al ancho de hombros, abdomen suave y cuello largo.', flecha: 'neutral' },
      { titulo: 'Tirón hacia la frente', descripcion: 'Lleva manos hacia las orejas separando la goma con codos altos.', flecha: 'back' },
      { titulo: 'Pausa y retorno', descripcion: 'Mantén 2 s atrás sintiendo escápulas y vuelve en 3 s.', flecha: 'forward' }
    ]
  },
  {
    key: 'fb-scapular-retraction',
    nombreBase: 'Retracción escapular controlada con goma',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'espalda',
    prioridad_derecha: 0,
    poseBase: 'pallof-press',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Romboides', 'Trapecio medio', 'Estabilizadores cervicales'],
    objetivo: 'Reeducar el control de omóplatos para mantener pecho abierto y cabeza alineada.',
    posicionInicial: 'De pie o sentado, brazos estirados al frente sosteniendo una goma elástica.',
    pasosBase: [
      { titulo: 'Codos largos', descripcion: 'Sin doblar los codos, separa la goma llevando hombros suavemente atrás.', flecha: 'out' },
      { titulo: 'Apriete postural', descripcion: 'Junta los omóplatos como sujetando un lápiz durante 3 s.', flecha: 'hold' },
      { titulo: 'Retorno suave', descripcion: 'Vuelve al frente en 3 s sin encoger hombros hacia las orejas.', flecha: 'in' }
    ]
  },
  {
    key: 'fb-incline-pushup-wall',
    nombreBase: 'Flexiones inclinadas en pared, mesa o silla',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'pecho',
    prioridad_derecha: 0,
    poseBase: 'incline-plank',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Pectoral mayor', 'Tríceps', 'Serrato anterior y core'],
    objetivo: 'Desarrollar fuerza de empuje de tren superior y estabilidad abdominal sin riesgo lumbar.',
    posicionInicial: 'Manos apoyadas firmes en pared o mesa estable, cuerpo inclinado en tabla recta.',
    pasosBase: [
      { titulo: 'Bloque corporal', descripcion: 'Activa glúteos y abdomen; codos en diagonal a 45° (nunca abiertos a 90°).', flecha: 'neutral' },
      { titulo: 'Descenso controlado', descripcion: 'Acerca el pecho a la superficie en 3 s manteniendo cabeza alineada.', flecha: 'forward' },
      { titulo: 'Empuje firme', descripcion: 'Empuja hasta estirar brazos exhalando sin hundir la cadera.', flecha: 'back' }
    ]
  },
  {
    key: 'fb-chest-press-band',
    nombreBase: 'Press de pecho de pie con goma elástica',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'pecho',
    prioridad_derecha: 0,
    poseBase: 'pallof-press',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Pectoral mayor', 'Deltoides anterior', 'Tríceps y core'],
    objetivo: 'Mantener fuerza y masa muscular pectoral en posición erguida anti-extensión.',
    posicionInicial: 'De espaldas a goma anclada a altura del pecho, postura escalonada estable.',
    pasosBase: [
      { titulo: 'Hombros atrás', descripcion: 'Coloca manos junto al pecho con codos ligeramente bajos y tronco alto.', flecha: 'neutral' },
      { titulo: 'Empuje frontal', descripcion: 'Extiende brazos al frente venciendo la goma en 2 s.', flecha: 'forward' },
      { titulo: 'Vuelta frenada', descripcion: 'Regresa en 3 s sin dejar que la goma tire bruscamente de los hombros.', flecha: 'back' }
    ]
  },
  {
    key: 'fb-floor-press-dumbbell',
    nombreBase: 'Press de pecho en suelo (Floor Press) con mancuernas',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'pecho',
    prioridad_derecha: 0,
    poseBase: 'supine-core',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Pectoral mayor', 'Tríceps', 'Deltoides anterior'],
    objetivo: 'Entrenar fuerza pectoral protegiendo la cápsula anterior del hombro gracias al tope del suelo.',
    posicionInicial: 'Tumbado boca arriba con rodillas flexionadas, mancuernas en manos y codos a 45°.',
    pasosBase: [
      { titulo: 'Escápulas asentadas', descripcion: 'Apoya bien hombros y sacro en la colchoneta.', flecha: 'neutral' },
      { titulo: 'Empuje vertical', descripcion: 'Sube las mancuernas hacia el techo exhalando en 2 s.', flecha: 'up' },
      { titulo: 'Toque suave de codos', descripcion: 'Desciende en 3 s hasta rozar suavemente la colchoneta con tríceps.', flecha: 'down' }
    ]
  },
  {
    key: 'fb-trx-chest-press',
    nombreBase: 'Press de pecho en suspensión TRX',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'pecho',
    prioridad_derecha: 0,
    poseBase: 'incline-plank',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Pectoral mayor', 'Core completo', 'Tríceps y serrato'],
    objetivo: 'Combinar fuerza de empuje de pecho con alta activación del core y estabilidad escapular.',
    posicionInicial: 'De espaldas al anclaje TRX, asas a altura del pecho, cuerpo inclinado en bloque.',
    pasosBase: [
      { titulo: 'Correas sin roce', descripcion: 'Mantén correas ligeramente por encima de los brazos y abdomen activo.', flecha: 'neutral' },
      { titulo: 'Flexión estable', descripcion: 'Baja el pecho entre las manos en 3 s sin arquear la lumbar.', flecha: 'down' },
      { titulo: 'Empuje limpio', descripcion: 'Empuja hasta la extensión manteniendo pelvis y hombros alineados.', flecha: 'up' }
    ]
  },
  {
    key: 'fb-chest-fly-band',
    nombreBase: 'Aperturas de pecho controladas con goma',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'pecho',
    prioridad_derecha: 0,
    poseBase: 'pallof-press',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Pectoral mayor', 'Bíceps estabilizador', 'Core'],
    objetivo: 'Estimular el pectoral en arco amplio y controlado para mantenimiento muscular 50+.',
    posicionInicial: 'De espaldas a goma anclada, brazos abiertos con codos semiflexionados (15°).',
    pasosBase: [
      { titulo: 'Abrazo controlado', descripcion: 'Junta las manos delante del pecho trazando un arco suave.', flecha: 'in' },
      { titulo: 'Contracción 2 s', descripcion: 'Aprieta el pecho 2 s al centro sin encoger los trapecios.', flecha: 'hold' },
      { titulo: 'Apertura frenada', descripcion: 'Abre despacio en 3 s parando en línea con los hombros.', flecha: 'out' }
    ]
  },
  {
    key: 'fb-shoulder-press-safe',
    nombreBase: 'Press de hombros controlado (mancuernas o goma)',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'hombros',
    prioridad_derecha: 0,
    poseBase: 'seated-hip-abduction',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Deltoides anterior y medio', 'Tríceps', 'Trapecio superior e inferior'],
    objetivo: 'Fortalecer hombros en plano escapular seguro (codos ligeramente adelantados 30°).',
    posicionInicial: 'Sentado erguido en silla (o de pie), mancuernas o goma a altura de hombros.',
    pasosBase: [
      { titulo: 'Plano escapular', descripcion: 'Adelanta los codos 30° y activa abdomen para no arquear la espalda.', flecha: 'neutral' },
      { titulo: 'Elevación limpia', descripcion: 'Empuja hacia arriba exhalando sin chocar las cargas ni encoger cuello.', flecha: 'up' },
      { titulo: 'Descenso en 3 s', descripcion: 'Baja despacio hasta la línea de las orejas/hombros.', flecha: 'down' }
    ]
  },
  {
    key: 'fb-lateral-raises',
    nombreBase: 'Elevaciones laterales de hombro controladas',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'hombros',
    prioridad_derecha: 0,
    poseBase: 'standing-hip-abduction',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Deltoides medio', 'Supraespinoso', 'Trapecio'],
    objetivo: 'Mantener fuerza y tono lateral de hombros protegiendo el espacio subacromial.',
    posicionInicial: 'De pie o sentado, cargas ligeras o goma pisada, codos ligeramente doblados.',
    pasosBase: [
      { titulo: 'Plano 20° adelante', descripcion: 'Eleva brazos al lateral ligeramente adelantados hasta 80–90° máximo.', flecha: 'up' },
      { titulo: 'Pausa sin impulso', descripcion: 'Sostén 1–2 s a altura del hombro manteniendo cuello relajado.', flecha: 'hold' },
      { titulo: 'Bajada lenta', descripcion: 'Desciende en 3 s frenando la gravedad sin balancear el torso.', flecha: 'down' }
    ]
  },
  {
    key: 'fb-ytw-scapular',
    nombreBase: 'Secuencia postural Y-T-W para hombros y espalda alta',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'hombros',
    prioridad_derecha: 0,
    poseBase: 'hip-hinge',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Trapecio inferior y medio', 'Deltoides posterior', 'Manguito rotador'],
    objetivo: 'Blindar la salud del hombro y sostener una postura erguida al caminar.',
    posicionInicial: 'Inclinado en ligera bisagra de cadera (o en TRX/boca abajo), pulgares arriba.',
    pasosBase: [
      { titulo: 'Letra Y', descripcion: 'Eleva brazos en diagonal alta (Y) manteniendo hombros lejos de orejas.', flecha: 'up' },
      { titulo: 'Letra T', descripcion: 'Abre brazos en cruz lateral (T) juntando suavemente omóplatos.', flecha: 'out' },
      { titulo: 'Letra W', descripcion: 'Flexiona codos rotando hacia fuera (W) y desciende con control.', flecha: 'back' }
    ]
  },
  {
    key: 'fb-shoulder-ext-rot',
    nombreBase: 'Rotación externa de hombro con goma (manguito rotador)',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'hombros',
    prioridad_derecha: 0,
    poseBase: 'pallof-press',
    fuenteId: 'acsm-2026',
    bilateral: true,
    musculosDiana: ['Infraespinoso', 'Redondo menor', 'Estabilizadores escapulares'],
    objetivo: 'Prevenir molestias de hombro a partir de los 50 años fortaleciendo rotadores externos.',
    posicionInicial: 'De pie de lado a goma anclada a altura del codo, toalla pequeña doblada entre codo y costillas.',
    pasosBase: [
      { titulo: 'Codo a 90° pegado', descripcion: 'Sujeta la toalla con el codo junto al costado para evitar trampas.', flecha: 'neutral' },
      { titulo: 'Giro externo', descripcion: 'Abre el antebrazo hacia fuera venciendo la goma en 2 s.', flecha: 'out' },
      { titulo: 'Retorno controlado', descripcion: 'Vuelve despacio hacia el abdomen en 3 s manteniendo hombro atrás.', flecha: 'in' }
    ]
  },
  {
    key: 'fb-front-scaption-raise',
    nombreBase: 'Elevación escapular en plano 30° (Scaption) para hombros',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'hombros',
    prioridad_derecha: 0,
    poseBase: 'standing-hip-abduction',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Deltoides anterior y medio', 'Supraespinoso', 'Serrato anterior'],
    objetivo: 'Fortalecer la elevación de hombro en el plano fisiológico más seguro y libre de pinzamiento.',
    posicionInicial: 'De pie erguido, pulgares apuntando arriba con mancuernas ligeras o goma.',
    pasosBase: [
      { titulo: 'Ángulo escapular', descripcion: 'Eleva los brazos en diagonal 30° adelante hasta la altura de los ojos.', flecha: 'up' },
      { titulo: 'Control cervical', descripcion: 'Mantén los hombros bajos y abdomen conectado 1 s arriba.', flecha: 'hold' },
      { titulo: 'Bajada lenta', descripcion: 'Desciende en 3 s sin balancear el torso.', flecha: 'down' }
    ]
  },
  {
    key: 'fb-biceps-curl',
    nombreBase: 'Curl de bíceps con goma, mancuerna o TRX',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'brazos',
    prioridad_derecha: 0,
    poseBase: 'standing-hip-ext',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Bíceps braquial', 'Braquial anterior', 'Antebrazos'],
    objetivo: 'Mantener fuerza funcional de tracción y agarre para actividades diarias.',
    posicionInicial: 'De pie erguido o sentado en silla, codos estables a los lados del tronco.',
    pasosBase: [
      { titulo: 'Codos fijos', descripcion: 'Mantén hombros atrás y abdomen activo sin balancear la espalda.', flecha: 'neutral' },
      { titulo: 'Flexión controlada', descripcion: 'Sube manos hacia hombros en 2 s sintiendo contracción limpia.', flecha: 'up' },
      { titulo: 'Excéntrico lento', descripcion: 'Estira los brazos en 3 s hasta extensión casi completa.', flecha: 'down' }
    ]
  },
  {
    key: 'fb-triceps-extension',
    nombreBase: 'Extensión de tríceps con goma o TRX',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'brazos',
    prioridad_derecha: 0,
    poseBase: 'pallof-press',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Tríceps braquial', 'Ancóneo', 'Core estabilizador'],
    objetivo: 'Fortalecer la parte posterior del brazo clave para levantarse y empujar con estabilidad.',
    posicionInicial: 'De pie frente a goma anclada arriba (o en TRX), codos pegados al cuerpo a 90°.',
    pasosBase: [
      { titulo: 'Bloqueo de codos', descripcion: 'Fija los codos junto a las costillas con pecho erguido.', flecha: 'neutral' },
      { titulo: 'Extensión completa', descripcion: 'Empuja hacia abajo hasta estirar brazos manteniendo 1–2 s.', flecha: 'down' },
      { titulo: 'Subida controlada', descripcion: 'Regresa a 90° en 3 s sin despegar los codos del tronco.', flecha: 'up' }
    ]
  },
  {
    key: 'fb-hammer-curl-grip',
    nombreBase: 'Curl martillo y fortalecimiento de antebrazo/agarre',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'brazos',
    prioridad_derecha: 0,
    poseBase: 'standing-hip-ext',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Braquiorradial', 'Bíceps braquial', 'Flexores de muñeca y agarre'],
    objetivo: 'Mejorar la fuerza de agarre (marcador clave de longevidad funcional) y salud del codo.',
    posicionInicial: 'De pie o sentado, pulgares apuntando arriba sujetando mancuernas o goma.',
    pasosBase: [
      { titulo: 'Muñeca neutra', descripcion: 'Mantén muñecas firmes en línea con antebrazos durante todo el recorrido.', flecha: 'neutral' },
      { titulo: 'Subida en martillo', descripcion: 'Eleva las manos hacia hombros en 2 s apretando firme el agarre.', flecha: 'up' },
      { titulo: 'Descenso frenado', descripcion: 'Baja en 3 s manteniendo postura vertical estable.', flecha: 'down' }
    ]
  },

  {
    key: 'fb-trx-biceps-curl',
    nombreBase: 'Curl de bíceps en suspensión TRX con control de core',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'brazos',
    prioridad_derecha: 0,
    poseBase: 'trx-row',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Bíceps braquial', 'Braquial', 'Core completo'],
    objetivo: 'Fortalecer brazos integrando estabilidad pélvica y glútea en tabla inclinada.',
    posicionInicial: 'Frente al TRX, palmas hacia arriba, codos altos y cuerpo recto inclinado.',
    pasosBase: [
      { titulo: 'Codos estables', descripcion: 'Mantén los codos a la altura de los hombros sin dejarlos caer.', flecha: 'neutral' },
      { titulo: 'Flexión hacia sienes', descripcion: 'Acerca las manos hacia las sienes manteniendo glúteos firmes.', flecha: 'up' },
      { titulo: 'Retorno controlado', descripcion: 'Estira brazos en 3 s manteniendo tensión constante en el TRX.', flecha: 'down' }
    ]
  },
  {
    key: 'fb-triceps-kickback-band',
    nombreBase: 'Patada de tríceps controlada con goma o mancuerna',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'brazos',
    prioridad_derecha: 0,
    poseBase: 'hip-hinge',
    fuenteId: 'acsm-2026',
    bilateral: true,
    musculosDiana: ['Tríceps braquial', 'Deltoides posterior', 'Core'],
    objetivo: 'Aislar la extensión de codo protegiendo hombro y espalda con apoyo en silla.',
    posicionInicial: 'Ligeramente inclinado con mano libre apoyada en silla, codo de trabajo pegado al costado.',
    pasosBase: [
      { titulo: 'Codo anclado', descripcion: 'Fija el brazo superior paralelo al tronco con espalda neutra.', flecha: 'neutral' },
      { titulo: 'Extensión trasera', descripcion: 'Estira el antebrazo hacia atrás en 2 s apretando tríceps 1 s.', flecha: 'back' },
      { titulo: 'Flexión frenada', descripcion: 'Vuelve a 90° en 3 s sin balancear el hombro.', flecha: 'forward' }
    ]
  },

  // ===================== CORE Y ESTABILIDAD (8 bases → 72) =====================
  {
    key: 'fb-forearm-plank-knees',
    nombreBase: 'Plancha frontal en rodillas o antebrazos',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'abdomen_core',
    prioridad_derecha: 1,
    poseBase: 'incline-plank',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Transverso del abdomen', 'Recto abdominal', 'Glúteo mayor'],
    objetivo: 'Desarrollar resistencia anti-extensión lumbar con almohada protectora bajo rodillas.',
    posicionInicial: 'Antebrazos apoyados bajo hombros, rodillas sobre cojín (o pies apoyados en Fase 3).',
    pasosBase: [
      { titulo: 'Línea hombro-cadera', descripcion: 'Aprieta suave glúteos y abdomen evitando que la cadera se hunda.', flecha: 'neutral' },
      { titulo: 'Sostén respirado', descripcion: 'Respira continuo por la nariz manteniendo 25–45 s de calidad.', flecha: 'hold' },
      { titulo: 'Salida controlada', descripcion: 'Apoya rodillas suavemente antes de perder la alineación lumbar.', flecha: 'down' }
    ]
  },
  {
    key: 'fb-side-plank-pro',
    nombreBase: 'Plancha lateral progresiva para cadena oblicua',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'abdomen_core',
    prioridad_derecha: 2,
    poseBase: 'side-plank',
    fuenteId: 'jospt-hip-knee',
    bilateral: true,
    musculosDiana: ['Oblicuos', 'Glúteo medio inferior', 'Cuadrado lumbar'],
    objetivo: 'Fortalecer toda la faja lateral que impide el balanceo del tronco al caminar.',
    posicionInicial: 'De lado sobre antebrazo, rodillas dobladas 90° sobre cojín o piernas extendidas.',
    pasosBase: [
      { titulo: 'Elevación lateral', descripcion: 'Despega la pelvis formando línea recta de hombro a rodillas/tobillos.', flecha: 'up' },
      { titulo: 'Cuello largo', descripcion: 'Empuja el suelo con el antebrazo alejando el hombro de la oreja.', flecha: 'hold' },
      { titulo: 'Descenso lento', descripcion: 'Baja la cadera suavemente al completar el tiempo.', flecha: 'down' }
    ]
  },
  {
    key: 'fb-deadbug-pro',
    nombreBase: 'Dead Bug progresivo con control lumbopélvico',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'abdomen_core',
    prioridad_derecha: 1,
    poseBase: 'dead-bug',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Transverso del abdomen', 'Oblicuos', 'Flexores profundos de cadera'],
    objetivo: 'Entrenar la disociación cadera-lumbar sin pinzamiento inguinal.',
    posicionInicial: 'Boca arriba, lumbar neutra, brazos al techo y piernas en apoyo o en mesa 90°.',
    pasosBase: [
      { titulo: 'Exhalación de anclaje', descripcion: 'Conecta costillas y pelvis exhalando suavemente antes de mover.', flecha: 'neutral' },
      { titulo: 'Extensión cruzada', descripcion: 'Extiende brazo y pierna opuestos solo hasta donde la lumbar siga inmóvil.', flecha: 'both' },
      { titulo: 'Regreso al centro', descripcion: 'Vuelve inhalando y cambia de diagonal con precisión.', flecha: 'in' }
    ]
  },
  {
    key: 'fb-pallof-press-pro',
    nombreBase: 'Pallof Press anti-rotación con goma',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'abdomen_core',
    prioridad_derecha: 1,
    poseBase: 'pallof-press',
    fuenteId: 'acsm-2026',
    bilateral: true,
    musculosDiana: ['Oblicuos internos y externos', 'Transverso abdominal', 'Glúteo medio'],
    objetivo: 'Blindar el tronco frente a torsiones laterales durante la marcha y los giros.',
    posicionInicial: 'De pie de lado a goma anclada a altura del esternón, rodillas desbloqueadas.',
    pasosBase: [
      { titulo: 'Tensión lateral', descripcion: 'Da un paso lateral hasta notar tracción firme y centra manos en el pecho.', flecha: 'neutral' },
      { titulo: 'Empuje recto', descripcion: 'Extiende brazos hacia delante evitando que la goma rote tus hombros.', flecha: 'forward' },
      { titulo: 'Pausa 3 s', descripcion: 'Respira calmado con brazos extendidos y regresa al pecho.', flecha: 'back' }
    ]
  },
  {
    key: 'fb-birddog-core-pro',
    nombreBase: 'Bird-Dog con pausa isométrica y control pélvico',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'abdomen_core',
    prioridad_derecha: 1,
    poseBase: 'bird-dog',
    fuenteId: 'acsm-2026',
    bilateral: true,
    musculosDiana: ['Multífidos', 'Transverso abdominal', 'Glúteo mayor'],
    objetivo: 'Estabilizar la columna durante patrones cruzados simétricos a la locomoción.',
    posicionInicial: 'Cuadrupedia con almohada bajo rodillas, columna larga y mirada al suelo.',
    pasosBase: [
      { titulo: 'Alargamiento axial', descripcion: 'Extiende talón atrás y mano opuesta al frente buscando longitud, no altura.', flecha: 'both' },
      { titulo: 'Pausa inmóvil', descripcion: 'Mantén 3 s con pelvis completamente plana.', flecha: 'hold' },
      { titulo: 'Cambio limpio', descripcion: 'Apoya con suavidad y repite en el lado contrario.', flecha: 'in' }
    ]
  },
  {
    key: 'fb-diaphragmatic-core',
    nombreBase: 'Respiración diafragmática 360° y suelo pélvico',
    zona: 'core',
    tipo: 'equilibrio',
    grupo: 'abdomen_core',
    prioridad_derecha: 1,
    poseBase: 'supine-core',
    fuenteId: 'kenhub-gait',
    bilateral: false,
    musculosDiana: ['Diafragma', 'Transverso del abdomen', 'Suelo pélvico'],
    objetivo: 'Coordinar respiración, presión intraabdominal y relajación pélvica.',
    posicionInicial: 'Boca arriba con rodillas apoyadas o sentado erguido, manos en costillas bajas.',
    pasosBase: [
      { titulo: 'Inhalación expansiva', descripcion: 'Inhala nasal 4 s sintiendo cómo las costillas se abren a los lados.', flecha: 'out' },
      { titulo: 'Exhalación con faja', descripcion: 'Exhala largo 6 s activando suavemente transverso y suelo pélvico.', flecha: 'in' },
      { titulo: 'Descarga cervical', descripcion: 'Relaja cuello, mandíbula y hombros en cada ciclo.', flecha: 'neutral' }
    ]
  },
  {
    key: 'fb-trunk-rotation-band',
    nombreBase: 'Rotación controlada de tronco con goma (Woodchop suave)',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'abdomen_core',
    prioridad_derecha: 1,
    poseBase: 'pallof-press',
    fuenteId: 'acsm-2026',
    bilateral: true,
    musculosDiana: ['Oblicuos', 'Serrato', 'Glúteos estabilizadores'],
    objetivo: 'Entrenar la rotación torácica controlada manteniendo rodillas y pies firmes.',
    posicionInicial: 'De pie o sentado con goma anclada lateralmente, manos juntas al frente.',
    pasosBase: [
      { titulo: 'Pelvis estable', descripcion: 'Mantén rodillas alineadas al frente y peso repartido 50/50.', flecha: 'neutral' },
      { titulo: 'Giro torácico', descripcion: 'Rota pecho y brazos en bloque unos 45° venciendo la goma en 2 s.', flecha: 'rotate' },
      { titulo: 'Frenado lento', descripcion: 'Regresa al punto inicial en 3 s sin tirones lumbares.', flecha: 'in' }
    ]
  },
  {
    key: 'fb-controlled-leg-lower',
    nombreBase: 'Descenso controlado de pierna boca arriba (Leg Lowering)',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'abdomen_core',
    prioridad_derecha: 1,
    poseBase: 'supine-slr',
    fuenteId: 'jospt-hip-knee',
    bilateral: true,
    musculosDiana: ['Transverso abdominal', 'Recto abdominal', 'Psoas excéntrico'],
    objetivo: 'Controlar el peso de la pierna desde el abdomen protegiendo la ingle y la lumbar.',
    posicionInicial: 'Boca arriba, una rodilla doblada en el suelo y la otra elevada con ligera flexión.',
    pasosBase: [
      { titulo: 'Anclaje suave', descripcion: 'Exhala conectando abdomen antes de iniciar el descenso.', flecha: 'neutral' },
      { titulo: 'Bajada lenta', descripcion: 'Desciende la pierna en 3–4 s parando justo antes de arquear la espalda.', flecha: 'down' },
      { titulo: 'Subida limpia', descripcion: 'Regresa arriba sin chasquido ni pinzamiento en cadera derecha.', flecha: 'up' }
    ]
  },

  // ===================== EQUILIBRIO, PROPIOCEPCIÓN Y MARCHA (6 bases → 54) =====================
  {
    key: 'fb-single-leg-eyes',
    nombreBase: 'Apoyo unipodal (ojos abiertos y progresión ojos cerrados)',
    zona: 'marcha',
    tipo: 'equilibrio',
    grupo: 'pantorrillas_pie',
    prioridad_derecha: 2,
    poseBase: 'single-leg-balance',
    fuenteId: 'teachmeanatomy-gait',
    bilateral: true,
    musculosDiana: ['Glúteo medio', 'Tibial posterior y peroneos', 'Musculatura intrínseca del pie'],
    objetivo: 'Potenciar la propiocepción de tobillo, rodilla y cadera derecha en fase de apoyo medio.',
    posicionInicial: 'De pie descalzo junto a pared o silla firme, mirada horizontal.',
    pasosBase: [
      { titulo: 'Trípode activo', descripcion: 'Apoya talón, base del 1.er y 5.º dedo con 5° de microflexión de rodilla.', flecha: 'neutral' },
      { titulo: 'Estabilidad pélvica', descripcion: 'Despega el pie contrario manteniendo pelvis completamente nivelada.', flecha: 'hold' },
      { titulo: 'Desafío sensorial', descripcion: 'En Fase 2–3 reduce apoyo manual o cierra ojos 5–10 s cerca de la pared.', flecha: 'up' }
    ]
  },
  {
    key: 'fb-unstable-cushion-balance',
    nombreBase: 'Equilibrio propioceptivo sobre cojín inestable',
    zona: 'marcha',
    tipo: 'equilibrio',
    grupo: 'pantorrillas_pie',
    prioridad_derecha: 2,
    poseBase: 'single-leg-balance',
    fuenteId: 'oarsi-oa',
    bilateral: true,
    musculosDiana: ['Estabilizadores de tobillo', 'Cuádriceps (VMO)', 'Glúteo medio'],
    objetivo: 'Entrenar respuestas reflejas rápidas en tobillo y rodilla para terrenos irregulares.',
    posicionInicial: 'De pie sobre cojín firme o esterilla doblada junto a un punto de apoyo seguro.',
    pasosBase: [
      { titulo: 'Centrado de rodilla', descripcion: 'Mantén rodilla alineada con el pie evitando oscilaciones hacia dentro.', flecha: 'neutral' },
      { titulo: 'Micro-ajustes finos', descripcion: 'Sostén 20–30 s respirando sereno mientras el tobillo estabiliza.', flecha: 'hold' },
      { titulo: 'Descenso seguro', descripcion: 'Baja con control del cojín antes de cambiar de lado.', flecha: 'down' }
    ]
  },
  {
    key: 'fb-tandem-retro-walk',
    nombreBase: 'Marcha en tándem, lateral y hacia atrás controlada',
    zona: 'marcha',
    tipo: 'equilibrio',
    grupo: 'pantorrillas_pie',
    prioridad_derecha: 2,
    poseBase: 'gait-walk',
    fuenteId: 'teachmeanatomy-gait',
    bilateral: false,
    musculosDiana: ['Glúteo medio', 'Tibial anterior', 'Gemelos y core'],
    objetivo: 'Automatizar el equilibrio dinámico en los tres sentidos de desplazamiento.',
    posicionInicial: 'En pasillo despejado paralelo a una pared, cabeza erguida mirando al horizonte.',
    pasosBase: [
      { titulo: 'Pasos cortos', descripcion: 'Coloca talón delante de puntera (o desplaza lateral/atrás) con ritmo suave.', flecha: 'forward' },
      { titulo: 'Transición silenciosa', descripcion: 'Rueda suavemente el apoyo evitando pisadas bruscas.', flecha: 'both' },
      { titulo: 'Simetría bilateral', descripcion: 'Iguala el tiempo de apoyo sobre pierna derecha e izquierda.', flecha: 'neutral' }
    ]
  },
  {
    key: 'fb-obstacle-step-gait',
    nombreBase: 'Caminata con obstáculos bajos y control de oscilación',
    zona: 'marcha',
    tipo: 'equilibrio',
    grupo: 'pantorrillas_pie',
    prioridad_derecha: 2,
    poseBase: 'gait-walk',
    fuenteId: 'teachmeanatomy-gait',
    bilateral: false,
    musculosDiana: ['Tibial anterior', 'Psoas-ilíaco', 'Glúteo medio de apoyo'],
    objetivo: 'Entrenar la fase de oscilación despejando el pie del suelo sin girar la cadera hacia fuera.',
    posicionInicial: 'De pie frente a 2–3 libros o toallas enrolladas separados por pasos cortos.',
    pasosBase: [
      { titulo: 'Despegue de puntera', descripcion: 'Eleva rodilla y punta del pie recto al frente sobre el obstáculo.', flecha: 'up' },
      { titulo: 'Contacto suave', descripcion: 'Aterriza de talón a punta con paso corto debajo de tu cadera.', flecha: 'forward' },
      { titulo: 'Pelvis tranquila', descripcion: 'Evita inclinar los hombros hacia los lados al pasar cada marca.', flecha: 'neutral' }
    ]
  },
  {
    key: 'fb-tibialis-anterior-pro',
    nombreBase: 'Fortalecimiento específico de tibial anterior (pared y goma)',
    zona: 'marcha',
    tipo: 'fuerza',
    grupo: 'pantorrillas_pie',
    prioridad_derecha: 1,
    poseBase: 'wall-tibialis',
    fuenteId: 'kenhub-gait',
    bilateral: false,
    musculosDiana: ['Tibial anterior', 'Extensores de dedos'],
    objetivo: 'Amortiguar el contacto inicial del talón y eliminar el golpe fuerte al caminar.',
    posicionInicial: 'Espalda apoyada en pared con pies 25 cm al frente (o sentado con goma en empeine).',
    pasosBase: [
      { titulo: 'Dorsiflexión alta', descripcion: 'Sube las punteras al máximo hacia las espinillas en 2 s.', flecha: 'up' },
      { titulo: 'Pausa isométrica', descripcion: 'Mantén 2 s arriba sintiendo el trabajo limpio anterior de la tibia.', flecha: 'hold' },
      { titulo: 'Frenado excéntrico', descripcion: 'Baja la planta lentamente en 3–4 s sin golpear el suelo.', flecha: 'down' }
    ]
  },
  {
    key: 'fb-short-foot-arch',
    nombreBase: 'Ejercicio de Pie Corto (Short Foot · activación del arco plantar)',
    zona: 'marcha',
    tipo: 'equilibrio',
    grupo: 'pantorrillas_pie',
    prioridad_derecha: 2,
    poseBase: 'gait-heel-toe',
    fuenteId: 'teachmeanatomy-gait',
    bilateral: true,
    musculosDiana: ['Musculatura intrínseca plantar', 'Tibial posterior', 'Abductor del hallux'],
    objetivo: 'Activar el arco interno del pie descalzo para alinear tobillo y rodilla derecha.',
    posicionInicial: 'Sentado en silla (Fase 1) o de pie descalzo (Fase 2–3) con pie plano en el suelo.',
    pasosBase: [
      { titulo: 'Dedos relajados', descripcion: 'Mantén los dedos largos sobre el suelo (sin encogerlos en garra).', flecha: 'neutral' },
      { titulo: 'Acortar el pie', descripcion: 'Acerca suavemente la base del dedo gordo hacia el talón elevando el arco.', flecha: 'up' },
      { titulo: 'Sostén 5 s', descripcion: 'Mantén la bóveda activa 5 s respirando normal y relaja suave.', flecha: 'hold' }
    ]
  },

  // ===================== MOVILIDAD Y ESTIRAMIENTOS DE TODO EL CUERPO (4 bases → 36) =====================
  {
    key: 'fb-thoracic-open-book',
    nombreBase: 'Movilidad torácica (Libro abierto y gato-camello)',
    zona: 'core',
    tipo: 'movilidad',
    grupo: 'movilidad_cardio',
    prioridad_derecha: 0,
    poseBase: 'side-clamshell',
    fuenteId: 'acsm-2026',
    bilateral: true,
    musculosDiana: ['Columna torácica', 'Pectoral', 'Oblicuos y espalda media'],
    objetivo: 'Mejorar la rotación torácica que permite el braceo natural y descarga la lumbar y caderas.',
    posicionInicial: 'Tumbado de lado con rodillas flexionadas sobre cojín y brazos extendidos al frente.',
    pasosBase: [
      { titulo: 'Rodillas fijas', descripcion: 'Mantén las rodillas juntas apoyadas para aislar el movimiento en la espalda alta.', flecha: 'neutral' },
      { titulo: 'Apertura torácica', descripcion: 'Abre el brazo superior hacia atrás siguiendo la mano con la mirada mientras exhalas.', flecha: 'rotate' },
      { titulo: 'Cierre lento', descripcion: 'Vuelve despacio inhalando y repite sin forzar el hombro.', flecha: 'in' }
    ]
  },
  {
    key: 'fb-doorway-chest-shoulder',
    nombreBase: 'Apertura de pecho y movilidad de hombros en pared/puerta',
    zona: 'core',
    tipo: 'estiramiento',
    grupo: 'movilidad_cardio',
    prioridad_derecha: 0,
    poseBase: 'standing-tfl-stretch',
    fuenteId: 'acsm-2026',
    bilateral: true,
    musculosDiana: ['Pectoral mayor y menor', 'Deltoides anterior', 'Cápsula anterior de hombro'],
    objetivo: 'Abrir la caja torácica para sostener el eje de cabeza alto al caminar.',
    posicionInicial: 'De pie en el marco de una puerta o esquina con antebrazo apoyado a 90°.',
    pasosBase: [
      { titulo: 'Paso suave', descripcion: 'Adelanta suavemente el pecho manteniendo costillas neutras.', flecha: 'forward' },
      { titulo: 'Respiración profunda', descripcion: 'Sostén 30 s sintiendo apertura limpia en pecho sin pellizco de hombro.', flecha: 'hold' },
      { titulo: 'Retorno amable', descripcion: 'Retrocede despacio y cambia de lado.', flecha: 'back' }
    ]
  },
  {
    key: 'fb-calf-soleus-wall-stretch',
    nombreBase: 'Estiramiento de gemelo y sóleo en pared (dorsiflexión)',
    zona: 'marcha',
    tipo: 'estiramiento',
    grupo: 'movilidad_cardio',
    prioridad_derecha: 1,
    poseBase: 'wall-tibialis',
    fuenteId: 'teachmeanatomy-gait',
    bilateral: true,
    musculosDiana: ['Gastrocnemio', 'Sóleo', 'Tendón de Aquiles'],
    objetivo: 'Ganar flexibilidad de tobillo necesaria para un apoyo medio y despegue de talón sin compensación.',
    posicionInicial: 'De pie manos en pared, pierna atrasada con talón firme en el suelo y puntera recta.',
    pasosBase: [
      { titulo: 'Gemelo (rodilla estirada)', descripcion: 'Inclina suavemente la pelvis adelante sin levantar el talón trasero.', flecha: 'forward' },
      { titulo: 'Sóleo (rodilla flexionada)', descripcion: 'Dobla ligeramente la rodilla trasera manteniendo el talón pegado.', flecha: 'down' },
      { titulo: 'Sostén respirado', descripcion: 'Mantén 30 s por lado sin rebotar.', flecha: 'hold' }
    ]
  },
  {
    key: 'fb-full-chain-mobility',
    nombreBase: 'Secuencia fluida de movilidad global (cadera, isquios y espalda)',
    zona: 'cadera',
    tipo: 'movilidad',
    grupo: 'movilidad_cardio',
    prioridad_derecha: 1,
    poseBase: 'hip-hinge',
    fuenteId: 'oarsi-oa',
    bilateral: false,
    musculosDiana: ['Cadena posterior', 'Caderas', 'Columna torácica y hombros'],
    objetivo: 'Mantener elasticidad global del cuerpo tras días de trabajo sentado o caminatas.',
    posicionInicial: 'De pie en espacio libre junto a silla de apoyo.',
    pasosBase: [
      { titulo: 'Alargamiento arriba', descripcion: 'Inhala elevando brazos suave buscando crecer desde la coronilla.', flecha: 'up' },
      { titulo: 'Bisagra suave a silla', descripcion: 'Exhala llevando caderas atrás y manos al respaldo estirando isquios y espalda.', flecha: 'back' },
      { titulo: 'Retorno fluido', descripcion: 'Flexiona rodillas suavemente y sube vértebra a vértebra.', flecha: 'up' }
    ]
  },

  // ===================== CARDIO DE BAJO IMPACTO Y POTENCIA LIGERA (4 bases → 36) =====================
  {
    key: 'fb-low-impact-walk-intervals',
    nombreBase: 'Intervalos de caminata consciente de bajo impacto',
    zona: 'marcha',
    tipo: 'equilibrio',
    grupo: 'movilidad_cardio',
    prioridad_derecha: 1,
    poseBase: 'gait-walk',
    fuenteId: 'oarsi-oa',
    bilateral: false,
    musculosDiana: ['Sistema cardiovascular', 'Glúteo medio', 'Gemelos y tibial anterior'],
    objetivo: 'Mejorar capacidad aeróbica y lubricación articular alternando ritmo suave y vivo con pasos cortos.',
    posicionInicial: 'Calzado cómodo en terreno llano, eje de cabeza alto y braceo natural.',
    pasosBase: [
      { titulo: 'Ritmo base suave', descripcion: 'Camina 60 s a ritmo cómodo enfocándote en transición talón-punta.', flecha: 'forward' },
      { titulo: 'Bloque vivo paso corto', descripcion: 'Aumenta la cadencia 30 s dando pasos más cortos y ligeros (sin impacto brusco).', flecha: 'both' },
      { titulo: 'Recuperación activa', descripcion: 'Vuelve al ritmo cómodo vigilando que el EVA se mantenga ≤ 3.', flecha: 'neutral' }
    ]
  },
  {
    key: 'fb-low-impact-bike-spin',
    nombreBase: 'Pedaleo suave de bajo impacto (bicicleta estática o en suelo)',
    zona: 'rodilla',
    tipo: 'movilidad',
    grupo: 'movilidad_cardio',
    prioridad_derecha: 1,
    poseBase: 'supine-heel-slide',
    fuenteId: 'oarsi-oa',
    bilateral: false,
    musculosDiana: ['Cuádriceps', 'Isquiotibiales', 'Sistema cardiorrespiratorio'],
    objetivo: 'Movilizar cíclicamente cadera y rodilla derechas con mínima carga compresiva.',
    posicionInicial: 'Bicicleta con sillín bien ajustado (casi extensión de rodilla abajo) o bicicleta aérea suave.',
    pasosBase: [
      { titulo: 'Cadencia fluida', descripcion: 'Pedalea a resistencia baja-moderada (65–80 rpm) manteniendo rodillas alineadas.', flecha: 'rotate' },
      { titulo: 'Control sin dolor', descripcion: 'Evita resistencia pesada que sobrecargue la rótula derecha.', flecha: 'hold' },
      { titulo: 'Enfriamiento', descripcion: 'Termina con 60 s muy suaves para descargar piernas.', flecha: 'neutral' }
    ]
  },
  {
    key: 'fb-rhythmic-band-rowing',
    nombreBase: 'Cardio-remo rítmico con goma o ergómetro (bajo impacto)',
    zona: 'core',
    tipo: 'fuerza',
    grupo: 'movilidad_cardio',
    prioridad_derecha: 0,
    poseBase: 'seated-hip-abduction',
    fuenteId: 'acsm-2026',
    bilateral: false,
    musculosDiana: ['Espalda completa', 'Core', 'Piernas y capacidad aeróbica'],
    objetivo: 'Elevar pulsaciones de forma segura sin impacto articular en cadera ni rodilla.',
    posicionInicial: 'Sentado erguido en silla o ergómetro sujetando goma elástica o maneral.',
    pasosBase: [
      { titulo: 'Secuencia limpia', descripcion: 'Empuja suave con pies/tronco erguido y tira de codos atrás.', flecha: 'back' },
      { titulo: 'Ritmo constante', descripcion: 'Mantén 40–60 s continuos a esfuerzo RPE 6–7 con respiración rítmica.', flecha: 'both' },
      { titulo: 'Retorno relajado', descripcion: 'Extiende brazos primero manteniendo la columna neutra.', flecha: 'forward' }
    ]
  },
  {
    key: 'fb-light-power-steps',
    nombreBase: 'Potencia ligera controlada (subida rápida · bajada lenta · solo EVA ≤ 3)',
    zona: 'marcha',
    tipo: 'fuerza',
    grupo: 'movilidad_cardio',
    prioridad_derecha: 1,
    poseBase: 'calf-raise',
    fuenteId: 'acsm-2026',
    potenciaLigera: true,
    bilateral: false,
    musculosDiana: ['Fibras rápidas de glúteos', 'Cuádriceps', 'Gemelos y reactividad'],
    objetivo: 'Preservar potencia muscular y reflejos protectores (ACSM 50+) con subida ágil y frenado en 3 s.',
    posicionInicial: 'De pie en suelo firme junto a apoyo; usar solo en Fase 2–3 cuando el EVA semanal sea ≤ 3.',
    pasosBase: [
      { titulo: 'Fase concéntrica ágil (1 s)', descripcion: 'Realiza una extensión rápida de cadera/sentadilla o pasos rápidos sin salto brusco.', flecha: 'up' },
      { titulo: 'Estabilización limpia', descripcion: 'Absorbe suave manteniendo rodilla derecha alineada con el 2.º dedo.', flecha: 'hold' },
      { titulo: 'Bajada lenta controlada (3 s)', descripcion: 'Regresa despacio en 3 s priorizando control articular absoluto.', flecha: 'down' }
    ]
  }
];

const EXPANSION_VARIANTS = [
  {
    suffix: 'f1-casa-rpe6',
    etiqueta: 'Base controlada · RPE 6',
    fase: 1,
    nivel: 'Básico',
    material: 'Peso corporal',
    series: 2,
    repeticiones: 10,
    tiempoSegundos: 38,
    modoTiempo: false,
    descansoSegundos: 35,
    rpe: 'RPE 6/10',
    tempo: { subir: 2, mantener: 1, bajar: 3, etiqueta: 'Subir 2 s · Pausa 1 s · Bajar 3 s (RPE 6)' }
  },
  {
    suffix: 'f1-silla-apoyo',
    etiqueta: 'Con soporte en silla o pared',
    fase: 1,
    nivel: 'Básico',
    material: 'Silla / Pared',
    series: 2,
    repeticiones: 10,
    tiempoSegundos: 40,
    modoTiempo: false,
    descansoSegundos: 35,
    rpe: 'RPE 6/10',
    tempo: { subir: 2, mantener: 2, bajar: 3, etiqueta: 'Subir 2 s · Mantener 2 s · Bajar 3 s' }
  },
  {
    suffix: 'f1-goma-suave',
    etiqueta: 'Con goma de resistencia suave',
    fase: 1,
    nivel: 'Básico',
    material: 'Gomas / Miniband',
    series: 2,
    repeticiones: 12,
    tiempoSegundos: 42,
    modoTiempo: false,
    descansoSegundos: 35,
    rpe: 'RPE 6–7/10',
    tempo: { subir: 2, mantener: 1, bajar: 3, etiqueta: 'Subir 2 s · Pausa 1 s · Bajar 3 s' }
  },
  {
    suffix: 'f2-goma-media-rpe7',
    etiqueta: 'Goma resistencia media · RPE 7',
    fase: 2,
    nivel: 'Intermedio',
    material: 'Gomas / Miniband',
    series: 3,
    repeticiones: 10,
    tiempoSegundos: 44,
    modoTiempo: false,
    descansoSegundos: 40,
    rpe: 'RPE 7/10',
    tempo: { subir: 2, mantener: 2, bajar: 3, etiqueta: 'Subir 2 s · Mantener 2 s · Bajar 3 s (RPE 7)' }
  },
  {
    suffix: 'f2-trx-suspension',
    etiqueta: 'En suspensión TRX controlada',
    fase: 2,
    nivel: 'Intermedio',
    material: 'TRX / Suspensión',
    series: 3,
    repeticiones: 10,
    tiempoSegundos: 45,
    modoTiempo: false,
    descansoSegundos: 40,
    rpe: 'RPE 7/10',
    tempo: { subir: 2, mantener: 2, bajar: 3, etiqueta: 'Subir 2 s · Mantener 2 s · Bajar 3 s' }
  },
  {
    suffix: 'f2-excentrico-4s',
    etiqueta: 'Énfasis excéntrico lento (4 s)',
    fase: 2,
    nivel: 'Intermedio',
    material: 'Toalla / Pica / Escalón',
    series: 3,
    repeticiones: 8,
    tiempoSegundos: 46,
    modoTiempo: false,
    descansoSegundos: 45,
    rpe: 'RPE 7/10',
    tempo: { subir: 2, mantener: 1, bajar: 4, etiqueta: 'Subir 2 s · Pausa 1 s · Frenar 4 s' }
  },
  {
    suffix: 'f3-carga-rpe8',
    etiqueta: 'Con mancuerna/lastre moderado · RPE 8',
    fase: 3,
    nivel: 'Avanzado',
    material: 'Lastres ligeros',
    series: 3,
    repeticiones: 10,
    tiempoSegundos: 48,
    modoTiempo: false,
    descansoSegundos: 45,
    rpe: 'RPE 7–8/10',
    tempo: { subir: 2, mantener: 2, bajar: 3, etiqueta: 'Subir 2 s · Mantener 2 s · Bajar 3 s (RPE 8)' }
  },
  {
    suffix: 'f3-potencia-ligera',
    etiqueta: 'Potencia ligera (subida rápida 1 s · bajada 3 s)',
    fase: 3,
    nivel: 'Avanzado',
    material: 'Gomas / Miniband',
    series: 3,
    repeticiones: 8,
    tiempoSegundos: 40,
    modoTiempo: false,
    descansoSegundos: 45,
    rpe: 'RPE 7/10 · Solo EVA ≤ 3',
    potenciaLigera: true,
    tempo: { subir: 1, mantener: 1, bajar: 3, etiqueta: 'Subir ágil 1 s · Estabilizar 1 s · Bajar 3 s' }
  },
  {
    suffix: 'f3-pausa-isometrica',
    etiqueta: 'Con pausa isométrica 3 s y carga progresiva',
    fase: 3,
    nivel: 'Avanzado',
    material: 'TRX / Suspensión',
    series: 3,
    repeticiones: 10,
    tiempoSegundos: 50,
    modoTiempo: false,
    descansoSegundos: 45,
    rpe: 'RPE 8/10',
    tempo: { subir: 2, mantener: 3, bajar: 3, etiqueta: 'Subir 2 s · Pausa 3 s · Bajar 3 s' }
  }
];

export function buildFullBodyExpansion() {
  const list = [];
  let counter = 1;

  for (const base of FULL_BODY_BASES) {
    for (const v of EXPANSION_VARIANTS) {
      const id = `fb-${String(counter).padStart(3, '0')}`;
      counter += 1;

      const isPower = Boolean(base.potenciaLigera || v.potenciaLigera);
      const fase = base.potenciaLigera ? Math.max(2, v.fase) : v.fase;

      const pasos = base.pasosBase.map((p, idx) => ({
        numero: idx + 1,
        titulo: p.titulo,
        descripcion:
          idx === base.pasosBase.length - 1
            ? `${p.descripcion} Ritmo guía: ${v.tempo.etiqueta}.`
            : p.descripcion,
        poseKey: base.poseBase,
        flecha: p.flecha,
        imagenOpcional: `public/img/ejercicio-${id}-paso-${idx + 1}.webp`,
        alt: `${base.nombreBase} (${v.etiqueta}) — Paso ${idx + 1}: ${p.titulo}`
      }));

      list.push({
        id,
        source: 'expansion-cuerpo-completo',
        slug: `${base.key}-${v.suffix}`,
        baseKey: base.key,
        nombre: `${base.nombreBase} · ${v.etiqueta}`,
        nombreCorto: base.nombreBase,
        variante: v.etiqueta,
        fase,
        nivel: v.nivel,
        zona: base.zona,
        tipo: base.tipo,
        grupo: base.grupo,
        prioridad_derecha: base.prioridad_derecha,
        potenciaLigera: isPower,
        rpeObjetivo: v.rpe,
        fuenteId: base.fuenteId,
        material: v.material,
        musculosDiana: base.musculosDiana,
        objetivo: `${base.objetivo} Esfuerzo objetivo: ${v.rpe}.`,
        posicionInicial: `${base.posicionInicial} (${v.etiqueta}).`,
        pasos,
        series: v.series,
        repeticiones: v.repeticiones,
        tiempoSegundos: v.tiempoSegundos,
        modoTiempo: v.modoTiempo,
        descansoSegundos: v.descansoSegundos,
        tempo: v.tempo,
        bilateral: base.bilateral,
        indicacionBilateral: base.bilateral
          ? 'Regla unilateral ACSM/Rehab: empieza siempre por el lado sano (izquierdo); si tu EVA es ≤ 3, realiza 1 serie extra de control en el lado derecho.'
          : 'Ejercicio simétrico: mantén esfuerzo equilibrado 50/50 entre ambos lados respetando RPE 6–8.',
        molestiaPermitida: 'Esfuerzo muscular moderado-alto (RPE 6–8) con molestia articular ≤ 3/10.',
        senalesParada:
          'Dolor agudo o punzante, pinzamiento inguinal, bloqueo articular, inflamación o pérdida de técnica.',
        compensacionesYAdaptaciones: [
          'Usa almohada bajo la rodilla si apoyas en suelo y dirige la rodilla hacia el exterior del hombro si notas tensión inguinal.',
          isPower
            ? 'Modo potencia ligera: ejecuta solo si tu dolor EVA medio semanal es ≤ 3; si supera 3, cambia al tempo lento controlado.'
            : 'Ajusta la carga o resistencia elástica para terminar cada serie con 2–3 repeticiones en reserva (RPE 6–8).'
        ],
        erroresComunes: [
          'Subir la carga sacrificando la alineación de la rodilla derecha o la espalda neutra.',
          'Contener la respiración en el esfuerzo o acelerar la fase excéntrica.'
        ],
        regresion: 'Reducir la carga/resistencia, acortar el recorrido un 25% y añadir apoyo en silla o pared.',
        progresion: 'Aumentar resistencia progresivamente solo si el EVA medio semanal es ≤ 3 hasta alcanzar 3 series limpias.',
        poseBase: base.poseBase
      });
    }
  }

  return list;
}
