export function ChartSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={`surface-card p-6 sm:p-7 ${className ?? ""}`}
      aria-hidden="true"
    >
      <div className="skeleton h-3 w-24" />
      <div className="skeleton mt-3 h-5 w-44" />
      <div className="skeleton mt-7 h-[220px] w-full rounded-xl" />
      <div className="mt-5 grid grid-cols-2 gap-3">
        <div className="skeleton h-12 w-full" />
        <div className="skeleton h-12 w-full" />
      </div>
    </div>
  );
}

export function TableSkeleton() {
  return (
    <div className="surface-card overflow-hidden" aria-hidden="true">
      <div className="flex items-center justify-between border-b border-line p-6">
        <div className="space-y-2.5">
          <div className="skeleton h-3 w-24" />
          <div className="skeleton h-5 w-52" />
        </div>
        <div className="skeleton h-9 w-32" />
      </div>
      <div className="space-y-3 p-6">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index} className="skeleton h-10 w-full" />
        ))}
      </div>
    </div>
  );
}
