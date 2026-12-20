import { useToasts } from '../../lib/toast';
import { ItemToast } from '../molecules/ItemToast';

export function Toasts() {
  const toasts = useToasts();
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed top-[calc(4.75rem+env(safe-area-inset-top))] right-3 z-50 flex w-[min(26rem,calc(100vw-1.5rem))] flex-col gap-2 sm:right-6 print:hidden"
    >
      {toasts.map((t) => <ItemToast key={t.id} toast={t} />)}
    </div>
  );
}
