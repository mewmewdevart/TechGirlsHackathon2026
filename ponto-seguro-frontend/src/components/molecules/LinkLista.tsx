import type { ReactNode } from 'react';
import { ChevronRight, ExternalLink, type LucideIcon } from 'lucide-react';

export function LinkLista({ href, titulo, detalhe, icone: Icone, externo }: { href: string; titulo: ReactNode; detalhe?: ReactNode; icone?: LucideIcon; externo?: boolean }) {
  return (
    <li>
      <a
        href={href}
        {...(externo ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        className="group flex min-h-14 items-center gap-3 rounded-cartao border border-borda/80 bg-white px-4 py-3 text-tinta no-underline shadow-cartao transition hover:border-mar-borda hover:shadow-cartao-alto"
      >
        {Icone && <Icone aria-hidden size={22} className="flex-none text-mar" />}
        <span className="flex min-w-0 flex-1 flex-col">
          <strong>{titulo}</strong>
          {detalhe && <span className="text-sm text-tinta-2">{detalhe}</span>}
        </span>
        {externo ? <ExternalLink aria-hidden size={18} className="flex-none text-tinta-3" /> : <ChevronRight aria-hidden className="flex-none text-tinta-3 transition-transform group-hover:translate-x-0.5 group-hover:text-mar" />}
      </a>
    </li>
  );
}
