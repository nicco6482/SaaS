export default function PageHeader({ title, description, action, meta }) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-3">
      <div className="space-y-1">
        <div className="flex items-center gap-2">
          <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
          {meta ? (
            <span className="inline-flex h-6 items-center rounded-full bg-slate-200 px-2.5 text-xs font-semibold text-slate-700 dark:bg-slate-800 dark:text-slate-300">
              {meta}
            </span>
          ) : null}
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400">{description}</p>
      </div>
      {action}
    </header>
  );
}
