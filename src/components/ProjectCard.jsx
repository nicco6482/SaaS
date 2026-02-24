import { motion } from 'framer-motion';
import Badge from './Badge';

export default function ProjectCard({ project, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      className="rounded-2xl p-5 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-card hover:-translate-y-1 transition"
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-lg">{project.name}</h3>
          <p className="text-sm text-slate-500">{project.client}</p>
        </div>
        <Badge label={project.status} />
      </div>
      <div className="mt-4">
        <div className="h-2 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
          <motion.div
            className="h-full bg-brand rounded-full"
            initial={{ width: 0 }}
            animate={{ width: `${project.progress}%` }}
            transition={{ duration: 0.7, delay: 0.1 }}
          />
        </div>
        <p className="text-xs text-slate-500 mt-2">{project.progress}% completado</p>
      </div>
      <div className="mt-4 flex justify-between text-sm">
        <p className="text-slate-500">Presupuesto: <span className="font-semibold text-slate-900 dark:text-slate-100">{project.budget}</span></p>
        <p className="text-slate-500">Entrega: <span className="font-semibold text-slate-900 dark:text-slate-100">{project.dueDate}</span></p>
      </div>
    </motion.article>
  );
}