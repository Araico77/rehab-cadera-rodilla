/**
 * Enriquecedor anatómico y visual para todos los ejercicios (1.305).
 * Asigna a cada ejercicio:
 * - `musculos`: IDs validados contra `src/data/glossary.js` (enlace cruzado sin enlaces rotos)
 * - `agonistas`: IDs resaltados en verde (#10B981)
 * - `estabilizadores`: IDs resaltados en azul (#3B82F6)
 * - `imagen`: metadatos de ruta (`public/img/ejercicio-ID-paso-N.webp`), alt, autoría y estado pendiente
 * - `atlasMeta`: ángulo de referencia, plano principal (lateral/frontal/ambos) y compensación incorrecta vs correcta
 */

import { GLOSSARY_BY_ID } from './glossary.js';
import { EVIDENCE_BY_ID } from './evidence.js';

function uniqueValidIds(list) {
  return [...new Set(list.filter((id) => Boolean(GLOSSARY_BY_ID[id])))];
}

function inferMuscleGroup(ex, text) {
  if (ex.grupo) return ex.grupo;
  if (ex.zona === 'marcha') {
    if (text.includes('monster walk') || text.includes('lateral') || text.includes('pelv')) {
      return 'cadera_gluteos';
    }
    return 'pantorrillas_pie';
  }
  if (ex.zona === 'rodilla') return 'piernas';
  if (ex.zona === 'core') {
    if (text.includes('remo') || text.includes('escapul')) return 'espalda';
    return 'abdomen_core';
  }
  return 'cadera_gluteos';
}

function inferRightPriority(ex, grupo) {
  if (typeof ex.prioridad_derecha === 'number') return ex.prioridad_derecha;
  if (grupo === 'cadera_gluteos' || grupo === 'piernas') return 2;
  if (grupo === 'pantorrillas_pie' || grupo === 'abdomen_core') return 1;
  return 0;
}

function inferEvidenceSource(ex, grupo, text) {
  if (ex.fuenteId && EVIDENCE_BY_ID[ex.fuenteId]) {
    return EVIDENCE_BY_ID[ex.fuenteId];
  }
  if (ex.zona === 'marcha' || grupo === 'pantorrillas_pie') return EVIDENCE_BY_ID['teachmeanatomy-gait'];
  if (grupo === 'espalda' || grupo === 'pecho' || grupo === 'hombros' || grupo === 'brazos') {
    return EVIDENCE_BY_ID['acsm-2026'];
  }
  if (text.includes('glúteo medio') || text.includes('vmo') || text.includes('rótula') || text.includes('concha')) {
    return EVIDENCE_BY_ID['jospt-hip-knee'];
  }
  if (ex.fase === 1) return EVIDENCE_BY_ID['arthritis-canada'];
  return EVIDENCE_BY_ID['oarsi-oa'];
}

export function enrichExerciseWithAnatomy(ex) {
  const text = `${ex.nombre} ${ex.objetivo} ${(ex.musculosDiana || []).join(' ')} ${ex.poseBase || ''}`.toLowerCase();

  const agonistas = [];
  const estabilizadores = [];
  const estructuras = [];

  // Reglas clínicas por zona, pose y palabras clave
  if (text.includes('glúteo medio') || text.includes('concha') || text.includes('clam') || text.includes('abducción') || text.includes('monster walk') || text.includes('lateral')) {
    agonistas.push('gluteo-medio', 'gluteo-menor');
    estabilizadores.push('transverso-abdomen', 'tfl');
    estructuras.push('trocanter-mayor', 'ilion', 'art-coxofemoral');
  }
  if (text.includes('glúteo mayor') || text.includes('puente') || text.includes('patada') || text.includes('extensión de cadera') || text.includes('bisagra') || text.includes('hinge')) {
    agonistas.push('gluteo-mayor', 'biceps-femoral');
    estabilizadores.push('transverso-abdomen', 'gluteo-medio');
    estructuras.push('art-coxofemoral', 'sacro', 'isquion');
  }
  if (text.includes('psoas') || text.includes('flexión') || text.includes('cars') || text.includes('90/90') || text.includes('rotación')) {
    agonistas.push('psoas-iliaco', 'piramidal');
    estabilizadores.push('transverso-abdomen', 'gluteo-menor');
    estructuras.push('art-coxofemoral', 'labrum-acetabular', 'cabeza-femur');
  }
  if (text.includes('tfl') || text.includes('cintilla') || text.includes('fascia lata')) {
    agonistas.push('tfl', 'gluteo-medio');
    estabilizadores.push('vasto-lateral');
    estructuras.push('trocanter-mayor', 'rotula');
  }
  if (text.includes('piramidal') || text.includes('figura 4')) {
    agonistas.push('piramidal', 'gluteo-mayor');
    estabilizadores.push('sacro');
    estructuras.push('art-coxofemoral', 'trocanter-mayor');
  }
  if (text.includes('aductor') || text.includes('mariposa') || text.includes('cojín') || text.includes('aplastamiento')) {
    agonistas.push('aductor-largo', 'aductor-mayor');
    estabilizadores.push('suelo-pelvico', 'transverso-abdomen');
    estructuras.push('pubis', 'art-coxofemoral');
  }
  if (text.includes('cuádriceps') || text.includes('vasto') || text.includes('rodilla') || text.includes('sentadilla') || text.includes('zancada') || text.includes('step') || text.includes('pared') || text.includes('saq') || text.includes('tke')) {
    agonistas.push('recto-femoral', 'vasto-medial', 'vasto-lateral');
    estabilizadores.push('gluteo-medio', 'vasto-intermedio');
    estructuras.push('rotula', 'art-femororrotuliana', 'art-femorotibial', 'menisco-medial', 'tibia');
  }
  if (text.includes('isquio') || text.includes('toalla') || text.includes('curl femoral')) {
    agonistas.push('biceps-femoral', 'semitendinoso');
    estabilizadores.push('gluteo-mayor', 'lca');
    estructuras.push('art-femorotibial', 'isquion');
  }
  if (text.includes('gemelo') || text.includes('sóleo') || text.includes('talon') || text.includes('puntilla') || text.includes('bombeo')) {
    agonistas.push('gastrocnemio', 'soleo');
    estabilizadores.push('tibial-posterior');
    estructuras.push('calcaneo', 'art-tibioperoneoastragalina', 'arco-plantar');
  }
  if (text.includes('tibial') || text.includes('puntera') || text.includes('talón-punta') || text.includes('marcha') || text.includes('funambulista') || text.includes('zigzag') || text.includes('avión') || text.includes('unipodal')) {
    agonistas.push('tibial-anterior', 'gluteo-medio');
    estabilizadores.push('soleo', 'tibial-posterior', 'transverso-abdomen');
    estructuras.push('astragalo', 'art-tibioperoneoastragalina', 'arco-plantar', 'art-coxofemoral', 'art-femorotibial');
  }
  if (text.includes('core') || text.includes('transverso') || text.includes('dead bug') || text.includes('bird-dog') || text.includes('plancha') || text.includes('pallof') || text.includes('remo') || text.includes('sacro') || text.includes('lumbar')) {
    agonistas.push('transverso-abdomen', 'suelo-pelvico');
    estabilizadores.push('gluteo-medio', 'gluteo-mayor');
    estructuras.push('ilion', 'sacro', 'art-coxofemoral');
  }

  // Fallback seguro si no coincidió ninguna regla específica
  if (agonistas.length === 0) {
    if (ex.zona === 'rodilla') {
      agonistas.push('vasto-medial', 'recto-femoral');
      estabilizadores.push('gluteo-medio', 'biceps-femoral');
      estructuras.push('rotula', 'art-femorotibial');
    } else if (ex.zona === 'marcha') {
      agonistas.push('gluteo-medio', 'tibial-anterior');
      estabilizadores.push('gastrocnemio', 'transverso-abdomen');
      estructuras.push('art-coxofemoral', 'art-tibioperoneoastragalina');
    } else {
      agonistas.push('gluteo-medio', 'gluteo-mayor');
      estabilizadores.push('transverso-abdomen', 'psoas-iliaco');
      estructuras.push('art-coxofemoral', 'ilion');
    }
  }

  const finalAgonistas = uniqueValidIds(agonistas).slice(0, 3);
  const finalEstabilizadores = uniqueValidIds(estabilizadores.filter((id) => !finalAgonistas.includes(id))).slice(0, 3);
  const finalMusculos = uniqueValidIds([...finalAgonistas, ...finalEstabilizadores, ...estructuras]).slice(0, 7);

  // Ángulo de referencia y plano de cámara óptimos
  let anguloReferencia = 'Rango controlado sin dolor';
  let plano = 'lateral';
  let errorCompensacion = 'Arquear zona lumbar o acelerar con inercia';
  let tecnicaCorrecta = 'Tronco neutro, pelvis estable y tempo controlado';

  if (text.includes('flexión') && ex.zona === 'cadera') {
    anguloReferencia = 'Flexión cadera 80–90°';
    plano = 'ambos';
    errorCompensacion = 'Llevar la rodilla al centro del pecho (pinzamiento inguinal)';
    tecnicaCorrecta = 'Rodilla dirigida hacia el exterior del hombro derecho';
  } else if (text.includes('concha') || text.includes('clam') || text.includes('elevación lateral')) {
    anguloReferencia = 'Abducción 30–35°';
    plano = 'ambos';
    errorCompensacion = 'Rodar la pelvis hacia atrás para ganar amplitud';
    tecnicaCorrecta = 'Pelvis vertical fija · apertura limpia desde glúteo medio';
  } else if (text.includes('puente')) {
    anguloReferencia = 'Extensión cadera 0° (línea recta)';
    plano = 'lateral';
    errorCompensacion = 'Hiperextender la lumbar o juntar rodillas hacia dentro';
    tecnicaCorrecta = 'Alinear hombros-cadera-rodillas apretando glúteos';
  } else if (text.includes('sentadilla') || text.includes('pared') || text.includes('step') || text.includes('zancada')) {
    anguloReferencia = 'Flexión rodilla 45–60°';
    plano = 'ambos';
    errorCompensacion = 'Colapso de rodilla derecha hacia dentro (valgo)';
    tecnicaCorrecta = 'Rótula alineada con el 2.º dedo del pie y pelvis nivelada';
  } else if (text.includes('monster walk') || text.includes('marcha') || text.includes('unipodal') || text.includes('avión')) {
    anguloReferencia = 'Microflexión 5–15° · Paso corto';
    plano = 'ambos';
    errorCompensacion = 'Caída lateral de pelvis (Trendelenburg) o zancada larga';
    tecnicaCorrecta = 'Pelvis horizontal, mirada al horizonte y apoyo talón-punta';
  } else if (text.includes('psoas') || text.includes('cuadrupedia')) {
    anguloReferencia = 'Extensión suave 10–15°';
    plano = 'lateral';
    errorCompensacion = 'Arquear espalda baja o apoyar rodilla sin acolchado';
    tecnicaCorrecta = 'Almohada bajo rodilla + retroversión pélvica suave';
  } else if (text.includes('bisagra') || text.includes('hinge')) {
    anguloReferencia = 'Inclinación cadera 45°';
    plano = 'lateral';
    errorCompensacion = 'Redondear la espalda baja o doblar rodillas en exceso';
    tecnicaCorrecta = 'Columna neutra en 3 puntos empujando caderas atrás';
  }

  const grupo = inferMuscleGroup(ex, text);
  const prioridad_derecha = inferRightPriority(ex, grupo);
  const sourceObj = inferEvidenceSource(ex, grupo, text);

  return {
    ...ex,
    grupo,
    prioridad_derecha,
    rpeObjetivo: ex.rpeObjetivo || (ex.tipo === 'estiramiento' || ex.tipo === 'movilidad' ? 'RPE 3–5/10' : 'RPE 6–8/10'),
    fuenteId: sourceObj.id,
    fuente: sourceObj.citaCorta,
    musculos: finalMusculos,
    agonistas: finalAgonistas,
    estabilizadores: finalEstabilizadores,
    atlasMeta: {
      anguloReferencia,
      plano,
      errorCompensacion,
      tecnicaCorrecta
    },
    imagen: {
      ruta: `public/img/ejercicio-${ex.id}-paso-1.webp`,
      pasos: (ex.pasos || []).map((p) => ({
        paso: p.numero,
        ruta: `public/img/ejercicio-${ex.id}-paso-${p.numero}.webp`,
        alt: p.alt
      })),
      alt: `${ex.nombre} — Ilustración anatómica de hombre adulto de 50 años mostrando posición inicial, posición final y musculatura activa`,
      pendiente: true,
      autoria: 'Atlas Anatómico RehabPro 180 (las imágenes generadas por IA requieren revisión de un profesional sanitario antes de publicarse)'
    }
  };
}
