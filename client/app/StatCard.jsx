// One dashboard number: label and icon on top, then the value with a caption.
// The value is in Merriweather: Young Serif digits look out of place.
export default function StatCard({ label, value, caption, icon: Icon }) {
  return (
    <div className="flex min-w-0 flex-col rounded-xl border bg-card p-3 sm:p-4">
      <div className="flex items-start justify-between gap-2">
        <dt className="min-w-0 text-sm leading-tight text-muted-foreground sm:pt-1">
          {label}
        </dt>
        <span className="flex size-8 shrink-0 items-center justify-center rounded-lg border bg-muted sm:size-9">
          <Icon className="size-4" aria-hidden="true" />
        </span>
      </div>
      <dd className="mt-3 min-w-0 space-y-1">
        <p className="truncate text-xl leading-none font-bold tabular-nums min-[375px]:text-2xl sm:text-3xl">
          {value}
        </p>
        <p className="truncate text-xs text-muted-foreground">{caption}</p>
      </dd>
    </div>
  );
}
