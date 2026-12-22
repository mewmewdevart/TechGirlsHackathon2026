import type { ReactNode } from 'react';
import { Check } from 'lucide-react';
import { Cartao } from '../atoms/Cartao';
import { Selo } from '../atoms/Selo';

export function BlocoPlano({ id, titulo, ajuda, feito, children }: { id: string; titulo: string; ajuda?: string; feito: boolean; children: ReactNode }) {
  return (
    <Cartao as="section" aria-labelledby={id} className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 id={id} className="text-xl">{titulo}</h2>
          {ajuda && <p className="mt-1 text-tinta-2">{ajuda}</p>}
        </div>
        {feito && (
          <Selo tom="feito">
            <Check aria-hidden size={13} /> Pronto
          </Selo>
        )}
      </div>
      {children}
    </Cartao>
  );
}
