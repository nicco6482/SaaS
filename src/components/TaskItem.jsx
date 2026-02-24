import { Check } from 'lucide-react';
import { motion } from 'framer-motion';

export default function TaskItem({ task, onToggle }) {
  return (
    <motion.label layout className="flex items-center gap-3 rounded-xl px-4 py-3 border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition cursor-pointer">
      <input type="checkbox" checked={task.done} onChange={() => onToggle(task.id)} className="sr-only" />
      <span className={`h-6 w-6 rounded-lg border flex items-center justify-center transition ${task.done ? 'bg-brand border-brand text-white' : 'border-slate-300 dark:border-slate-700'}`}>
        {task.done && <Check size={14} />}
      </span>
      <span className={`${task.done ? 'line-through text-slate-400' : ''}`}>{task.label}</span>
    </motion.label>
  );
}