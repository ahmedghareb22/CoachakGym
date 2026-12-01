export default function LocaleLoading() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <div className="space-y-6 animate-pulse">
        <div className="h-4 w-36 rounded bg-[var(--bg-surface-elevated)]" />
        <div className="h-14 w-2/3 rounded bg-[var(--bg-surface-elevated)]" />
        <div className="grid gap-6 pt-8 md:grid-cols-3">
          <div className="h-64 rounded-xl bg-[var(--bg-surface)]" />
          <div className="h-64 rounded-xl bg-[var(--bg-surface)]" />
          <div className="h-64 rounded-xl bg-[var(--bg-surface)]" />
        </div>
      </div>
    </div>
  );
}
