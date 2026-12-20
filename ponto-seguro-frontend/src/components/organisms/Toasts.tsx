import { useToasts } from '../../lib/toast';
import { ItemToast } from '../molecules/ItemToast';

export function Toasts() {
  const toasts = useToasts();
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-3 top-[max(0.75rem,env(safe-area-inset-top))] z-50 mx-auto flex max-w-md flex-col gap-2 lg:top-4 print:hidden"
    >
      {toasts.map((t) => <ItemToast key={t.id} toast={t} />)}
    </div>
  );
}
