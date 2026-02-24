import { motion } from 'framer-motion';

export default function SimpleAreaChart({ values }) {
  const width = 560;
  const height = 180;
  const max = Math.max(...values);
  const step = width / (values.length - 1);

  const points = values
    .map((v, i) => `${i * step},${height - (v / max) * 130 - 20}`)
    .join(' ');

  const area = `${points} ${width},${height} 0,${height}`;

  return (
    <div className="rounded-2xl p-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
      <p className="text-sm font-semibold mb-3">Evolución semanal</p>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-44">
        <defs>
          <linearGradient id="chart-gradient" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2563eb" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#2563eb" stopOpacity="0.03" />
          </linearGradient>
        </defs>
        <motion.polygon points={area} fill="url(#chart-gradient)" initial={{ opacity: 0 }} animate={{ opacity: 1 }} />
        <motion.polyline
          points={points}
          fill="none"
          stroke="#2563eb"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0 }}
          animate={{ pathLength: 1 }}
          transition={{ duration: 1 }}
        />
      </svg>
    </div>
  );
}
