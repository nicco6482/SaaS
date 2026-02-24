import { AnimatePresence, motion } from 'framer-motion';
import { LayoutDashboard, Users2, FolderKanban, ListTodo } from 'lucide-react';

const navItems = [
  { key: 'dashboard', label: 'Panel', icon: LayoutDashboard },
  { key: 'clients', label: 'Clientes', icon: Users2 },
  { key: 'projects', label: 'Proyectos', icon: FolderKanban },
  { key: 'tasks', label: 'Tareas', icon: ListTodo }
];

export default function Sidebar({ currentPage, onChangePage }) {
  return (
    <aside className="hidden lg:flex w-72 border-r border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-900 p-6 flex-col">
      <div className="mb-8">
        <p className="text-xs uppercase tracking-widest text-slate-500">Consultoría Noel</p>
        <h1 className="text-2xl font-bold mt-1">Consola SaaS</h1>
      </div>
      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = currentPage === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onChangePage(item.key)}
              className={`w-full relative flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                active
                  ? 'text-white bg-brand shadow-card'
                  : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
              aria-current={active ? 'page' : undefined}
            >
              <Icon size={18} />
              <span className="font-medium">{item.label}</span>
              <AnimatePresence>
                {active && (
                  <motion.span
                    layoutId="active-pill"
                    className="absolute inset-0 rounded-xl border border-white/25"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
              </AnimatePresence>
            </button>
          );
        })}
      </nav>
      <div className="mt-auto rounded-2xl p-4 bg-gradient-to-br from-brand to-blue-500 text-white">
        <p className="text-sm font-semibold">Plan Escala</p>
        <p className="text-xs mt-1 text-blue-100">Activa reportes automáticos, permisos y tableros avanzados.</p>
      </div>
    </aside>
  );
}
