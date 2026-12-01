export default function AdminDashboardLoading() {
  return (
    <div className="space-y-6 animate-pulse">
      <div className="space-y-2">
        <div className="h-8 w-52 rounded-md bg-[var(--bg-surface)]" />
        <div className="h-4 w-80 rounded-md bg-[var(--bg-surface)]" />
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {Array.from({ length: 5 }).map((_, idx) => (
          <div
            key={idx}
            className="h-24 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
          />
        ))}
      </div>
      <div className="h-60 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]" />
      <div className="h-64 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]" />
    </div>
  );
}
