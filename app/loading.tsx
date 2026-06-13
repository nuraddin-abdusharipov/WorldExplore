import { GridSkeleton } from '@/components/LoadingSkeleton';

export default function Loading() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500 delay-150 fill-mode-both">
      <div className="flex flex-col items-center text-center space-y-4 max-w-2xl mx-auto mb-12">
        <div className="h-14 w-14 rounded-2xl bg-slate-200 dark:bg-slate-800 animate-pulse mb-2" />
        <div className="w-3/4 h-12 bg-slate-200 dark:bg-slate-800 rounded-xl animate-pulse" />
        <div className="w-full h-16 bg-slate-200 dark:bg-slate-800 rounded-xl animate-pulse" />
      </div>
      <GridSkeleton />
    </div>
  );
}
