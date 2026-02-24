import PageHeader from '../components/PageHeader';
import StatCard from '../components/StatCard';
import SimpleAreaChart from '../components/SimpleAreaChart';

export default function DashboardPage({ kpis, chartSeries, recentActivity }) {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Panel de control"
        description="Resumen ejecutivo del rendimiento comercial y operativo de tu consultoría."
        meta={`${kpis.length} indicadores`}
      />
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((item, i) => (
          <StatCard key={item.title} {...item} index={i} />
        ))}
      </div>
      <div className="grid xl:grid-cols-[2fr_1fr] gap-4">
        <SimpleAreaChart values={chartSeries} />
        <div className="rounded-2xl p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-card">
          <h3 className="font-semibold">Actividad reciente</h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
            {recentActivity.map((event) => (
              <li key={event} className="flex items-start gap-2">
                <span className="mt-2 h-1.5 w-1.5 rounded-full bg-brand" />
                {event}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
