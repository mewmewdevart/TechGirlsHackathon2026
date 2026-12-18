import { ArrowLeft } from 'lucide-react';
import { href, podeVoltarNoApp } from '../../lib/router';

export function Voltar({ padrao, rotulo = 'Voltar' }: { padrao: string; rotulo?: string }) {
  return (
    <a
      href={href(padrao)}
      onClick={(e) => {
        if (podeVoltarNoApp()) {
          e.preventDefault();
          window.history.back();
        }
      }}
      className="inline-flex min-h-8 items-center gap-1.5 font-bold text-mar-forte no-underline hover:underline print:hidden"
    >
      <ArrowLeft aria-hidden size={16} /> {rotulo}
    </a>
  );
}
