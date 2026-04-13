export default function TaskSkeleton() {
  return (
    <div
      className="flex flex-col gap-4 p-5 rounded-2xl"
      style={{
        background: "var(--bg-surface)",
        border: "1px solid var(--border-default)",
        boxShadow: "var(--shadow-card)",
      }}
      aria-hidden="true"
    >
      {/* Badge skeleton */}
      <div className="skeleton h-5 w-20 rounded-full" />

      {/* Title skeleton */}
      <div className="space-y-2">
        <div className="skeleton h-4 w-3/4 rounded" />
        <div className="skeleton h-4 w-1/2 rounded" />
      </div>

      {/* Description skeleton */}
      <div className="space-y-1.5">
        <div className="skeleton h-3 w-full rounded" />
        <div className="skeleton h-3 w-5/6 rounded" />
        <div className="skeleton h-3 w-2/3 rounded" />
      </div>

      {/* Footer skeleton */}
      <div
        className="flex items-center gap-2 pt-3 border-t"
        style={{ borderColor: "var(--border-default)" }}
      >
        <div className="skeleton h-3 w-3 rounded-full" />
        <div className="skeleton h-3 w-24 rounded" />
      </div>
    </div>
  );
}
