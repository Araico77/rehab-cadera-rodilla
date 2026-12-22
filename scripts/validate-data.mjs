/**
 * Script de validación automatizada de la base de datos clínica (400+ ejercicios),
 * el plan progresivo de 180 días y las mini-rutinas de reeducación de la marcha.
 *
 * Uso: npm run validate:data
 */

import { EXERCISES, EXERCISES_BY_ID, MATERIALES, TIPOS, ZONAS } from '../src/data/exercises.js';
import { EVALUATION_DAYS, PLAN_180, TOTAL_DAYS } from '../src/data/plan.js';
import { GAIT_MINI_ROUTINES, GAIT_PILLARS } from '../src/data/gait.js';
import { GLOSSARY_BY_ID, GLOSSARY_ITEMS } from '../src/data/glossary.js';
import { generateStructured20MinSession, SESSION_20_GOALS } from '../src/lib/sessionGenerator.js';

const errors = [];

function assert(condition, message) {
  if (!condition) {
    errors.push(message);
  }
}

console.log('=== VALIDACIÓN CLÍNICA DE DATOS · REHABPRO 180 ===\n');

// 1. Validación del mínimo de 400 ejercicios
assert(
  EXERCISES.length >= 400,
  `Se requieren al menos 400 ejercicios únicos; encontrados: ${EXERCISES.length}`
);

// 2. Unicidad de IDs, slugs y nombres
const ids = new Set();
const slugs = new Set();
const names = new Set();

const REQUIRED_FIELDS = [
  'id',
  'nombre',
  'fase',
  'nivel',
  'zona',
  'tipo',
  'material',
  'musculosDiana',
  'objetivo',
  'posicionInicial',
  'pasos',
  'series',
  'tiempoSegundos',
  'descansoSegundos',
  'tempo',
  'indicacionBilateral',
  'molestiaPermitida',
  'senalesParada',
  'compensacionesYAdaptaciones',
  'erroresComunes',
  'regresion',
  'progresion'
];

for (const ex of EXERCISES) {
  assert(!ids.has(ex.id), `ID duplicado detectado: ${ex.id}`);
  assert(!slugs.has(ex.slug), `Slug duplicado detectado: ${ex.slug}`);
  assert(!names.has(ex.nombre), `Nombre duplicado detectado: ${ex.nombre}`);

  ids.add(ex.id);
  slugs.add(ex.slug);
  names.add(ex.nombre);

  for (const field of REQUIRED_FIELDS) {
    const val = ex[field];
    const valid =
      val !== undefined &&
      val !== null &&
      (typeof val !== 'string' || val.trim().length > 0) &&
      (!Array.isArray(val) || val.length > 0);
    assert(valid, `Campo obligatorio vacío o inválido "${field}" en ${ex.id}`);
  }

  assert([1, 2, 3].includes(ex.fase), `Fase inválida (${ex.fase}) en ${ex.id}`);
  assert(
    Array.isArray(ex.pasos) && ex.pasos.length >= 3,
    `El ejercicio ${ex.id} debe tener al menos 3 pasos numerados`
  );

  for (const paso of ex.pasos) {
    assert(
      Boolean(paso.numero && paso.titulo && paso.descripcion && paso.poseKey && paso.alt),
      `Paso incompleto en ${ex.id}`
    );
  }
}

// 3. Cobertura equilibrada de zonas, fases, tipos y materiales
const byPhase = { 1: 0, 2: 0, 3: 0 };
const byZone = {};
const byType = {};
const byMaterial = {};

for (const ex of EXERCISES) {
  byPhase[ex.fase] += 1;
  byZone[ex.zona] = (byZone[ex.zona] || 0) + 1;
  byType[ex.tipo] = (byType[ex.tipo] || 0) + 1;
  byMaterial[ex.material] = (byMaterial[ex.material] || 0) + 1;
}

for (const fase of [1, 2, 3]) {
  assert(byPhase[fase] >= 100, `Cobertura insuficiente en Fase ${fase}: ${byPhase[fase]}`);
}
for (const z of ZONAS) {
  assert((byZone[z.id] || 0) >= 50, `Cobertura insuficiente en zona ${z.id}: ${byZone[z.id] || 0}`);
}
for (const t of TIPOS) {
  assert((byType[t.id] || 0) >= 30, `Cobertura insuficiente en tipo ${t.id}: ${byType[t.id] || 0}`);
}
for (const m of MATERIALES) {
  assert(
    (byMaterial[m.id] || 0) >= 15,
    `Cobertura insuficiente en material ${m.id}: ${byMaterial[m.id] || 0}`
  );
}

// 4. Validación del Plan de 180 días
assert(PLAN_180.length === TOTAL_DAYS, `El plan debe tener ${TOTAL_DAYS} días; tiene ${PLAN_180.length}`);
const planDays = new Set();
for (const day of PLAN_180) {
  assert(!planDays.has(day.dia), `Día duplicado en el plan: ${day.dia}`);
  planDays.add(day.dia);
  assert(Array.isArray(day.ejerciciosIds) && day.ejerciciosIds.length >= 4, `Día ${day.dia} con pocos ejercicios`);
  for (const exId of day.ejerciciosIds) {
    assert(Boolean(EXERCISES_BY_ID[exId]), `Ejercicio inexistente ${exId} referenciado en Día ${day.dia}`);
  }
}
for (const evDay of EVALUATION_DAYS) {
  const found = PLAN_180.find((d) => d.dia === evDay);
  assert(found && found.tipoDia === 'evaluacion', `Día ${evDay} debería ser evaluación mensual`);
}

// 5. Validación de Reeducación de la Marcha
assert(GAIT_PILLARS.length >= 5, 'Faltan pilares de reeducación de la marcha');
for (const routine of GAIT_MINI_ROUTINES) {
  assert(routine.ejerciciosIds.length >= 3, `Mini-rutina ${routine.id} incompleta`);
  for (const exId of routine.ejerciciosIds) {
    assert(Boolean(EXERCISES_BY_ID[exId]), `Ejercicio inexistente ${exId} en rutina de marcha ${routine.id}`);
  }
}

// 6. Validación del generador estructurado de sesiones de 20 minutos
for (const goal of SESSION_20_GOALS) {
  for (const fase of [1, 2, 3]) {
    const s20 = generateStructured20MinSession({ goalId: goal.id, phase: fase, seed: 42 + fase });
    assert(s20.blocks.length === 4, `Sesión 20 min (${goal.id}/F${fase}) debe tener 4 bloques`);
    assert(
      s20.totalMinutes >= 18 && s20.totalMinutes <= 22,
      `Sesión 20 min (${goal.id}/F${fase}) fuera de rango: ${s20.totalMinutes} min`
    );
    const sIds = new Set(s20.exercises.map((e) => e.id));
    assert(sIds.size === s20.exercises.length, `Ejercicios duplicados en sesión 20 min (${goal.id}/F${fase})`);
  }
}

// 7. Validación del Glosario Anatómico (>= 40 fichas) y detección de enlaces rotos en musculos[] e imagen
assert(
  GLOSSARY_ITEMS.length >= 40,
  `El glosario anatómico debe tener al menos 40 fichas; encontradas: ${GLOSSARY_ITEMS.length}`
);

const glossaryIds = new Set();
for (const g of GLOSSARY_ITEMS) {
  assert(!glossaryIds.has(g.id), `ID duplicado en glosario: ${g.id}`);
  glossaryIds.add(g.id);
  for (const field of [
    'nombreComun',
    'nombreTecnico',
    'nombreLatino',
    'tipo',
    'region',
    'origen',
    'insercion',
    'funcion',
    'relacionCaderaRodilla',
    'senalesSobrecarga',
    'datoCurioso'
  ]) {
    assert(Boolean(g[field] && String(g[field]).trim().length > 0), `Campo "${field}" vacío en glosario ${g.id}`);
  }
}

let brokenMuscleLinks = 0;
let missingImageFields = 0;

for (const ex of EXERCISES) {
  if (!ex.imagen || !ex.imagen.ruta || !ex.imagen.alt) {
    missingImageFields += 1;
    assert(false, `Campo "imagen" incompleto en ejercicio ${ex.id}`);
  }
  if (!Array.isArray(ex.musculos) || ex.musculos.length === 0) {
    brokenMuscleLinks += 1;
    assert(false, `Campo "musculos[]" vacío en ejercicio ${ex.id}`);
  } else {
    for (const mid of ex.musculos) {
      if (!GLOSSARY_BY_ID[mid]) {
        brokenMuscleLinks += 1;
        assert(false, `Enlace roto en ${ex.id}: músculo/hueso "${mid}" no existe en src/data/glossary.js`);
      }
    }
  }
}

// Resumen
console.log(`Fichas glosario anatomía: ${GLOSSARY_ITEMS.length} (enlaces rotos: ${brokenMuscleLinks}, imágenes incompletas: ${missingImageFields})`);
console.log(`Total ejercicios únicos : ${EXERCISES.length}`);
console.log(`IDs únicos              : ${ids.size}`);
console.log(`Nombres únicos          : ${names.size}`);
console.log('Por fase                :', byPhase);
console.log('Por zona                :', byZone);
console.log('Por tipo                :', byType);
console.log('Por material            :', byMaterial);
console.log(`Días del plan           : ${PLAN_180.length} (Evaluaciones: ${EVALUATION_DAYS.join(', ')})`);
console.log(`Mini-rutinas de marcha  : ${GAIT_MINI_ROUTINES.length}`);

if (errors.length > 0) {
  console.error(`\n❌ VALIDACIÓN FALLIDA (${errors.length} errores):`);
  for (const err of errors.slice(0, 25)) {
    console.error(' -', err);
  }
  process.exit(1);
}

console.log('\n✅ VALIDACIÓN SUPERADA SIN ERRORES: 0 duplicados, todos los campos y referencias verificados.');
