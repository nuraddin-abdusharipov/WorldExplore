'use client';

import { useEffect } from 'react';
import { EmptyState } from '@/components/EmptyState';
import { AlertCircle } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="py-12 animate-in fade-in duration-500">
      <EmptyState
        icon={AlertCircle}
        title="Xatolik yuz berdi!"
        description={error.message || "Nimadir xato ketdi. Iltimos, qayta urinib ko'ring."}
        action={
          <button
            onClick={() => reset()}
            className="rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 transition-colors"
          >
            Qayta urinish
          </button>
        }
      />
    </div>
  );
}
