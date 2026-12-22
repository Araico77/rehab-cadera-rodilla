import React, { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpenCheck,
  Brain,
  CheckCircle2,
  GraduationCap,
  HelpCircle,
  Languages,
  Lightbulb,
  RotateCw,
  Search,
  Sparkles,
  XCircle
} from 'lucide-react';
import {
  GLOSSARY_BY_ID,
  GLOSSARY_ITEMS,
  GLOSSARY_REGIONS,
  GLOSSARY_TYPES,
  TOTAL_GLOSSARY_ITEMS
} from '../data/glossary.js';
import { EXERCISES } from '../data/exercises.js';
import BodyMap from '../components/BodyMap.jsx';
import { CoachBubble } from '../components/ProfessionalAvatar.jsx';

function buildQuizQuestions(seed = 1) {
  const pool = [...GLOSSARY_ITEMS];
  const pick = (i) => pool[(i * 7 + seed * 11) % pool.length];
  const questions = [];
  const used = new Set();

  for (let q = 0; q < 20 && questions.length < 5; q += 1) {
    const correct = pick(q);
    if (used.has(correct.id)) continue;
    used.add(correct.id);

    const distractors = [];
    for (let d = 1; d < pool.length && distractors.length < 3; d += 1) {
      const cand = pool[(q * 5 + d * 13 + seed) % pool.length];
      if (cand.id !== correct.id && !distractors.some((x) => x.id === cand.id)) {
        distractors.push(cand);
      }
    }

    const options = [correct, ...distractors].sort((a, b) => a.nombreComun.localeCompare(b.nombreComun));
    questions.push({
      id: `q-${correct.id}-${seed}`,
      prompt: `¿Qué estructura cumple esta función?: "${correct.funcion}"`,
      correctId: correct.id,
      explanation: `${correct.nombreComun} (${correct.nombreLatino}): ${correct.relacionCaderaRodilla}`,
      options
    });
  }

  return questions;
}

export default function GlossaryPage({ initialSelectedId = null, onOpenExercise }) {
  const [mode, setMode] = useState('atlas'); // 'atlas' | 'flashcards' | 'quiz'
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('all');
  const [type, setType] = useState('all');
  const [bilingual, setBilingual] = useState(true);
  const [selectedId, setSelectedId] = useState(initialSelectedId || 'gluteo-medio');

  // Flashcards state
  const [cardIndex, setCardIndex] = useState(0);
  const [cardFlipped, setCardFlipped] = useState(false);

  // Quiz state
  const [quizSeed, setQuizSeed] = useState(1);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    if (initialSelectedId && GLOSSARY_BY_ID[initialSelectedId]) {
      setSelectedId(initialSelectedId);
      setMode('atlas');
    }
  }, [initialSelectedId]);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY_ITEMS.filter((item) => {
      if (region !== 'all' && item.region !== region) return false;
      if (type !== 'all' && item.tipo !== type) return false;
      if (q) {
        const hay = `${item.nombreComun} ${item.nombreTecnico} ${item.nombreLatino} ${item.funcion} ${item.relacionCaderaRodilla}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [query, region, type]);

  const selectedItem = GLOSSARY_BY_ID[selectedId] || filteredItems[0] || GLOSSARY_ITEMS[0];

  const relatedExercises = useMemo(() => {
    if (!selectedItem) return [];
    return EXERCISES.filter((ex) => (ex.musculos || []).includes(selectedItem.id)).slice(0, 8);
  }, [selectedItem]);

  const quizQuestions = useMemo(() => buildQuizQuestions(quizSeed), [quizSeed]);
  const quizScore = quizQuestions.reduce(
    (acc, q) => acc + (answers[q.id] === q.correctId ? 1 : 0),
    0
  );

  const activeFlashcard = filteredItems[cardIndex % Math.max(1, filteredItems.length)] || GLOSSARY_ITEMS[0];

  return (
    <div className="space-y-6">
      {/* Cabecera */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
            <BookOpenCheck className="h-4 w-4" /> Atlas clínico interactivo ({TOTAL_GLOSSARY_ITEMS} fichas)
          </p>
          <h1 className="mt-1 font-display text-2xl font-extrabold text-slate-950 dark:text-white sm:text-3xl">
            Anatomía de Cadera, Rodilla y Marcha
          </h1>
          <p className="mt-1 max-w-2xl text-sm text-slate-700 dark:text-slate-300">
            Explora músculos, huesos, articulaciones, ligamentos y meniscos implicados en tu rehabilitación.
          </p>
        </div>

        {/* Selector de modo + bilingüe */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex rounded-xl border border-slate-300 bg-slate-100 p-1 dark:border-slate-700 dark:bg-slate-800">
            {[
              { id: 'atlas', label: 'Atlas y Mapa', icon: BookOpenCheck },
              { id: 'flashcards', label: 'Flashcards', icon: Brain },
              { id: 'quiz', label: 'Mini Test', icon: GraduationCap }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMode(tab.id)}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition ${
                    mode === tab.id
                      ? 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950'
                      : 'text-slate-800 hover:text-slate-950 dark:text-slate-300'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setBilingual((b) => !b)}
            aria-pressed={bilingual}
            className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-2 text-xs font-bold transition ${
              bilingual
                ? 'border-blue-700 bg-blue-50 text-blue-950 dark:border-blue-500 dark:bg-blue-500/20 dark:text-blue-200'
                : 'border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <Languages className="h-4 w-4" />
            {bilingual ? 'ES + Latín' : 'Solo Español'}
          </button>
        </div>
      </div>

      {/* Burbuja de la Dra. Elena Vargas */}
      <CoachBubble
        memberId="fisio-elena"
        pose="senalando"
        title="Dra. Elena Vargas · Anatomía aplicada"
        message="Conocer cómo trabajan el glúteo medio, el vasto medial y el psoas te ayuda a sentir exactamente qué músculo debe activarse y cuándo proteger la articulación."
        compact
      />

      {/* ==================== MODO ATLAS E INTERACTIVO ==================== */}
      {mode === 'atlas' && (
        <>
          {/* Buscador y filtros */}
          <div className="glass-card grid gap-3 p-4 sm:grid-cols-12">
            <div className="relative sm:col-span-6">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Buscar músculo, hueso o articulación"
                placeholder="Buscar: glúteo medio, psoas, rótula, menisco, trocánter..."
                className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm font-medium text-slate-950 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              />
            </div>

            <select
              aria-label="Filtrar por región anatómica"
              value={region}
              onChange={(e) => setRegion(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:col-span-3"
            >
              <option value="all">Todas las regiones</option>
              {GLOSSARY_REGIONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>

            <select
              aria-label="Filtrar por tipo de estructura"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-bold text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 sm:col-span-3"
            >
              <option value="all">Todos los tipos</option>
              {GLOSSARY_TYPES.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.label}
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Mapa corporal interactivo */}
            <div className="space-y-4 lg:col-span-5">
              <BodyMap
                selectedId={selectedItem?.id}
                activeRegion={region}
                activeType={type}
                onSelectItem={(id) => setSelectedId(id)}
              />

              {/* Lista rápida de estructuras filtradas */}
              <div className="glass-card max-h-72 overflow-y-auto p-3">
                <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400">
                  Estructuras ({filteredItems.length})
                </p>
                <div className="space-y-1">
                  {filteredItems.map((item) => {
                    const active = selectedItem?.id === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className={`flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-bold transition ${
                          active
                            ? 'bg-emerald-700 text-white dark:bg-emerald-500 dark:text-slate-950'
                            : 'text-slate-800 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800'
                        }`}
                      >
                        <span className="truncate">
                          {item.nombreComun}
                          {bilingual && (
                            <span className={`ml-1.5 font-normal italic ${active ? 'opacity-90' : 'text-slate-600 dark:text-slate-400'}`}>
                              · {item.nombreLatino}
                            </span>
                          )}
                        </span>
                        <span className="shrink-0 text-[10px] uppercase opacity-80">{item.tipo}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Ficha anatómica detallada */}
            {selectedItem && (
              <article className="glass-panel space-y-4 p-5 sm:p-6 lg:col-span-7">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                    <span className="rounded-full bg-emerald-100 px-3 py-0.5 uppercase text-emerald-950 dark:bg-emerald-500/20 dark:text-emerald-300">
                      {selectedItem.tipo}
                    </span>
                    <span className="rounded-full bg-blue-100 px-3 py-0.5 capitalize text-blue-950 dark:bg-blue-500/20 dark:text-blue-300">
                      Región: {selectedItem.region}
                    </span>
                  </div>

                  <h2 className="mt-2 font-display text-2xl font-extrabold text-slate-950 dark:text-white">
                    {selectedItem.nombreComun}
                  </h2>
                  <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
                    {selectedItem.nombreTecnico}
                    {bilingual && (
                      <span className="ml-2 font-normal italic text-blue-800 dark:text-blue-400">
                        ({selectedItem.nombreLatino})
                      </span>
                    )}
                  </p>
                </div>

                {/* Origen e inserción */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl border border-slate-300 bg-slate-50 p-3.5 text-xs dark:border-slate-700 dark:bg-slate-800/60">
                    <p className="font-extrabold uppercase tracking-wide text-emerald-800 dark:text-emerald-400">
                      Origen / Ubicación
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-800 dark:text-slate-200">{selectedItem.origen}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-300 bg-slate-50 p-3.5 text-xs dark:border-slate-700 dark:bg-slate-800/60">
                    <p className="font-extrabold uppercase tracking-wide text-blue-800 dark:text-blue-400">
                      Inserción / Conexión
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-800 dark:text-slate-200">{selectedItem.insercion}</p>
                  </div>
                </div>

                {/* Función y relación cadera/rodilla */}
                <div className="space-y-2.5 text-sm text-slate-800 dark:text-slate-200">
                  <p>
                    <strong className="text-slate-950 dark:text-white">Función principal:</strong>{' '}
                    {selectedItem.funcion}
                  </p>
                  <div className="rounded-2xl border border-emerald-700/30 bg-emerald-50 p-3.5 text-xs dark:border-emerald-500/30 dark:bg-emerald-500/10">
                    <p className="flex items-center gap-1.5 font-extrabold text-emerald-950 dark:text-emerald-300">
                      <Sparkles className="h-4 w-4 text-emerald-700 dark:text-emerald-400" />
                      Relación con tu cadera y rodilla derechas
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-900 dark:text-slate-100">
                      {selectedItem.relacionCaderaRodilla}
                    </p>
                  </div>
                </div>

                {/* Señales de sobrecarga + Dato curioso */}
                <div className="grid gap-3 sm:grid-cols-2 text-xs">
                  <div className="rounded-2xl border border-amber-600/40 bg-amber-50 p-3.5 dark:bg-amber-500/10">
                    <p className="flex items-center gap-1.5 font-extrabold text-amber-950 dark:text-amber-300">
                      <AlertTriangle className="h-4 w-4 text-amber-700" /> Señales de sobrecarga
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-900 dark:text-slate-200">
                      {selectedItem.senalesSobrecarga}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-blue-700/30 bg-blue-50 p-3.5 dark:bg-blue-500/10">
                    <p className="flex items-center gap-1.5 font-extrabold text-blue-950 dark:text-blue-300">
                      <Lightbulb className="h-4 w-4 text-blue-700" /> Dato curioso clínico
                    </p>
                    <p className="mt-1 leading-relaxed text-slate-900 dark:text-slate-200">
                      {selectedItem.datoCurioso}
                    </p>
                  </div>
                </div>

                {/* Ejercicios de la app que lo trabajan */}
                <div>
                  <p className="text-xs font-extrabold uppercase tracking-wider text-slate-700 dark:text-slate-400">
                    Ejercicios de RehabPro 180 que lo trabajan ({relatedExercises.length}+)
                  </p>
                  <div className="mt-2 grid gap-2 sm:grid-cols-2">
                    {relatedExercises.map((ex) => (
                      <button
                        key={ex.id}
                        type="button"
                        onClick={() => onOpenExercise && onOpenExercise(ex)}
                        className="flex items-center justify-between gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-left text-xs font-bold text-slate-900 transition hover:border-emerald-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      >
                        <span className="truncate">{ex.nombreCorto}</span>
                        <ArrowRight className="h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400" />
                      </button>
                    ))}
                  </div>
                </div>
              </article>
            )}
          </div>
        </>
      )}

      {/* ==================== MODO ESTUDIO: FLASHCARDS ==================== */}
      {mode === 'flashcards' && (
        <section className="mx-auto max-w-2xl space-y-4">
          <div className="glass-panel p-6 text-center">
            <p className="text-xs font-bold uppercase tracking-wider text-emerald-800 dark:text-emerald-400">
              Tarjeta {(cardIndex % Math.max(1, filteredItems.length)) + 1} de {filteredItems.length} · Modo estudio
            </p>

            <button
              type="button"
              onClick={() => setCardFlipped((f) => !f)}
              className="mt-4 flex min-h-[240px] w-full flex-col items-center justify-center rounded-2xl border-2 border-emerald-700/40 bg-slate-50 p-6 text-center transition hover:border-emerald-700 dark:bg-slate-800/70"
            >
              {!cardFlipped ? (
                <>
                  <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-bold uppercase text-blue-950">
                    {activeFlashcard.tipo} · {activeFlashcard.region}
                  </span>
                  <h2 className="mt-4 font-display text-3xl font-extrabold text-slate-950 dark:text-white">
                    {activeFlashcard.nombreComun}
                  </h2>
                  {bilingual && (
                    <p className="mt-1 text-sm italic text-blue-800 dark:text-blue-400">
                      {activeFlashcard.nombreLatino}
                    </p>
                  )}
                  <p className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 dark:text-emerald-400">
                    <RotateCw className="h-4 w-4" /> Toca para girar y ver función y relación clínica
                  </p>
                </>
              ) : (
                <div className="space-y-3 text-left text-sm text-slate-900 dark:text-slate-100">
                  <p>
                    <strong>Función:</strong> {activeFlashcard.funcion}
                  </p>
                  <p>
                    <strong>Origen / Inserción:</strong> {activeFlashcard.origen} → {activeFlashcard.insercion}
                  </p>
                  <p className="rounded-xl bg-emerald-50 p-3 text-xs font-semibold text-emerald-950 dark:bg-emerald-500/15 dark:text-emerald-200">
                    <strong>Cadera y rodilla derechas:</strong> {activeFlashcard.relacionCaderaRodilla}
                  </p>
                </div>
              )}
            </button>

            <div className="mt-4 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  setCardFlipped(false);
                  setCardIndex((i) => (i - 1 + filteredItems.length) % filteredItems.length);
                }}
                className="btn-secondary"
              >
                Anterior
              </button>
              <button
                type="button"
                onClick={() => setCardFlipped((f) => !f)}
                className="btn-secondary"
              >
                <RotateCw className="h-4 w-4" /> Girar tarjeta
              </button>
              <button
                type="button"
                onClick={() => {
                  setCardFlipped(false);
                  setCardIndex((i) => (i + 1) % filteredItems.length);
                }}
                className="btn-primary"
              >
                Siguiente
              </button>
            </div>
          </div>
        </section>
      )}

      {/* ==================== MODO ESTUDIO: MINI TEST ==================== */}
      {mode === 'quiz' && (
        <section className="mx-auto max-w-3xl space-y-4">
          <div className="glass-card flex flex-wrap items-center justify-between gap-3 p-4">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-blue-700 dark:text-blue-400" />
              <p className="font-display text-base font-extrabold text-slate-950 dark:text-white">
                Mini Test de Anatomía · Puntuación: {quizScore} / {quizQuestions.length}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setQuizSeed((s) => s + 1);
              }}
              className="btn-secondary !py-1.5 text-xs"
            >
              Generar nuevo test
            </button>
          </div>

          {quizQuestions.map((q, idx) => {
            const chosen = answers[q.id];
            const isCorrect = chosen === q.correctId;
            return (
              <div key={q.id} className="glass-card space-y-3 p-5">
                <p className="font-display text-base font-bold text-slate-950 dark:text-white">
                  {idx + 1}. {q.prompt}
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {q.options.map((opt) => {
                    const selected = chosen === opt.id;
                    const showRight = chosen && opt.id === q.correctId;
                    const showWrong = selected && !isCorrect;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.id }))}
                        className={`flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-xs font-bold transition ${
                          showRight
                            ? 'border-emerald-700 bg-emerald-50 text-emerald-950'
                            : showWrong
                              ? 'border-red-600 bg-red-50 text-red-950'
                              : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100'
                        }`}
                      >
                        <span>
                          {opt.nombreComun}
                          {bilingual && <span className="ml-1 font-normal italic opacity-70">({opt.nombreLatino})</span>}
                        </span>
                        {showRight && <CheckCircle2 className="h-4 w-4 text-emerald-700" />}
                        {showWrong && <XCircle className="h-4 w-4 text-red-600" />}
                      </button>
                    );
                  })}
                </div>
                {chosen && (
                  <p
                    className={`rounded-xl px-3 py-2 text-xs font-bold ${
                      isCorrect
                        ? 'bg-emerald-50 text-emerald-950'
                        : 'bg-amber-50 text-amber-950'
                    }`}
                  >
                    {isCorrect ? '¡Correcto! ' : 'Revisa esta clave: '}
                    {q.explanation}
                  </p>
                )}
              </div>
            );
          })}
        </section>
      )}
    </div>
  );
}
