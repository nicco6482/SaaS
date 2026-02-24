const palette = {
  Activo: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300',
  Prospecto: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  Inactivo: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
  'En curso': 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  Pausado: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-300',
  Finalizado: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-300'
};

export default function Badge({ label }) {
  return (
    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-semibold ${palette[label] || 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'}`}>
      {label}
    </span>
  );
}
