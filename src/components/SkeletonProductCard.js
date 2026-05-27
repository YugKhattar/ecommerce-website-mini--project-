export default function SkeletonProductCard() {
  return (
    <div className="animate-pulse rounded-2xl border border-slate-200/80 bg-white p-4 shadow-card dark:border-slate-800 dark:bg-slate-900/60">
      <div className="mb-4 aspect-square rounded-xl bg-slate-200 dark:bg-slate-800" />
      <div className="mb-2 h-4 w-3/4 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="mb-3 h-3 w-1/2 rounded bg-slate-200 dark:bg-slate-800" />
      <div className="h-10 w-full rounded-xl bg-slate-200 dark:bg-slate-800" />
    </div>
  );
}
