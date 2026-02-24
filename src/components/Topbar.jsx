import { Moon, Sun, LogOut } from 'lucide-react';

export default function Topbar({ user, darkMode, onToggleTheme, onLogout }) {
  return (
    <header className="glass sticky top-0 z-20 rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between">
      <div>
        <p className="text-xs uppercase tracking-wider text-slate-500">Organización</p>
        <h2 className="text-lg font-semibold">{user.org}</h2>
      </div>
      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          onClick={onToggleTheme}
          className="h-10 w-10 rounded-xl border border-slate-200 dark:border-slate-700 flex items-center justify-center hover:scale-105 transition"
          aria-label="Cambiar tema"
        >
          {darkMode ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <div className="hidden sm:block text-right">
          <p className="text-sm font-semibold">{user.name}</p>
          <p className="text-xs text-slate-500">{user.role}</p>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="h-10 px-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          aria-label="Cerrar sesión"
        >
          <LogOut size={16} />
        </button>
      </div>
    </header>
  );
}
