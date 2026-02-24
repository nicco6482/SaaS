import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import MobileNav from '../components/MobileNav';

export default function AppLayout({ user, darkMode, onToggleTheme, onLogout, currentPage, onChangePage, children }) {
  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50 dark:from-slate-950 dark:via-slate-900 dark:to-slate-950">
      <Sidebar currentPage={currentPage} onChangePage={onChangePage} />
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-x-hidden">
        <Topbar user={user} darkMode={darkMode} onToggleTheme={onToggleTheme} onLogout={onLogout} />
        <MobileNav currentPage={currentPage} onChangePage={onChangePage} />
        <section className="mt-5">{children}</section>
      </main>
    </div>
  );
}
