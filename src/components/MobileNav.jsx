import { LayoutDashboard, Users2, FolderKanban, ListTodo } from 'lucide-react';

const navItems = [
  { key: 'dashboard', label: 'Panel', icon: LayoutDashboard },
  { key: 'clients', label: 'Clientes', icon: Users2 },
  { key: 'projects', label: 'Proyectos', icon: FolderKanban },
  { key: 'tasks', label: 'Tareas', icon: ListTodo }
];

export default function MobileNav({ currentPage, onChangePage }) {
  return (
    <nav className="lg:hidden mt-3 rounded-2xl p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 grid grid-cols-4 gap-1">
      {navItems.map((item) => {
        const Icon = item.icon;
        const active = currentPage === item.key;

        return (
          <button
            key={item.key}
            type="button"
            onClick={() => onChangePage(item.key)}
            className={`rounded-xl py-2 px-1 text-xs font-medium flex flex-col items-center gap-1 transition ${
              active ? 'bg-brand text-white' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
            }`}
            aria-current={active ? 'page' : undefined}
          >
            <Icon size={16} />
            {item.label}
          </button>
        );
      })}
    </nav>
  );
}
