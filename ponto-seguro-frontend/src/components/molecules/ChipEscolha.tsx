import type { ButtonHTMLAttributes } from 'react';
import { Check } from 'lucide-react';
import { cx } from '../../lib/cx';

export function ChipEscolha({ marcado, className, children, ...resto }: { marcado?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-pressed={marcado}
      className={cx(
        'inline-flex min-h-11 items-center gap-1.5 rounded-full border-2 px-4 text-sm font-bold transition active:scale-95',
        marcado ? 'border-mar bg-mar text-white' : 'border-borda-forte bg-white text-tinta-2 hover:border-mar',
        className,
      )}
      {...resto}
    >
      {marcado && <Check aria-hidden size={16} className="animate-marcar" />}
      {children}
    </button>
  );
}
