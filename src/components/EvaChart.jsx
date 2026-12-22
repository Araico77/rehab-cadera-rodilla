import React from 'react';

/**
 * Gráfica SVG accesible de evolución del dolor EVA (cadera y rodilla derecha) y umbral clínico (EVA 3).
 */
export default function EvaChart({ evaLogs = [] }) {
  const recent = evaLogs.slice(-14);

  if (recent.length === 0) {
    return (
      <div className="flex h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 text-center text-sm text-slate-500 dark:border-slate-700 dark:text-slate-400">
        <p className="font-semibold">Aún no hay registros EVA</p>
        <p className="mt-1 max-w-xs text-xs">
          Completa tu primera sesión o realiza un check-in rápido para visualizar la curva de evolución.
        </p>
      </div>
    );
  }

  const width = 560;
  const height = 210;
  const padX = 36;
  const padY = 22;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const getX = (idx) =>
    recent.length === 1 ? padX + innerW / 2 : padX + (idx / (recent.length - 1)) * innerW;
  const getY = (val) => padY + innerH - (Math.max(0, Math.min(10, val)) / 10) * innerH;

  const hipPoints = recent.map((l, i) => `${getX(i)},${getY(l.postHip ?? l.preHip ?? 0)}`).join(' ');
  const kneePoints = recent.map((l, i) => `${getX(i)},${getY(l.postKnee ?? l.preKnee ?? 0)}`).join(' ');
  const thresholdY = getY(3);

  return (
    <div className="w-full overflow-x-auto">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-52 w-full min-w-[340px]"
        role="img"
        aria-label="Gráfica de evolución de dolor EVA en cadera y rodilla derechas"
      >
        {/* Franja verde zona segura 0-3 */}
        <rect
          x={padX}
          y={thresholdY}
          width={innerW}
          height={padY + innerH - thresholdY}
          fill="#10B981"
          opacity="0.09"
          rx="4"
        />

        {/* Líneas de cuadrícula horizontal */}
        {[0, 3, 5, 8, 10].map((tick) => (
          <g key={tick}>
            <line
              x1={padX}
              y1={getY(tick)}
              x2={width - padX}
              y2={getY(tick)}
              stroke={tick === 3 ? '#10B981' : '#334155'}
              strokeWidth={tick === 3 ? '1.5' : '1'}
              strokeDasharray={tick === 3 ? '5 4' : '2 4'}
              opacity={tick === 3 ? '0.85' : '0.45'}
            />
            <text x={padX - 10} y={getY(tick) + 4} textAnchor="end" fontSize="10.5" fontWeight="700" fill="#475569">
              {tick}
            </text>
          </g>
        ))}

        {/* Etiqueta umbral */}
        <text x={width - padX} y={thresholdY - 6} textAnchor="end" fontSize="10.5" fill="#047857" fontWeight="700">
          Umbral progresión (EVA ≤ 3)
        </text>

        {/* Línea cadera derecha */}
        <polyline
          fill="none"
          stroke="#10B981"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={hipPoints}
        />

        {/* Línea rodilla derecha */}
        <polyline
          fill="none"
          stroke="#3B82F6"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          points={kneePoints}
        />

        {/* Puntos interactivos */}
        {recent.map((l, idx) => {
          const x = getX(idx);
          const yHip = getY(l.postHip ?? l.preHip ?? 0);
          const yKnee = getY(l.postKnee ?? l.preKnee ?? 0);
          return (
            <g key={l.id || idx}>
              <circle cx={x} cy={yHip} r="4.5" fill="#10B981" stroke="#0F172A" strokeWidth="1.5">
                <title>{`Día ${l.day} (${l.date}) · Cadera post: ${l.postHip}/10`}</title>
              </circle>
              <circle cx={x} cy={yKnee} r="4.5" fill="#3B82F6" stroke="#0F172A" strokeWidth="1.5">
                <title>{`Día ${l.day} (${l.date}) · Rodilla post: ${l.postKnee}/10`}</title>
              </circle>
              <text x={x} y={height - 4} textAnchor="middle" fontSize="10" fontWeight="700" fill="#475569">
                D{l.day}
              </text>
            </g>
          );
        })}
      </svg>

      <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-300">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
          Cadera derecha (post-sesión)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-blue-500" />
          Rodilla derecha (post-sesión)
        </span>
      </div>
    </div>
  );
}
