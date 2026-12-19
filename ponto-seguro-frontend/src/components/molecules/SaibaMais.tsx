import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';

export function SaibaMais({ rotulo = 'Saiba mais', children }: { rotulo?: string; children: ReactNode }) {
  return (
    <details className="group rounded-cartao border border-borda/80 bg-white shadow-cartao print:hidden">
      <summary className="flex min-h-12 items-center justify-between gap-3 px-5 py-3 font-bold">
        {rotulo}
        <ChevronDown aria-hidden size={18} className="flex-none text-tinta-3 transition-transform group-open:rotate-180" />
      </summary>
      <div className="px-5 pb-5">{children}</div>
    </details>
  );
}
