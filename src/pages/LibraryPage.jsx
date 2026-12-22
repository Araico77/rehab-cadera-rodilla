import React, { useMemo, useState } from 'react';
import { BookOpen, Filter, Heart, Play, RotateCcw, Search } from 'lucide-react';
import { useAppState } from '../hooks/useAppState.js';
import { EXERCISES, IMPORTED_CATEGORIES, MATERIALES, TIPOS, TOTAL_EXERCISES, ZONAS } from '../data/exercises.js';
import { MUSCLE_GROUPS } from '../lib/planner.js';
import ExerciseFigure from '../components/ExerciseFigure.jsx';

const PAGE_SIZE = 24;

export default function LibraryPage({ onOpenExercise, onStartSingleExercise }) {
  const { state, toggleFavorite } = useAppState();
  const [query, setQuery] = useState('');
  const [fase, setFase] = useState('all');
  const [zona, setZona] = useState('all');
  const [tipo, setTipo] = useState('all');
  const [material, setMaterial] = useState('all');
  const [source, setSource] = useState('all');
  const [grupo, setGrupo] = useState('all');
  const [catRuben, setCatRuben] = useState('all');
  const [onlyFavs, setOnlyFavs] = useState(false);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXERCISES.filter((ex) => {
      if (fase !== 'all' && ex.fase !== Number(fase)) return false;
      if (zona !== 'all' && ex.zona !== zona) return false;
      if (tipo !== 'all' && ex.tipo !== tipo) return false;
      if (material !== 'all' && ex.material !== material) return false;
      if (source !== 'all' && ex.source !== source) return false;
      if (grupo !== 'all' && ex.grupo !== grupo) return false;
      if (catRuben !== 'all' && ex.categoriaRubenId !== catRuben) return false;
      if (onlyFavs && !state.favorites.includes(ex.id)) return false;
      if (q) {
        const hay = `${ex.nombre} ${ex.objetivo} ${ex.material} ${ex.materialDetalle || ''} ${ex.categoriaRuben || ''} ${ex.fuente || ''} ${ex.musculosDiana.join(' ')} ${ex.id}`.toLowerCase();
        return hay.includes(q);
      }
      return true;
    });
  }, [query, fase, zona, tipo, material, source, grupo, catRuben, onlyFavs, state.favorites]);

  const resetFilters = () => {
    setQuery('');
    setFase('all');
    setZona('all');
    setTipo('all');
    setMaterial('all');
    setSource('all');
    setGrupo('all');
    setCatRuben('all');
    setOnlyFavs(false);
    setVisibleCount(PAGE_SIZE);
  };

  const shown = filtered.slice(0, visibleCount);

  return (
    <div className="space-y-5">
      <div>
        <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400">
          <BookOpen className="h-4 w-4" /> Catálogo clínico verificado
        </p>
        <h1 className="mt-1 font-display text-2xl font-bold sm:text-3xl">
          Biblioteca de Ejercicios ({TOTAL_EXERCISES})
        </h1>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          Explora ejercicios únicos para cadera, rodilla, marcha y core con TRX, gomas, material de casa y liberación miofascial.
        </p>
      </div>

      {/* Panel de búsqueda y filtros */}
      <div className="glass-card space-y-3 p-4">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setVisibleCount(PAGE_SIZE);
              }}
              aria-label="Buscar ejercicios por nombre, músculo o material"
              placeholder="Buscar: TRX, concha, monster walk, psoas, glúteo medio, toalla..."
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 dark:border-slate-700 dark:bg-slate-900/80 dark:text-slate-100"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              setOnlyFavs((v) => !v);
              setVisibleCount(PAGE_SIZE);
            }}
            className={`inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2.5 text-sm font-semibold transition ${
              onlyFavs
                ? 'border-rose-500/50 bg-rose-500/15 text-rose-600 dark:text-rose-300'
                : 'border-slate-300 bg-white text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
            }`}
          >
            <Heart className={`h-4 w-4 ${onlyFavs ? 'fill-current' : ''}`} />
            Favoritos ({state.favorites.length})
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <select
            aria-label="Filtrar por fase"
            value={fase}
            onChange={(e) => {
              setFase(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="all">Todas las fases</option>
            <option value="1">Fase 1 · Alivio</option>
            <option value="2">Fase 2 · Fuerza Base</option>
            <option value="3">Fase 3 · Potencia</option>
          </select>

          <select
            aria-label="Filtrar por zona"
            value={zona}
            onChange={(e) => {
              setZona(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="all">Todas las zonas</option>
            {ZONAS.map((z) => (
              <option key={z.id} value={z.id}>
                {z.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar por tipo"
            value={tipo}
            onChange={(e) => {
              setTipo(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="all">Todos los tipos</option>
            {TIPOS.map((t) => (
              <option key={t.id} value={t.id}>
                {t.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar por material"
            value={material}
            onChange={(e) => {
              setMaterial(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="all">Todo el material</option>
            {MATERIALES.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
              </option>
            ))}
          </select>
        </div>

        {/* Filtros por grupo muscular ACSM y colección */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
          <select
            aria-label="Filtrar por grupo muscular ACSM"
            value={grupo}
            onChange={(e) => {
              setGrupo(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="all">Grupo muscular: Todos (9)</option>
            {MUSCLE_GROUPS.map((g) => (
              <option key={g.id} value={g.id}>
                {g.label}
              </option>
            ))}
          </select>

          <select
            aria-label="Filtrar por colección"
            value={source}
            onChange={(e) => {
              setSource(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="all">Colección: Todos ({TOTAL_EXERCISES})</option>
            <option value="expansion-cuerpo-completo">Cuerpo completo ACSM (+513)</option>
            <option value="ruben-pack">Pack Rubén importado (783)</option>
            <option value="base-clinica">Base clínica RehabPro (522)</option>
          </select>

          <select
            aria-label="Filtrar por categoría clínica del Pack Rubén"
            value={catRuben}
            onChange={(e) => {
              setCatRuben(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
            className="rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="all">Categoría Pack Rubén: Todas</option>
            {Object.entries(IMPORTED_CATEGORIES).map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span className="inline-flex items-center gap-1.5 font-semibold">
            <Filter className="h-3.5 w-3.5 text-emerald-500" />
            Mostrando {shown.length} de {filtered.length} resultados
          </span>
          {(query ||
            fase !== 'all' ||
            zona !== 'all' ||
            tipo !== 'all' ||
            material !== 'all' ||
            source !== 'all' ||
            grupo !== 'all' ||
            catRuben !== 'all' ||
            onlyFavs) && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1 font-semibold text-blue-600 hover:underline dark:text-blue-400"
            >
              <RotateCcw className="h-3.5 w-3.5" /> Limpiar filtros
            </button>
          )}
        </div>
      </div>

      {/* Cuadrícula de ejercicios */}
      {shown.length === 0 ? (
        <div className="glass-card p-10 text-center text-sm text-slate-500">
          No hay ejercicios que coincidan con esos filtros. Prueba a limpiar alguno.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((ex) => {
            const isFav = state.favorites.includes(ex.id);
            return (
              <article key={ex.id} className="glass-card flex flex-col justify-between p-4">
                <div>
                  <div className="relative">
                    <ExerciseFigure exercise={ex} compact />
                    <button
                      type="button"
                      onClick={() => toggleFavorite(ex.id)}
                      aria-label={isFav ? 'Quitar de favoritos' : 'Añadir a favoritos'}
                      className={`absolute right-2 top-2 rounded-xl p-2 backdrop-blur-md transition ${
                        isFav
                          ? 'bg-rose-500 text-white'
                          : 'bg-slate-900/70 text-slate-300 hover:text-white'
                      }`}
                    >
                      <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                    </button>
                  </div>

                  <div className="mt-3 flex flex-wrap gap-1.5 text-[11px] font-bold">
                    <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-emerald-600 dark:text-emerald-300">
                      F{ex.fase} · {ex.nivel}
                    </span>
                    <span className="rounded-full bg-blue-500/15 px-2 py-0.5 capitalize text-blue-600 dark:text-blue-300">
                      {ex.zona}
                    </span>
                    <span className="rounded-full bg-slate-200 px-2 py-0.5 text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                      {ex.material}
                    </span>
                  </div>

                  <h2 className="mt-2 line-clamp-2 font-display text-sm font-bold leading-snug">
                    {ex.nombre}
                  </h2>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600 dark:text-slate-400">
                    {ex.objetivo}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-slate-200/70 pt-3 dark:border-slate-700/70">
                  <button
                    type="button"
                    onClick={() => onOpenExercise(ex)}
                    className="text-xs font-bold text-blue-600 hover:underline dark:text-blue-400"
                  >
                    Ver ficha clínica
                  </button>
                  <button
                    type="button"
                    onClick={() => onStartSingleExercise(ex)}
                    className="inline-flex items-center gap-1 rounded-xl bg-emerald-500/15 px-3 py-1.5 text-xs font-bold text-emerald-700 transition hover:bg-emerald-500/25 dark:text-emerald-300"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" /> Practicar
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {visibleCount < filtered.length && (
        <div className="flex justify-center pt-2">
          <button
            type="button"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
            className="btn-secondary"
          >
            Cargar más ejercicios ({filtered.length - visibleCount} restantes)
          </button>
        </div>
      )}
    </div>
  );
}
