export default function Loading() {
  return (
    <div className="page-shell py-24">
      <div className="mx-auto max-w-lg animate-pulse space-y-4">
        <div className="h-3 w-16 rounded bg-surface" />
        <div className="h-8 w-2/3 rounded-xl bg-surface" />
        <div className="h-4 w-full rounded bg-surface/60" />
        <div className="mt-8 h-40 rounded-2xl bg-surface/40" />
      </div>
    </div>
  );
}
