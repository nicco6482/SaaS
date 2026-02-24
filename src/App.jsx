import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { AuthProvider, useAuth } from './context/AuthContext';
import { useLocalStorage } from './hooks/useLocalStorage';
import AppLayout from './layouts/AppLayout';
import DashboardPage from './pages/DashboardPage';
import ClientsPage from './pages/ClientsPage';
import ProjectsPage from './pages/ProjectsPage';
import TasksPage from './pages/TasksPage';
import { chartSeries, initialClients, initialTasks, kpis, projects, recentActivity } from './data/mockData';

function LoginScreen() {
  const { login } = useAuth();

  return (
    <div className="min-h-screen grid place-items-center p-4 bg-gradient-to-br from-slate-100 to-blue-100 dark:from-slate-950 dark:to-slate-900">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-3xl p-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card"
      >
        <p className="text-xs uppercase tracking-widest text-slate-500">Consultoría Noel</p>
        <h1 className="text-3xl font-bold mt-2">Bienvenido</h1>
        <p className="text-slate-500 mt-2">Demo SaaS B2B para consultoría empresarial.</p>
        <button
          type="button"
          onClick={login}
          className="mt-6 w-full h-12 rounded-xl bg-brand text-white font-semibold hover:brightness-110 transition"
        >
          Entrar con usuario demo
        </button>
      </motion.div>
    </div>
  );
}

function Shell() {
  const { isAuthenticated, user, logout } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [darkMode, setDarkMode] = useLocalStorage('consultoria-noel-theme-dark', false);
  const [clients, setClients] = useState(initialClients);
  const [tasks, setTasks] = useState(initialTasks);

  // Sync de tema a nivel de documento para que Tailwind dark mode funcione globalmente.
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  if (!isAuthenticated) return <LoginScreen />;

  const pages = {
    dashboard: <DashboardPage kpis={kpis} chartSeries={chartSeries} recentActivity={recentActivity} />,
    clients: <ClientsPage clients={clients} setClients={setClients} />,
    projects: <ProjectsPage projects={projects} />,
    tasks: <TasksPage tasks={tasks} setTasks={setTasks} />
  };

  return (
    <AppLayout
      user={user}
      darkMode={darkMode}
      onToggleTheme={() => setDarkMode((prev) => !prev)}
      onLogout={logout}
      currentPage={currentPage}
      onChangePage={setCurrentPage}
    >
      {pages[currentPage]}
    </AppLayout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Shell />
    </AuthProvider>
  );
}
