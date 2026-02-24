import { motion } from 'framer-motion';

const toneClasses = {
  brand: 'from-brand/20 to-blue-100 dark:to-slate-800',
  positive: 'from-green-500/20 to-green-100 dark:to-slate-800',
  alert: 'from-red-500/20 to-red-100 dark:to-slate-800'
};

export default function StatCard({ title, value, delta, tone = 'brand', index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className={`rounded-2xl p-5 bg-gradient-to-br ${toneClasses[tone]} shadow-card border border-white/70 dark:border-slate-800`}
    >
      <p className="text-sm text-slate-500 dark:text-slate-300">{title}</p>
      <h3 className="text-3xl font-bold mt-2">{value}</h3>
      <p className="text-xs mt-2 text-slate-600 dark:text-slate-300">{delta}</p>
    </motion.article>
  );
}