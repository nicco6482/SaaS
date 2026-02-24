export const kpis = [
  { title: 'Clientes activos', value: 28, delta: '+12% vs. mes anterior', tone: 'brand' },
  { title: 'Proyectos en curso', value: 14, delta: '+3 nuevos esta semana', tone: 'brand' },
  { title: 'Facturación estimada', value: '$84,500', delta: '+8.7% de crecimiento', tone: 'positive' },
  { title: 'Tareas vencidas', value: 5, delta: 'Requiere seguimiento', tone: 'alert' }
];

export const chartSeries = [35, 48, 42, 62, 58, 72, 80];

export const recentActivity = [
  'Se aprobó la propuesta para Nova Industries.',
  'El proyecto Delta pasó a fase de ejecución.',
  'Se completó una tarea crítica de estrategia comercial.',
  'Se creó un nuevo cliente: BluePeak Ventures.'
];

export const initialClients = [
  { id: 1, company: 'Nova Industries', contact: 'Luis Pérez', email: 'luis@nova.com', status: 'Activo' },
  { id: 2, company: 'BluePeak Ventures', contact: 'Marta Gil', email: 'marta@bluepeak.io', status: 'Prospecto' },
  { id: 3, company: 'Aurum Logistics', contact: 'Carla Vega', email: 'carla@aurumlog.com', status: 'Activo' },
  { id: 4, company: 'Kite Analytics', contact: 'Diego Ruiz', email: 'diego@kite.ai', status: 'Inactivo' }
];

export const projects = [
  {
    id: 1,
    name: 'Transformación Comercial Q2',
    client: 'Nova Industries',
    progress: 74,
    status: 'En curso',
    budget: '$24,000',
    dueDate: '22 Mar 2026'
  },
  {
    id: 2,
    name: 'Diagnóstico Operativo',
    client: 'Aurum Logistics',
    progress: 42,
    status: 'Pausado',
    budget: '$12,500',
    dueDate: '10 Abr 2026'
  },
  {
    id: 3,
    name: 'Go-To-Market SaaS',
    client: 'BluePeak Ventures',
    progress: 92,
    status: 'Finalizado',
    budget: '$31,000',
    dueDate: '18 Feb 2026'
  }
];

export const initialTasks = [
  { id: 1, project: 'Transformación Comercial Q2', label: 'Entregar roadmap ejecutivo', done: true },
  { id: 2, project: 'Transformación Comercial Q2', label: 'Preparar workshop de ventas', done: false },
  { id: 3, project: 'Diagnóstico Operativo', label: 'Recolectar métricas de capacidad', done: false },
  { id: 4, project: 'Go-To-Market SaaS', label: 'Validar pricing con stakeholders', done: true }
];
