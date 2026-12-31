import type { DimensionResult } from '../engine/scoring';

interface RadarChartProps {
  results: DimensionResult[];
}

export function RadarChart({ results }: RadarChartProps) {
  const cx = 245;
  const cy = 188;
  const maxR = 108;
  const levels = [25, 50, 75, 100];
  const benchmark = 80;
  const count = results.length;

  const getPoint = (index: number, pct: number) => {
    const angle = (Math.PI * 2 * index) / count - Math.PI / 2;
    const r = (pct / 100) * maxR;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  const toPolygon = (pts: { x: number; y: number }[]) =>
    pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');

  const userPoints = results.map((d, idx) => getPoint(idx, Math.max(8, d.score)));
  const benchPoints = results.map((_, idx) => getPoint(idx, benchmark));

  return (
    <div style={{ width: '100%', maxWidth: 460, marginInline: 'auto' }}>
      <svg
        viewBox="0 0 490 432"
        width="100%"
        role="img"
        aria-label="Six-dimension AI Champion radar profile compared to the 80-point Champion benchmark"
      >
        {/* Concentric hexagon grid */}
        {levels.map((lvl) => {
          const pts = results.map((_, idx) => getPoint(idx, lvl));
          return (
            <polygon
              key={lvl}
              points={toPolygon(pts)}
              fill={lvl === 100 ? '#FAF8F4' : 'none'}
              stroke="#DCD5C7"
              strokeWidth={lvl === 100 ? '1.4' : '1'}
            />
          );
        })}

        {/* Axis spokes */}
        {results.map((d, idx) => {
          const end = getPoint(idx, 100);
          return (
            <line
              key={d.dimension.id}
              x1={cx}
              y1={cy}
              x2={end.x}
              y2={end.y}
              stroke="#DCD5C7"
              strokeWidth="1"
            />
          );
        })}

        {/* Benchmark 80% polygon */}
        <polygon
          points={toPolygon(benchPoints)}
          fill="none"
          stroke="#C2691A"
          strokeWidth="1.6"
          strokeDasharray="5 4"
          opacity="0.85"
        />

        {/* User profile polygon */}
        <polygon
          points={toPolygon(userPoints)}
          fill="rgba(31, 110, 110, 0.22)"
          stroke="#1F6E6E"
          strokeWidth="2.8"
          strokeLinejoin="round"
        />

        {/* Score nodes */}
        {userPoints.map((pt, idx) => (
          <circle
            key={results[idx].dimension.id}
            cx={pt.x}
            cy={pt.y}
            r="5"
            fill="#1F6E6E"
            stroke="#FFFFFF"
            strokeWidth="2"
          />
        ))}

        {/* Axis labels + score values */}
        {results.map((d, idx) => {
          const labelPt = getPoint(idx, 128);
          const anchor =
            Math.abs(labelPt.x - cx) < 12 ? 'middle' : labelPt.x > cx ? 'start' : 'end';
          const yShift = labelPt.y < cy - 85 ? -10 : labelPt.y > cy + 85 ? 10 : -2;

          return (
            <g key={d.dimension.id}>
              <text
                x={labelPt.x}
                y={labelPt.y + yShift}
                textAnchor={anchor}
                fontFamily="'Plus Jakarta Sans', sans-serif"
                fontSize="12"
                fontWeight="700"
                fill="#0E1B2A"
              >
                {d.dimension.shortLabel}
              </text>
              <text
                x={labelPt.x}
                y={labelPt.y + yShift + 15}
                textAnchor={anchor}
                fontFamily="'JetBrains Mono', monospace"
                fontSize="11"
                fontWeight="600"
                fill={d.score >= 70 ? '#1F6E6E' : '#B45309'}
              >
                {d.score}/100
              </text>
            </g>
          );
        })}

        {/* Legend at bottom with generous vertical clearance */}
        <g transform="translate(105, 408)">
          <rect x="0" y="-8" width="14" height="10" rx="2" fill="rgba(31,110,110,0.28)" stroke="#1F6E6E" strokeWidth="2" />
          <text x="20" y="1" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="11.5" fontWeight="600" fill="#2A3A4A">
            Your Profile
          </text>
          <line x1="132" y1="-3" x2="156" y2="-3" stroke="#C2691A" strokeWidth="2" strokeDasharray="4 3" />
          <text x="162" y="1" fontFamily="'Plus Jakarta Sans', sans-serif" fontSize="11.5" fontWeight="600" fill="#52606D">
            Champion Target (80)
          </text>
        </g>
      </svg>
    </div>
  );
}
