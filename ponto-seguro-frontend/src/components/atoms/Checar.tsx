import type { InputHTMLAttributes } from 'react';
import { Check } from 'lucide-react';

export function Checar(props: Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'className'>) {
  return (
    <span className="relative grid size-8 flex-none place-items-center">
      <input
        type="checkbox"
        className="peer absolute inset-0 cursor-pointer appearance-none rounded-full border-2 border-tinta-3 bg-white transition checked:border-mato checked:bg-mato hover:border-mar active:scale-90"
        {...props}
      />
      <Check aria-hidden size={18} strokeWidth={3} className="pointer-events-none relative hidden text-white peer-checked:block peer-checked:animate-marcar" />
    </span>
  );
}
