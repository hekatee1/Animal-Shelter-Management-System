const StatsGroup = ({ stats }) => (
  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
    {stats.map((stat) => (
      <div
        key={stat.label}
        className="rounded-2xl border border-primary/10 bg-white p-6 text-center shadow-sm transition hover:-translate-y-1 hover:border-primary hover:shadow-lg"
      >
        <div className="text-3xl font-bold text-primary">{stat.value}</div>
        <div className="mt-2 text-xs font-semibold uppercase tracking-wide text-slate-500">{stat.label}</div>
        {stat.description && <div className="mt-2 text-sm text-slate-600">{stat.description}</div>}
      </div>
    ))}
  </div>
);

export default StatsGroup;

