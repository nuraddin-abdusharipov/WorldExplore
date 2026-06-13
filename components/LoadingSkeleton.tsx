export function CountryCardSkeleton() {
  return (
    <div className="relative flex flex-col overflow-hidden rounded-3xl bg-white dark:bg-white/5 shadow-sm ring-1 ring-inset ring-slate-200/50 dark:ring-white/10">
      <div className="relative aspect-[4/3] w-full animate-pulse bg-slate-200 dark:bg-slate-800" />
      <div className="flex flex-col flex-1 p-6 space-y-4">
        <div className="h-6 w-2/3 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
        <div className="mt-auto space-y-3 pt-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="h-8 w-8 animate-pulse rounded-lg bg-slate-200 dark:bg-slate-800" />
              <div className="flex-1 space-y-2">
                <div className="h-3 w-1/3 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
                <div className="h-4 w-1/2 animate-pulse rounded bg-slate-200 dark:bg-slate-800" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function GridSkeleton() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {[...Array(8)].map((_, i) => (
        <CountryCardSkeleton key={i} />
      ))}
    </div>
  );
}
