import { EmptyState } from '@/components/EmptyState';
import { FileQuestion } from 'lucide-react';
import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="py-12 animate-in fade-in duration-500">
      <EmptyState
        icon={FileQuestion}
        title="Sahifa topilmadi"
        description="Kechirasiz, siz qidirayotgan manzil mavjud emas yoki o'chirilgan."
        action={
          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 transition-colors"
          >
            Bosh sahifaga qaytish
          </Link>
        }
      />
    </div>
  );
}
